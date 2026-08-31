-- ============================================================================
-- RUMAH AFFILIATE - STAGING & PRODUCTION SEED DATA V5 (ZERO DATA LOSS)
-- File: supabase_seed_data_v5.sql
-- Target: Supabase Staging Database (public schema)
-- Status: DYNAMICALLY GENERATED FROM ACTUAL SUPABASE auth.users UUIDs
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

-- 2. SEED MASTER PRODUCTS (KATALOG MASTER PRODUK AFFILIATE)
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

-- 3. SEED USER PROFILES (MENGGUNAKAN UUID AKTUAL DARI Supabase Auth)
INSERT INTO public.profiles (id, email, phone, name, role, status, mentor_status, district, city, province, platform, tiktok_followers, shopee_followers, target_commission, joined_date, affiliate_experience, mentoring_experience, mentor_reason, must_change_password) VALUES
('af1f5e8d-c9ce-4187-8d3e-5662b04893b2', 'admin@rumahaffiliate.id', '628111111111', 'Super Admin', 'admin', 'ACTIVE', NULL, NULL, NULL, 'Jawa Barat', 'Keduanya', 0, 0, 3000000, '2026-08-01', NULL, NULL, NULL, TRUE),
('67b3fa8a-06c3-4b2c-bb7f-71740e902ec7', 'hendra@rumahaffiliate.id', '628222222222', 'Mentor Hendra Pratama', 'mentor', 'ACTIVE', 'ACTIVE', 'Baleendah', 'Kab. Bandung', 'Jawa Barat', 'Keduanya', 0, 0, 3000000, '2026-08-01', '3 tahun top affiliate TikTok & Shopee dengan omset > 100jt/bln', 'Pernah menjadi trainer di komunitas digital marketing Jawa Barat', 'Ingin mendampingi pemula agar dapat mandiri secara finansial melalui affiliate', TRUE),
('ef3d433e-c62f-4057-b8a4-ea4da6250ff9', 'maya@rumahaffiliate.id', '628333333333', 'Mentor Maya Safitri', 'mentor', 'ACTIVE', 'ACTIVE', 'Baleendah', 'Kab. Bandung', 'Jawa Barat', 'Shopee', 0, 0, 3000000, '2026-08-01', '2 tahun kreator Shopee Video & Live dengan total 50.000 followers', 'Mengajar kelas konten kreator Shopee UMKM', 'Membantu ibu rumah tangga dan pemuda memaksimalkan Shopee Affiliate', TRUE),
('9a76e6af-e954-4f8a-9002-a1c9e4002a56', 'rian@gmail.com', '628555555555', 'Rian Kurniawan', 'mentor', 'PENDING', 'PENDING', 'Menteng', 'Jakarta Pusat', 'DKI Jakarta', 'Keduanya', 0, 0, 3000000, '2026-08-01', '1.5 tahun aktif membuat konten review teknologi & fashion', 'Mentor teman sebaya di kampus dalam pembuatan short video', 'Ingin berkontribusi nyata dalam program pendampingan Rumah Affiliate', TRUE),
('71bcbf62-c784-49dd-b85c-066950c1f009', 'dewi.anggraeni@gmail.com', '628666666666', 'Dewi Anggraeni', 'mentor', 'ACTIVE', 'APPROVED_UNASSIGNED', 'Gubeng', 'Kota Surabaya', 'Jawa Timur', 'TikTok', 0, 0, 3000000, '2026-08-01', '2 tahun konten kreator kuliner & beauty di TikTok', 'Fasilitator pelatihan UMKM Jawa Timur', 'Siap membina peserta baru di wilayah Surabaya dan sekitarnya', TRUE),
('4b099276-e81a-4028-b17c-a35df3153b2d', 'budi@gmail.com', '6281234567890', 'Budi Santoso', 'participant', 'ACTIVE', NULL, 'Baleendah', 'Kab. Bandung', 'Jawa Barat', 'Keduanya', 2450, 1580, 5000000, '2026-08-01', NULL, NULL, NULL, TRUE),
('ce15cbc2-bef8-4c48-be68-55ac50c22017', 'siti@gmail.com', '6281987654321', 'Siti Rahma', 'participant', 'ACTIVE', NULL, 'Bandung Kulon', 'Kota Bandung', 'Jawa Barat', 'Shopee', 0, 1250, 3500000, '2026-08-03', NULL, NULL, NULL, TRUE),
('462bea52-74f0-4578-a8b3-af9d3dff555a', 'andi@gmail.com', '6285712345678', 'Andi Wijaya', 'participant', 'ACTIVE', NULL, 'Baleendah', 'Kab. Bandung', 'Jawa Barat', 'Keduanya', 850, 620, 4000000, '2026-08-05', NULL, NULL, NULL, TRUE),
('d8b16399-2013-4f31-8f24-bdebab31ffa0', 'dewi@gmail.com', '6281311223344', 'Dewi Lestari', 'participant', 'ACTIVE', NULL, 'Menteng', 'Jakarta Pusat', 'Jawa Barat', 'TikTok', 1100, 0, 6000000, '2026-08-02', NULL, NULL, NULL, TRUE),
('bec4af50-79cd-491b-b91d-e87fec1c9a52', 'fajar@gmail.com', '6281766554433', 'Fajar Nugraha', 'participant', 'ACTIVE', NULL, 'Danurejan', 'Kota Yogyakarta', 'Jawa Barat', 'Shopee', 0, 780, 3000000, '2026-08-07', NULL, NULL, NULL, TRUE),
('16c9be72-11dc-48ae-a675-e50e1b6765e0', 'rina@gmail.com', '6285299887766', 'Rina Kusumawati', 'participant', 'ACTIVE', NULL, 'Ujung Pandang', 'Kota Makassar', 'Jawa Barat', 'Keduanya', 610, 450, 4500000, '2026-08-04', NULL, NULL, NULL, TRUE),
('6ebfee95-af6c-42b9-bdbc-bb5770c0c31a', 'rizal@gmail.com', '6287812903456', 'Rizal Prasetyo', 'participant', 'ACTIVE', NULL, 'Candisari', 'Kota Semarang', 'Jawa Barat', 'TikTok', 980, 0, 2500000, '2026-08-10', NULL, NULL, NULL, TRUE),
('ef68e88d-76dd-483a-b5e6-2e629f3740f3', 'joko@gmail.com', '628999999999', 'Joko (Akun Dinonaktifkan)', 'participant', 'INACTIVE', NULL, 'Baleendah', 'Kab. Bandung', 'Jawa Barat', 'TikTok', 0, 0, 2000000, '2026-08-01', NULL, NULL, NULL, TRUE)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, phone = EXCLUDED.phone, status = EXCLUDED.status;

