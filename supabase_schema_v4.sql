-- ============================================================================
-- RUMAH AFFILIATE - PRODUCTION DATABASE SCHEMA V4 (POSTGRESQL / SUPABASE)
-- File: supabase_schema_v4.sql
-- Status: ACCURATE ANALYTICS (ZERO JOIN MULTIPLICATION) & STRICT RELATIONAL RLS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. ENUMS FOR STRICT TYPE SAFETY
-- ============================================================================
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('participant', 'mentor', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE account_status AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING', 'APPROVED_UNASSIGNED', 'REJECTED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE mentor_status AS ENUM ('PENDING', 'APPROVED_UNASSIGNED', 'ACTIVE', 'REJECTED', 'INACTIVE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE material_status AS ENUM ('ACTIVE', 'DRAFT', 'INACTIVE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE platform_type AS ENUM ('TikTok', 'Shopee', 'Keduanya', 'Umum');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ============================================================================
-- 2. MASTER TRAINING POINTS (TITIK PELATIHAN & WILAYAH BINAAN)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.training_points (
    id VARCHAR(64) PRIMARY KEY,
    district VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_point_district_city UNIQUE (district, city)
);

CREATE INDEX IF NOT EXISTS idx_tp_district ON public.training_points(district);
CREATE INDEX IF NOT EXISTS idx_tp_city ON public.training_points(city);
CREATE INDEX IF NOT EXISTS idx_tp_province ON public.training_points(province);

-- ============================================================================
-- 3. USER PROFILES (STRICT 1:1 FOREIGN KEY TO auth.users)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(30) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    role user_role NOT NULL DEFAULT 'participant',
    status account_status NOT NULL DEFAULT 'ACTIVE',
    mentor_status mentor_status,
    
    -- Domisili Resmi
    district VARCHAR(100),
    city VARCHAR(100),
    province VARCHAR(100),
    training_point_id VARCHAR(64) REFERENCES public.training_points(id) ON DELETE SET NULL,
    
    -- Akun & Preferensi Affiliate
    platform platform_type DEFAULT 'TikTok',
    tiktok_username VARCHAR(100),
    shopee_username VARCHAR(100),
    tiktok_followers INT DEFAULT 0,
    shopee_followers INT DEFAULT 0,
    
    -- Target & Ketetapan Admin (Hanya Super Admin yang dapat mengubah)
    daily_content_target INT DEFAULT 3,
    target_commission NUMERIC(15, 2) DEFAULT 3000000.00,
    is_onboarded BOOLEAN DEFAULT FALSE,
    joined_date DATE DEFAULT CURRENT_DATE,
    
    -- Kualifikasi Khusus Mentor
    affiliate_experience TEXT,
    mentoring_experience TEXT,
    mentor_reason TEXT,
    rejection_reason TEXT,
    approved_at TIMESTAMPTZ,
    approved_by VARCHAR(150),
    admin_notes TEXT,
    
    -- Keamanan & Lifecycle Akun
    must_change_password BOOLEAN DEFAULT FALSE,
    password_last_changed TIMESTAMPTZ,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_status ON public.profiles(status);
CREATE INDEX IF NOT EXISTS idx_profiles_district ON public.profiles(district);
CREATE INDEX IF NOT EXISTS idx_profiles_point_id ON public.profiles(training_point_id);

-- ============================================================================
-- 4. MASTER PRODUCTS (KATALOG MASTER PRODUK AFFILIATE)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.products (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('prod_' || gen_random_uuid()),
    name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'Fashion Muslim',
    platform platform_type NOT NULL DEFAULT 'TikTok',
    price NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    commission_rate NUMERIC(5, 2) NOT NULL DEFAULT 10.00,
    est_commission_per_sale NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    product_url TEXT,
    image_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_product_name_platform UNIQUE (name, platform)
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_platform ON public.products(platform);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active);

-- ============================================================================
-- 5. MENTOR ASSIGNMENTS (PENUGASAN TITIK MENTOR - MANY-TO-MANY)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.mentor_assignments (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('asg_' || gen_random_uuid()),
    mentor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    training_point_id VARCHAR(64) REFERENCES public.training_points(id) ON DELETE CASCADE,
    district VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    end_date DATE,
    notes TEXT,
    assigned_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mentor_asg_mentor ON public.mentor_assignments(mentor_id);
CREATE INDEX IF NOT EXISTS idx_mentor_asg_district ON public.mentor_assignments(district);
CREATE INDEX IF NOT EXISTS idx_mentor_asg_status ON public.mentor_assignments(status);

-- ============================================================================
-- 6. DAILY REPORTS (CONTAINER RINGKASAN LAPORAN HARIAN PESERTA)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.daily_reports (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('rep_' || gen_random_uuid()),
    participant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    report_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'submitted',
    is_locked BOOLEAN DEFAULT FALSE,
    obstacles TEXT,
    total_videos INT DEFAULT 0,
    total_views INT DEFAULT 0,
    total_orders INT DEFAULT 0,
    tiktok_commission NUMERIC(15, 2) DEFAULT 0.00,
    shopee_commission NUMERIC(15, 2) DEFAULT 0.00,
    total_commission NUMERIC(15, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_participant_report_date UNIQUE (participant_id, report_date)
);

CREATE INDEX IF NOT EXISTS idx_reports_participant ON public.daily_reports(participant_id);
CREATE INDEX IF NOT EXISTS idx_reports_date ON public.daily_reports(report_date);

-- ============================================================================
-- 7. CONTENT ITEMS (RINCIAN VIDEO DENGAN DOUBLE RELATIONAL INTEGRITY)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.content_items (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('ci_' || gen_random_uuid()),
    report_id VARCHAR(64) NOT NULL REFERENCES public.daily_reports(id) ON DELETE CASCADE,
    participant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    product_id VARCHAR(64) REFERENCES public.products(id) ON DELETE SET NULL,
    platform VARCHAR(30) NOT NULL DEFAULT 'TikTok',
    content_url TEXT NOT NULL,
    product_name VARCHAR(200) NOT NULL,
    content_type VARCHAR(100) NOT NULL DEFAULT 'Review Produk',
    views_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_report ON public.content_items(report_id);
CREATE INDEX IF NOT EXISTS idx_content_participant ON public.content_items(participant_id);
CREATE INDEX IF NOT EXISTS idx_content_product ON public.content_items(product_name);
CREATE INDEX IF NOT EXISTS idx_content_product_id ON public.content_items(product_id);

-- ============================================================================
-- 8. SALES TRANSACTIONS (DETAIL TRANSAKSI PENJUALAN PER PRODUK)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sales_transactions (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('tx_' || gen_random_uuid()),
    participant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    report_id VARCHAR(64) REFERENCES public.daily_reports(id) ON DELETE CASCADE,
    content_item_id VARCHAR(64) REFERENCES public.content_items(id) ON DELETE SET NULL,
    product_id VARCHAR(64) REFERENCES public.products(id) ON DELETE SET NULL,
    product_name VARCHAR(200) NOT NULL,
    platform platform_type NOT NULL DEFAULT 'TikTok',
    transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
    orders_count INT NOT NULL DEFAULT 1,
    commission_amount NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    gross_revenue NUMERIC(15, 2) DEFAULT 0.00,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sales_participant ON public.sales_transactions(participant_id);
CREATE INDEX IF NOT EXISTS idx_sales_report ON public.sales_transactions(report_id);
CREATE INDEX IF NOT EXISTS idx_sales_content ON public.sales_transactions(content_item_id);
CREATE INDEX IF NOT EXISTS idx_sales_product ON public.sales_transactions(product_id);
CREATE INDEX IF NOT EXISTS idx_sales_date ON public.sales_transactions(transaction_date);

-- ============================================================================
-- 9. MATERIALS & TIPS (CMS KONTEN EDUKASI - AUTHENTICATED ONLY)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.materials (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('mat_' || gen_random_uuid()),
    title VARCHAR(255) NOT NULL,
    platform platform_type NOT NULL DEFAULT 'TikTok',
    category VARCHAR(100) NOT NULL DEFAULT 'Strategi Hook',
    description TEXT NOT NULL,
    url TEXT NOT NULL,
    label VARCHAR(150) NOT NULL,
    status material_status NOT NULL DEFAULT 'ACTIVE',
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INT NOT NULL DEFAULT 1,
    target_audience VARCHAR(100) DEFAULT 'Semua Peserta',
    clicks_count INT DEFAULT 0,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_materials_status ON public.materials(status);
CREATE INDEX IF NOT EXISTS idx_materials_featured ON public.materials(featured);
CREATE INDEX IF NOT EXISTS idx_materials_sort ON public.materials(sort_order);

-- ============================================================================
-- 10. AUDIT LOGS (RIWAYAT TINDAKAN ADMINISTRATIF SUPER ADMIN)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('audit_' || gen_random_uuid()),
    actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    actor_name VARCHAR(150) NOT NULL,
    actor_role VARCHAR(50) NOT NULL,
    action VARCHAR(100) NOT NULL,
    target_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    target_user_name VARCHAR(150),
    target_user_role VARCHAR(50),
    details TEXT NOT NULL,
    ip_address VARCHAR(50),
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_timestamp ON public.audit_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_action ON public.audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_target_uid ON public.audit_logs(target_user_id);

-- ============================================================================
-- 11. FOLLOWUP LOGS (CATATAN PEMBINAAN MENTOR KE PESERTA WILAYAH BINAAN)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.followup_logs (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('flw_' || gen_random_uuid()),
    mentor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    participant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    report_date DATE,
    reason TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_followup_mentor ON public.followup_logs(mentor_id);
CREATE INDEX IF NOT EXISTS idx_followup_participant ON public.followup_logs(participant_id);

-- ============================================================================
-- 12. ACCURATE PRODUCT ANALYTICS VIEW (CTE PRE-AGGREGATION — NO ROW MULTIPLICATION)
-- ============================================================================
CREATE OR REPLACE VIEW public.view_product_analytics AS
WITH content_agg AS (
    -- Agregasi Konten Mandiri per Produk
    SELECT 
        COALESCE(product_id, ('name_' || product_name)) AS join_key,
        product_id,
        product_name,
        COUNT(id) AS total_content_count,
        COALESCE(SUM(views_count), 0) AS total_views,
        COUNT(DISTINCT participant_id) AS content_creators_count
    FROM public.content_items
    GROUP BY product_id, product_name
),
sales_agg AS (
    -- Agregasi Transaksi Penjualan Mandiri per Produk
    SELECT 
        COALESCE(product_id, ('name_' || product_name)) AS join_key,
        product_id,
        product_name,
        COUNT(id) AS total_sales_transactions,
        COALESCE(SUM(orders_count), 0) AS total_orders,
        COALESCE(SUM(commission_amount), 0.00) AS total_commission_earned,
        COALESCE(SUM(gross_revenue), 0.00) AS total_gross_revenue,
        COUNT(DISTINCT participant_id) AS active_sellers_count
    FROM public.sales_transactions
    GROUP BY product_id, product_name
)
SELECT 
    p.id AS product_id,
    p.name AS product_name,
    p.category,
    p.platform,
    p.price,
    p.commission_rate,
    COALESCE(c.total_content_count, 0) AS total_content_count,
    COALESCE(c.total_views, 0) AS total_views,
    COALESCE(s.total_sales_transactions, 0) AS total_sales_transactions,
    COALESCE(s.total_orders, 0) AS total_orders,
    COALESCE(s.total_commission_earned, 0.00) AS total_commission_earned,
    COALESCE(s.active_sellers_count, 0) AS active_promoters_count,
    CASE 
        WHEN COALESCE(c.total_views, 0) > 0 
        THEN ROUND((COALESCE(s.total_orders, 0)::NUMERIC / c.total_views::NUMERIC) * 100, 2)
        ELSE 0.00 
    END AS conversion_rate_percent
FROM public.products p
LEFT JOIN content_agg c ON (c.product_id = p.id OR (c.product_id IS NULL AND c.product_name = p.name))
LEFT JOIN sales_agg s ON (s.product_id = p.id OR (s.product_id IS NULL AND s.product_name = p.name));

-- ============================================================================
-- 13. SECURITY DEFINER HELPER FUNCTIONS WITH SEARCH_PATH PROTECTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin' AND status = 'ACTIVE'
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.is_mentor()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'mentor' AND status = 'ACTIVE'
  );
END;
$$;

-- ============================================================================
-- 14. ROW LEVEL SECURITY (RLS) POLICIES V4
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.followup_logs ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- A. PROFILES RLS (STRICT FIELD ALLOWLIST PROTECTION)
-- ----------------------------------------------------------------------------
CREATE POLICY "Profiles SELECT Policy" ON public.profiles
    FOR SELECT TO authenticated
    USING (
        id = auth.uid() 
        OR public.is_admin()
        OR (public.is_mentor() AND district IN (
            SELECT district FROM public.mentor_assignments 
            WHERE mentor_id = auth.uid() AND status = 'active'
        ))
    );

CREATE POLICY "Profiles UPDATE Policy" ON public.profiles
    FOR UPDATE TO authenticated
    USING (id = auth.uid() OR public.is_admin())
    WITH CHECK (
        public.is_admin()
        OR (
            id = auth.uid()
            AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
            AND (status IS NOT DISTINCT FROM (SELECT p.status FROM public.profiles p WHERE p.id = auth.uid()))
            AND (mentor_status IS NOT DISTINCT FROM (SELECT p.mentor_status FROM public.profiles p WHERE p.id = auth.uid()))
            AND (training_point_id IS NOT DISTINCT FROM (SELECT p.training_point_id FROM public.profiles p WHERE p.id = auth.uid()))
            AND (approved_by IS NOT DISTINCT FROM (SELECT p.approved_by FROM public.profiles p WHERE p.id = auth.uid()))
            AND (approved_at IS NOT DISTINCT FROM (SELECT p.approved_at FROM public.profiles p WHERE p.id = auth.uid()))
            AND (admin_notes IS NOT DISTINCT FROM (SELECT p.admin_notes FROM public.profiles p WHERE p.id = auth.uid()))
            AND (must_change_password IS NOT DISTINCT FROM (SELECT p.must_change_password FROM public.profiles p WHERE p.id = auth.uid()))
            AND (target_commission IS NOT DISTINCT FROM (SELECT p.target_commission FROM public.profiles p WHERE p.id = auth.uid()))
            AND (daily_content_target IS NOT DISTINCT FROM (SELECT p.daily_content_target FROM public.profiles p WHERE p.id = auth.uid()))
        )
    );

-- ----------------------------------------------------------------------------
-- B. PRODUCTS RLS (KATALOG MASTER)
-- ----------------------------------------------------------------------------
CREATE POLICY "Products SELECT Authenticated" ON public.products
    FOR SELECT TO authenticated USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Products ADMIN Manage" ON public.products
    FOR ALL TO authenticated USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- C. TRAINING POINTS RLS
-- ----------------------------------------------------------------------------
CREATE POLICY "Training Points SELECT" ON public.training_points
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Training Points ADMIN ONLY" ON public.training_points
    FOR ALL TO authenticated USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- D. MENTOR ASSIGNMENTS RLS (HANYA SUPER ADMIN)
-- ----------------------------------------------------------------------------
CREATE POLICY "Mentor Assignments SELECT" ON public.mentor_assignments
    FOR SELECT TO authenticated
    USING (public.is_admin() OR mentor_id = auth.uid());

CREATE POLICY "Mentor Assignments ADMIN ONLY" ON public.mentor_assignments
    FOR ALL TO authenticated USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- E. DAILY REPORTS RLS
-- ----------------------------------------------------------------------------
CREATE POLICY "Daily Reports SELECT" ON public.daily_reports
    FOR SELECT TO authenticated
    USING (
        public.is_admin()
        OR participant_id = auth.uid()
        OR participant_id IN (
            SELECT p.id FROM public.profiles p
            WHERE p.district IN (
                SELECT a.district FROM public.mentor_assignments a
                WHERE a.mentor_id = auth.uid() AND a.status = 'active'
            )
        )
    );

CREATE POLICY "Daily Reports INSERT/UPDATE/DELETE" ON public.daily_reports
    FOR ALL TO authenticated
    USING (participant_id = auth.uid() OR public.is_admin())
    WITH CHECK (participant_id = auth.uid() OR public.is_admin());

-- ----------------------------------------------------------------------------
-- F. CONTENT ITEMS RLS (DOUBLE VALIDATION: PARTICIPANT_ID + OWNERSHIP REPORT_ID)
-- ----------------------------------------------------------------------------
CREATE POLICY "Content Items SELECT" ON public.content_items
    FOR SELECT TO authenticated
    USING (
        public.is_admin()
        OR participant_id = auth.uid()
        OR participant_id IN (
            SELECT p.id FROM public.profiles p
            WHERE p.district IN (
                SELECT a.district FROM public.mentor_assignments a
                WHERE a.mentor_id = auth.uid() AND a.status = 'active'
            )
        )
    );

CREATE POLICY "Content Items INSERT/UPDATE/DELETE" ON public.content_items
    FOR ALL TO authenticated
    USING (
        (
            participant_id = auth.uid()
            AND EXISTS (
                SELECT 1 FROM public.daily_reports r 
                WHERE r.id = report_id AND r.participant_id = auth.uid()
            )
        )
        OR public.is_admin()
    )
    WITH CHECK (
        (
            participant_id = auth.uid()
            AND EXISTS (
                SELECT 1 FROM public.daily_reports r 
                WHERE r.id = report_id AND r.participant_id = auth.uid()
            )
        )
        OR public.is_admin()
    );

-- ----------------------------------------------------------------------------
-- G. SALES TRANSACTIONS RLS (STRICT MULTI-LEVEL RELATIONAL VALIDATION)
-- ----------------------------------------------------------------------------
CREATE POLICY "Sales Transactions SELECT" ON public.sales_transactions
    FOR SELECT TO authenticated
    USING (
        public.is_admin()
        OR participant_id = auth.uid()
        OR participant_id IN (
            SELECT p.id FROM public.profiles p
            WHERE p.district IN (
                SELECT a.district FROM public.mentor_assignments a
                WHERE a.mentor_id = auth.uid() AND a.status = 'active'
            )
        )
    );

CREATE POLICY "Sales Transactions INSERT Policy" ON public.sales_transactions
    FOR INSERT TO authenticated
    WITH CHECK (
        public.is_admin()
        OR (
            participant_id = auth.uid()
            -- Validasi 1: Jika report_id terisi, harus milik peserta tersebut
            AND (
                report_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.daily_reports r 
                    WHERE r.id = report_id AND r.participant_id = auth.uid()
                )
            )
            -- Validasi 2: Jika content_item_id terisi, harus milik peserta tersebut dan sinkron dengan report_id
            AND (
                content_item_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.content_items ci 
                    WHERE ci.id = content_item_id 
                    AND ci.participant_id = auth.uid()
                    AND (report_id IS NULL OR ci.report_id = report_id)
                )
            )
            -- Validasi 3: Jika product_id terisi, harus terdaftar di master products
            AND (
                product_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.products p 
                    WHERE p.id = product_id
                )
            )
        )
    );

CREATE POLICY "Sales Transactions UPDATE Policy" ON public.sales_transactions
    FOR UPDATE TO authenticated
    USING (participant_id = auth.uid() OR public.is_admin())
    WITH CHECK (
        public.is_admin()
        OR (
            participant_id = auth.uid()
            AND (
                report_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.daily_reports r 
                    WHERE r.id = report_id AND r.participant_id = auth.uid()
                )
            )
            AND (
                content_item_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.content_items ci 
                    WHERE ci.id = content_item_id 
                    AND ci.participant_id = auth.uid()
                    AND (report_id IS NULL OR ci.report_id = report_id)
                )
            )
            AND (
                product_id IS NULL 
                OR EXISTS (
                    SELECT 1 FROM public.products p 
                    WHERE p.id = product_id
                )
            )
        )
    );

CREATE POLICY "Sales Transactions DELETE Policy" ON public.sales_transactions
    FOR DELETE TO authenticated
    USING (participant_id = auth.uid() OR public.is_admin());

-- ----------------------------------------------------------------------------
-- H. MATERIALS & TIPS RLS (DASHBOARD AUTHENTICATED ONLY - NO ANON ACCESS)
-- ----------------------------------------------------------------------------
CREATE POLICY "Materials SELECT Authenticated" ON public.materials
    FOR SELECT TO authenticated
    USING (status = 'ACTIVE' OR public.is_admin());

CREATE POLICY "Materials ADMIN Manage" ON public.materials
    FOR ALL TO authenticated
    USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- I. AUDIT LOGS RLS (ADMIN ONLY)
-- ----------------------------------------------------------------------------
CREATE POLICY "Audit Logs ADMIN View" ON public.audit_logs
    FOR SELECT TO authenticated
    USING (public.is_admin());

CREATE POLICY "Audit Logs System/Admin Insert" ON public.audit_logs
    FOR INSERT TO authenticated
    WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- J. FOLLOWUP LOGS RLS (SCOPED STRICTLY TO MENTOR'S ACTIVE ASSIGNMENTS)
-- ----------------------------------------------------------------------------
CREATE POLICY "Followup Logs SELECT" ON public.followup_logs
    FOR SELECT TO authenticated
    USING (
        public.is_admin()
        OR mentor_id = auth.uid()
        OR (participant_id = auth.uid())
    );

CREATE POLICY "Followup Logs INSERT" ON public.followup_logs
    FOR INSERT TO authenticated
    WITH CHECK (
        public.is_admin()
        OR (
            mentor_id = auth.uid()
            AND participant_id IN (
                SELECT p.id FROM public.profiles p
                WHERE p.district IN (
                    SELECT a.district FROM public.mentor_assignments a
                    WHERE a.mentor_id = auth.uid() AND a.status = 'active'
                )
            )
        )
    );

-- ============================================================================
-- 15. DATABASE GRANTS (LEAST PRIVILEGE PRINCIPLE)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Anonymous: read active training points only (Zero write / zero materials access)
GRANT SELECT ON public.training_points TO anon;

-- Authenticated: bounded strictly by RLS policies
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT ON public.training_points TO authenticated;
GRANT SELECT ON public.products TO authenticated;
GRANT SELECT ON public.mentor_assignments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.daily_reports TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.content_items TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.sales_transactions TO authenticated;
GRANT SELECT ON public.materials TO authenticated;
GRANT SELECT, INSERT ON public.followup_logs TO authenticated;
GRANT SELECT, INSERT ON public.audit_logs TO authenticated;
GRANT SELECT ON public.view_product_analytics TO authenticated;

-- Service Role: full operational access for administrative backend scripts
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO service_role;
