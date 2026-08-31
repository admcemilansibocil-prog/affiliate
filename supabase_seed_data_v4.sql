-- ============================================================================
-- RUMAH AFFILIATE - APPLICATION DATA SEED V4 (STAGING ENVIRONMENT)
-- File: supabase_seed_data_v4.sql
-- Target: Supabase Staging Database (public schema)
-- Status: ZERO DIRECT auth.users INSERT — SEED MASTER & SAMPLE STAGING DATA
-- ============================================================================

-- 1. SEED MASTER TRAINING POINTS (11 TITIK KECAMATAN / KOTA RESMI)
INSERT INTO public.training_points (id, district, city, province) VALUES
('loc_baleendah', 'Baleendah', 'Kab. Bandung', 'Jawa Barat'),
('loc_bdgkulon', 'Bandung Kulon', 'Kota Bandung', 'Jawa Barat'),
('loc_coblong', 'Coblong', 'Kota Bandung', 'Jawa Barat'),
('loc_cileunyi', 'Cileunyi', 'Kab. Bandung', 'Jawa Barat'),
('loc_menteng', 'Menteng', 'Jakarta Pusat', 'DKI Jakarta'),
('loc_kebayoran', 'Kebayoran Baru', 'Jakarta Selatan', 'DKI Jakarta'),
('loc_gubeng', 'Gubeng', 'Kota Surabaya', 'Jawa Timur'),
('loc_danurejan', 'Danurejan', 'Kota Yogyakarta', 'DI Yogyakarta'),
('loc_medankota', 'Medan Kota', 'Kota Medan', 'Sumatera Utara'),
('loc_ujungpandang', 'Ujung Pandang', 'Kota Makassar', 'Sulawesi Selatan'),
('loc_candisari', 'Candisari', 'Kota Semarang', 'Jawa Tengah')
ON CONFLICT (id) DO UPDATE SET district = EXCLUDED.district, city = EXCLUDED.city, province = EXCLUDED.province;

-- 2. SEED MASTER PRODUCTS (KATALOG PRODUK AFFILIATE)
INSERT INTO public.products (id, name, category, platform, price, commission_rate, est_commission_per_sale, is_active) VALUES
('prod_1', 'Gamis Syari Crinkle Premium', 'Fashion Muslim', 'TikTok', 145000, 15.0, 21750, true),
('prod_2', 'Kemeja Flanel Casual Pria', 'Fashion Pria', 'TikTok', 95000, 12.0, 11400, true),
('prod_3', 'Tunik Katun Rayon Motif', 'Fashion Muslim', 'TikTok', 78000, 10.0, 7800, true),
('prod_4', 'Blouse Floral Korean Style', 'Fashion Wanita', 'Shopee', 65000, 10.0, 6500, true),
('prod_5', 'Pashmina Ceruty Baby Doll', 'Hijab', 'TikTok', 35000, 10.0, 3500, true),
('prod_6', 'Serum Brightening Glowing', 'Kecantikan & Skincare', 'TikTok', 120000, 20.0, 24000, true),
('prod_7', 'Tas Selempang Wanita Elegan', 'Fashion Aksesoris', 'Shopee', 89000, 15.0, 13350, true),
('prod_8', 'Sepatu Sneakers Pria Running', 'Sepatu & Sandal', 'Shopee', 165000, 12.0, 19800, true)
ON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price, commission_rate = EXCLUDED.commission_rate;

-- 3. SEED MENTOR ASSIGNMENTS (4 PENUGASAN)
INSERT INTO public.mentor_assignments (id, mentor_id, training_point_id, district, city, status, start_date, notes) VALUES
('asg_1', '00000000-0000-0000-0000-000000000002', 'loc_baleendah', 'Baleendah', 'Kab. Bandung', 'active', '2026-08-01', 'Pembina Utama Kecamatan'),
('asg_2', '00000000-0000-0000-0000-000000000002', 'loc_bdgkulon', 'Bandung Kulon', 'Kota Bandung', 'active', '2026-08-05', 'Pembina Pendamping Kecamatan'),
('asg_3', '00000000-0000-0000-0000-000000000003', 'loc_baleendah', 'Baleendah', 'Kab. Bandung', 'active', '2026-08-01', 'Mentor Konten Shopee'),
('asg_hist1', '00000000-0000-0000-0000-000000000003', 'loc_menteng', 'Menteng', 'Jakarta Pusat', 'transferred', '2026-06-01', 'Rotasi penugasan ke Kec. Baleendah')
ON CONFLICT (id) DO NOTHING;