-- 4. SEED MENTOR ASSIGNMENTS (MENGGUNAKAN UUID AKTUAL MENTOR)
INSERT INTO public.mentor_assignments (id, mentor_id, training_point_id, district, city, status, start_date, notes) VALUES
('asg_1', '67b3fa8a-06c3-4b2c-bb7f-71740e902ec7', 'loc_baleendah', 'Baleendah', 'Kab. Bandung', 'active', '2026-08-01', 'Pembina Utama Kecamatan'),
('asg_2', '67b3fa8a-06c3-4b2c-bb7f-71740e902ec7', 'loc_bdgkulon', 'Bandung Kulon', 'Kota Bandung', 'active', '2026-08-05', 'Pembina Pendamping Kecamatan'),
('asg_3', 'ef3d433e-c62f-4057-b8a4-ea4da6250ff9', 'loc_baleendah', 'Baleendah', 'Kab. Bandung', 'active', '2026-08-01', 'Mentor Konten Shopee'),
('asg_hist1', 'ef3d433e-c62f-4057-b8a4-ea4da6250ff9', 'loc_menteng', 'Menteng', 'Jakarta Pusat', 'transferred', '2026-06-01', 'Rotasi penugasan ke Kec. Baleendah')
ON CONFLICT (id) DO NOTHING;

