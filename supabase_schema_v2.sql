-- ============================================================================
-- RUMAH AFFILIATE - PRODUCTION DATABASE SCHEMA V2 (POSTGRESQL / SUPABASE)
-- File: supabase_schema_v2.sql
-- Status: HARDENED PRODUCTION SECURITY (RLS V2 + ANTI-ESCALATION + SAFE SEARCH_PATH)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. ENUMS FOR STRICT TYPE SAFETY
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('participant', 'mentor', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE account_status AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');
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
    
    -- Domisili Resmi (Sinkron dengan master training_points)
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
    
    -- Target & Kustomisasi Peserta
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
-- 4. MENTOR ASSIGNMENTS (PENUGASAN TITIK MENTOR - MANY-TO-MANY)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.mentor_assignments (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('asg_' || gen_random_uuid()),
    mentor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    training_point_id VARCHAR(64) REFERENCES public.training_points(id) ON DELETE CASCADE,
    district VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active', -- 'active' | 'transferred' | 'inactive'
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
-- 5. DAILY REPORTS (LAPORAN HARIAN PESERTA)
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
-- 6. CONTENT ITEMS (RINCIAN VIDEO DENGAN DOUBLE INTEGRITY VALIDATION)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.content_items (
    id VARCHAR(64) PRIMARY KEY DEFAULT ('ci_' || gen_random_uuid()),
    report_id VARCHAR(64) NOT NULL REFERENCES public.daily_reports(id) ON DELETE CASCADE,
    participant_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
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

-- ============================================================================
-- 7. MATERIALS & TIPS (CMS KONTEN EDUKASI & STRATEGI)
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
-- 8. AUDIT LOGS (RIWAYAT TINDAKAN ADMINISTRATIF SUPER ADMIN)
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
-- 9. FOLLOWUP LOGS (CATATAN PEMBINAAN MENTOR KE PESERTA WILAYAH BINAAN)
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
-- 10. SECURITY DEFINER HELPER FUNCTIONS WITH SEARCH_PATH PROTECTION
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
-- 11. ROW LEVEL SECURITY (RLS) POLICIES V2
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.followup_logs ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- A. PROFILES RLS (PENCEGAHAN ESKALASI ROLE & BIDANG SENSITIF)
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
            -- User biasa TIDAK DAPAT mengubah role, status, status mentor, training point, approval, maupun flag must_change_password
            AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
            AND (status IS NOT DISTINCT FROM (SELECT p.status FROM public.profiles p WHERE p.id = auth.uid()))
            AND (mentor_status IS NOT DISTINCT FROM (SELECT p.mentor_status FROM public.profiles p WHERE p.id = auth.uid()))
            AND (training_point_id IS NOT DISTINCT FROM (SELECT p.training_point_id FROM public.profiles p WHERE p.id = auth.uid()))
            AND (approved_by IS NOT DISTINCT FROM (SELECT p.approved_by FROM public.profiles p WHERE p.id = auth.uid()))
            AND (admin_notes IS NOT DISTINCT FROM (SELECT p.admin_notes FROM public.profiles p WHERE p.id = auth.uid()))
            AND (must_change_password IS NOT DISTINCT FROM (SELECT p.must_change_password FROM public.profiles p WHERE p.id = auth.uid()))
        )
    );

-- ----------------------------------------------------------------------------
-- B. TRAINING POINTS RLS
-- ----------------------------------------------------------------------------
CREATE POLICY "Training Points SELECT" ON public.training_points
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Training Points ADMIN ONLY" ON public.training_points
    FOR ALL TO authenticated USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- C. MENTOR ASSIGNMENTS RLS (HANYA SUPER ADMIN YANG DAPAT UBAH / ASSIGN)
-- ----------------------------------------------------------------------------
CREATE POLICY "Mentor Assignments SELECT" ON public.mentor_assignments
    FOR SELECT TO authenticated
    USING (public.is_admin() OR mentor_id = auth.uid());

CREATE POLICY "Mentor Assignments ADMIN ONLY" ON public.mentor_assignments
    FOR ALL TO authenticated USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- D. DAILY REPORTS RLS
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

CREATE POLICY "Daily Reports INSERT" ON public.daily_reports
    FOR INSERT TO authenticated
    WITH CHECK (participant_id = auth.uid() OR public.is_admin());

CREATE POLICY "Daily Reports UPDATE/DELETE" ON public.daily_reports
    FOR UPDATE TO authenticated
    USING (participant_id = auth.uid() OR public.is_admin())
    WITH CHECK (participant_id = auth.uid() OR public.is_admin());

-- ----------------------------------------------------------------------------
-- E. CONTENT ITEMS RLS (DOUBLE VALIDATION: PARTICIPANT_ID + OWNERSHIP REPORT_ID)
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

CREATE POLICY "Content Items INSERT" ON public.content_items
    FOR INSERT TO authenticated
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

CREATE POLICY "Content Items UPDATE/DELETE" ON public.content_items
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
    );

-- ----------------------------------------------------------------------------
-- F. MATERIALS & TIPS RLS (READ ACTIVE FOR ALL, ADMIN FULL MANAGE)
-- ----------------------------------------------------------------------------
CREATE POLICY "Materials SELECT Active" ON public.materials
    FOR SELECT TO authenticated
    USING (status = 'ACTIVE' OR public.is_admin());

CREATE POLICY "Materials ADMIN Manage" ON public.materials
    FOR ALL TO authenticated
    USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- G. AUDIT LOGS RLS (ADMIN ONLY)
-- ----------------------------------------------------------------------------
CREATE POLICY "Audit Logs ADMIN View" ON public.audit_logs
    FOR SELECT TO authenticated
    USING (public.is_admin());

CREATE POLICY "Audit Logs System/Admin Insert" ON public.audit_logs
    FOR INSERT TO authenticated
    WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- H. FOLLOWUP LOGS RLS (SCOPED STRICTLY TO MENTOR'S ACTIVE ASSIGNMENTS)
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
-- 12. DATABASE GRANTS (LEAST PRIVILEGE PRINCIPLE)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Anonymous: read active training points and materials only
GRANT SELECT ON public.training_points TO anon;
GRANT SELECT ON public.materials TO anon;

-- Authenticated: bounded strictly by RLS
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT ON public.training_points TO authenticated;
GRANT SELECT ON public.mentor_assignments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.daily_reports TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.content_items TO authenticated;
GRANT SELECT ON public.materials TO authenticated;
GRANT SELECT, INSERT ON public.followup_logs TO authenticated;
GRANT SELECT, INSERT ON public.audit_logs TO authenticated;

-- Service Role: full operational access for administrative backend scripts
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