-- 4. SEED DAILY REPORTS & CONTENT ITEMS (8 LAPORAN AKTIVITAS STAGING)
INSERT INTO public.daily_reports (id, participant_id, report_date, status, is_locked, obstacles, total_videos, total_views, total_orders, tiktok_commission, shopee_commission, total_commission) VALUES
('rep_103', '00000000-0000-0000-0000-000000000011', '2026-08-19', 'submitted', false, NULL, 2, 34200, 85, 450000, 315000, 765000),
('rep_102', '00000000-0000-0000-0000-000000000011', '2026-08-18', 'submitted', false, NULL, 2, 28900, 68, 380000, 230000, 610000),
('rep_101', '00000000-0000-0000-0000-000000000011', '2026-08-17', 'submitted', false, NULL, 1, 15400, 42, 220000, 160000, 380000),
('rep_202', '00000000-0000-0000-0000-000000000012', '2026-08-19', 'submitted', false, NULL, 1, 14200, 31, 0, 390000, 390000),
('rep_301', '00000000-0000-0000-0000-000000000013', '2026-08-18', 'submitted', false, NULL, 1, 1200, 2, 15000, 20000, 35000),
('rep_401', '00000000-0000-0000-0000-000000000014', '2026-08-16', 'submitted', false, NULL, 1, 650, 0, 0, 0, 0),
('rep_501', '00000000-0000-0000-0000-000000000015', '2026-08-18', 'submitted', false, NULL, 1, 2100, 4, 0, 48000, 48000),
('rep_701', '00000000-0000-0000-0000-000000000017', '2026-08-19', 'submitted', false, NULL, 1, 9800, 22, 198000, 0, 198000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.content_items (id, report_id, participant_id, product_id, platform, content_url, product_name, content_type, views_count) VALUES
('c101', 'rep_103', '00000000-0000-0000-0000-000000000011', NULL, 'TikTok', 'https://tiktok.com/@budi/video/103', 'Kipas Angin Mini Portable', 'Review Produk', 22400),
('c102', 'rep_103', '00000000-0000-0000-0000-000000000011', NULL, 'Shopee', 'https://shopee.co.id/video/s101', 'Tumbler Ergonomis 1L', 'Soft Selling / Storytelling', 11800),
('c103', 'rep_102', '00000000-0000-0000-0000-000000000011', NULL, 'TikTok', 'https://tiktok.com/@budi/video/102', 'Lampu Tidur Proyektor', 'Unboxing', 18900),
('c104', 'rep_102', '00000000-0000-0000-0000-000000000011', NULL, 'Shopee', 'https://shopee.co.id/video/s102', 'Organiser Meja Aesthetic', 'Edukasi / Tutorial', 10000),
('c105', 'rep_101', '00000000-0000-0000-0000-000000000011', NULL, 'TikTok', 'https://tiktok.com/@budi/video/101', 'Botol Minum Tumbler', 'Review Produk', 15400),
('c201', 'rep_202', '00000000-0000-0000-0000-000000000012', NULL, 'Shopee', 'https://shopee.co.id/video/202', 'Hijab Pashmina Silk', 'Review Produk', 14200),
('c301', 'rep_301', '00000000-0000-0000-0000-000000000013', NULL, 'TikTok', 'https://tiktok.com/@andi/video/301', 'Headset TWS Bluetooth', 'Komparasi / Live', 1200),
('c401', 'rep_401', '00000000-0000-0000-0000-000000000014', NULL, 'TikTok', 'https://tiktok.com/@dewi/video/401', 'Skincare Brightening Serum', 'Edukasi / Tutorial', 650),
('c501', 'rep_501', '00000000-0000-0000-0000-000000000015', NULL, 'Shopee', 'https://shopee.co.id/video/501', 'Holder HP Mobil Automatic', 'Review Produk', 2100),
('c701', 'rep_701', '00000000-0000-0000-0000-000000000017', NULL, 'TikTok', 'https://tiktok.com/@rizal/video/701', 'T-Shirt Oversize Cotton Combed', 'Soft Selling / Storytelling', 9800)
ON CONFLICT (id) DO NOTHING;

-- 5. SEED MATERIALS & TIPS (4 MODUL EDUKASI STAGING)
INSERT INTO public.materials (id, title, platform, category, description, url, label, status, featured, sort_order, clicks_count) VALUES
('mat_1', 'Formula Hook 3 Detik Pertama FYP TikTok', 'TikTok', 'Strategi Hook', 'Panduan menyusun kalimat pembuka (Visual + Text + Sound) menghentikan scroll audiens dalam 3 detik.', 'https://rumahaffiliate.id/materi/hook-3-detik-fyp', 'TikTok • Strategi Hook', 'ACTIVE', true, 1, 142),
('mat_2', 'Shopee Video Mastery: Trik Banjir Komisi', 'Shopee', 'Script & Content', 'Trik menyematkan keranjang oranye pada Shopee Video dan memilih produk komisi tinggi XTRA.', 'https://rumahaffiliate.id/materi/shopee-video-mastery', 'Shopee • Shopee Video', 'ACTIVE', true, 2, 98),
('mat_3', 'Template Skrip Soft Selling Product Home & Living', 'Umum', 'Script & Content', 'Struktur skrip Storytelling: Problem -> Pain Point -> Solusi Produk -> CTA Keranjang.', 'https://rumahaffiliate.id/materi/template-skrip-softsell', 'Umum • Script & Content', 'ACTIVE', false, 3, 75),
('mat_4', 'Mengatasi Views Dropping & Copyright Sound Restriksi', 'TikTok', 'Mindset & Tips', 'Langkah audit akun: Cara ganti commercial audio, cek kesehatan akun, dan jadwal posting.', 'https://rumahaffiliate.id/materi/mengatasi-views-drop', 'TikTok • Mindset & Tips', 'ACTIVE', false, 4, 110)
ON CONFLICT (id) DO NOTHING;

-- 6. SEED AUDIT LOGS (2 LOG RIWAYAT KEAMANAN)
INSERT INTO public.audit_logs (id, actor_name, actor_role, action, target_user_id, target_user_name, target_user_role, details, timestamp) VALUES
('audit_1', 'Super Admin', 'admin', 'APPROVE_MENTOR', '00000000-0000-0000-0000-000000000005', 'Dewi Anggraeni', 'mentor', 'Menyetujui pendaftaran mentor Dewi Anggraeni (Status: APPROVED_UNASSIGNED)', '2026-08-26T08:00:00Z'),
('audit_2', 'Super Admin', 'admin', 'ASSIGN_MENTOR', '00000000-0000-0000-0000-000000000002', 'Hendra Setiawan', 'mentor', 'Menugaskan mentor Hendra Setiawan ke wilayah Kec. Baleendah & Kec. Bandung Kulon', '2026-08-25T09:00:00Z')
ON CONFLICT (id) DO NOTHING;