-- 5. SEED DAILY REPORTS & CONTENT ITEMS (MENGGUNAKAN UUID AKTUAL PESERTA)
INSERT INTO public.daily_reports (id, participant_id, report_date, status, is_locked, obstacles, total_videos, total_views, total_orders, tiktok_commission, shopee_commission, total_commission) VALUES
('rep_103', '4b099276-e81a-4028-b17c-a35df3153b2d', '2026-08-19', 'submitted', false, NULL, 2, 34200, 85, 450000, 315000, 765000),
('rep_102', '4b099276-e81a-4028-b17c-a35df3153b2d', '2026-08-18', 'submitted', false, NULL, 2, 28900, 68, 380000, 230000, 610000),
('rep_101', '4b099276-e81a-4028-b17c-a35df3153b2d', '2026-08-17', 'submitted', false, NULL, 1, 15400, 42, 220000, 160000, 380000),
('rep_202', 'ce15cbc2-bef8-4c48-be68-55ac50c22017', '2026-08-19', 'submitted', false, NULL, 1, 14200, 31, 0, 390000, 390000),
('rep_301', '462bea52-74f0-4578-a8b3-af9d3dff555a', '2026-08-18', 'submitted', false, NULL, 1, 1200, 2, 15000, 20000, 35000),
('rep_401', 'd8b16399-2013-4f31-8f24-bdebab31ffa0', '2026-08-16', 'submitted', false, NULL, 1, 650, 0, 0, 0, 0),
('rep_501', 'bec4af50-79cd-491b-b91d-e87fec1c9a52', '2026-08-18', 'submitted', false, NULL, 1, 2100, 4, 0, 48000, 48000),
('rep_701', '6ebfee95-af6c-42b9-bdbc-bb5770c0c31a', '2026-08-19', 'submitted', false, NULL, 1, 9800, 22, 198000, 0, 198000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.content_items (id, report_id, participant_id, product_id, platform, content_url, product_name, content_type, views_count) VALUES
('c101', 'rep_103', '4b099276-e81a-4028-b17c-a35df3153b2d', NULL, 'TikTok', 'https://tiktok.com/@budi/video/103', 'Kipas Angin Mini Portable', 'Review Produk', 22400),
('c102', 'rep_103', '4b099276-e81a-4028-b17c-a35df3153b2d', NULL, 'Shopee', 'https://shopee.co.id/video/s101', 'Tumbler Ergonomis 1L', 'Soft Selling / Storytelling', 11800),
('c103', 'rep_102', '4b099276-e81a-4028-b17c-a35df3153b2d', NULL, 'TikTok', 'https://tiktok.com/@budi/video/102', 'Lampu Tidur Proyektor', 'Unboxing', 18900),
('c104', 'rep_102', '4b099276-e81a-4028-b17c-a35df3153b2d', NULL, 'Shopee', 'https://shopee.co.id/video/s102', 'Organiser Meja Aesthetic', 'Edukasi / Tutorial', 10000),
('c105', 'rep_101', '4b099276-e81a-4028-b17c-a35df3153b2d', NULL, 'TikTok', 'https://tiktok.com/@budi/video/101', 'Botol Minum Tumbler', 'Review Produk', 15400),
('c201', 'rep_202', 'ce15cbc2-bef8-4c48-be68-55ac50c22017', NULL, 'Shopee', 'https://shopee.co.id/video/202', 'Hijab Pashmina Silk', 'Review Produk', 14200),
('c301', 'rep_301', '462bea52-74f0-4578-a8b3-af9d3dff555a', NULL, 'TikTok', 'https://tiktok.com/@andi/video/301', 'Headset TWS Bluetooth', 'Komparasi / Live', 1200),
('c401', 'rep_401', 'd8b16399-2013-4f31-8f24-bdebab31ffa0', NULL, 'TikTok', 'https://tiktok.com/@dewi/video/401', 'Skincare Brightening Serum', 'Edukasi / Tutorial', 650),
('c501', 'rep_501', 'bec4af50-79cd-491b-b91d-e87fec1c9a52', NULL, 'Shopee', 'https://shopee.co.id/video/501', 'Holder HP Mobil Automatic', 'Review Produk', 2100),
('c701', 'rep_701', '6ebfee95-af6c-42b9-bdbc-bb5770c0c31a', NULL, 'TikTok', 'https://tiktok.com/@rizal/video/701', 'T-Shirt Oversize Cotton Combed', 'Soft Selling / Storytelling', 9800)
ON CONFLICT (id) DO NOTHING;

-- 6. SEED MATERIALS & TIPS
INSERT INTO public.materials (id, title, platform, category, description, url, label, status, featured, sort_order, clicks_count) VALUES
('mat_1', 'Formula Hook 3 Detik Pertama FYP TikTok', 'TikTok', 'Strategi Hook', 'Panduan menyusun kalimat pembuka (Visual + Text + Sound) menghentikan scroll audiens dalam 3 detik.', 'https://rumahaffiliate.id/materi/hook-3-detik-fyp', 'TikTok • Strategi Hook', 'ACTIVE', true, 1, 142),
('mat_2', 'Shopee Video Mastery: Trik Banjir Komisi', 'Shopee', 'Script & Content', 'Trik menyematkan keranjang oranye pada Shopee Video dan memilih produk komisi tinggi XTRA.', 'https://rumahaffiliate.id/materi/shopee-video-mastery', 'Shopee • Shopee Video', 'ACTIVE', true, 2, 98),
('mat_3', 'Template Skrip Soft Selling Product Home & Living', 'Umum', 'Script & Content', 'Struktur skrip Storytelling: Problem -> Pain Point -> Solusi Produk -> CTA Keranjang.', 'https://rumahaffiliate.id/materi/template-skrip-softsell', 'Umum • Script & Content', 'ACTIVE', false, 3, 75),
('mat_4', 'Mengatasi Views Dropping & Copyright Sound Restriksi', 'TikTok', 'Mindset & Tips', 'Langkah audit akun: Cara ganti commercial audio, cek kesehatan akun, dan jadwal posting.', 'https://rumahaffiliate.id/materi/mengatasi-views-drop', 'TikTok • Mindset & Tips', 'ACTIVE', false, 4, 110)
ON CONFLICT (id) DO NOTHING;

-- 7. SEED AUDIT LOGS (MENGGUNAKAN UUID AKTUAL TARGET)
INSERT INTO public.audit_logs (id, actor_name, actor_role, action, target_user_id, target_user_name, target_user_role, details, timestamp) VALUES
('audit_1', 'Super Admin', 'admin', 'APPROVE_MENTOR', '71bcbf62-c784-49dd-b85c-066950c1f009', 'Dewi Anggraeni', 'mentor', 'Menyetujui pendaftaran mentor Dewi Anggraeni (Status: APPROVED_UNASSIGNED)', '2026-08-26T08:00:00Z'),
('audit_2', 'Super Admin', 'admin', 'ASSIGN_MENTOR', '67b3fa8a-06c3-4b2c-bb7f-71740e902ec7', 'Hendra Pratama', 'mentor', 'Menugaskan mentor Hendra Pratama ke wilayah Kec. Baleendah & Kec. Bandung Kulon', '2026-08-25T09:00:00Z')
ON CONFLICT (id) DO NOTHING;
