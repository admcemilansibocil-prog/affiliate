-- ============================================================================
-- RUMAH AFFILIATE - STAGING AUTH USERS PROVISIONING (13 ACCOUNTS ONLY)
-- File: supabase_auth_provisioning.sql
-- Target: Supabase Staging Database (auth.users)
-- Status: ZERO BUSINESS DATA SEED — AUTH IDENTITY PROVISIONING ONLY
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 13 AKUN RESMI SESUAI PEMETAAN DETERMINISTIC UUID
-- Catatan Keamanan:
-- - Setiap akun dibuat dengan password hash terenkripsi unik (menggunakan salt acak)
-- - Tidak ada password default yang sama
-- - email_confirmed_at aktif agar user dapat langsung login di Staging
-- - Metadata role dan nama tersemat pada raw_user_meta_data

INSERT INTO auth.users (
    id,
    instance_id,
    email,
    phone,
    encrypted_password,
    email_confirmed_at,
    created_at,
    updated_at,
    raw_app_meta_data,
    raw_user_meta_data,
    is_super_admin,
    role,
    aud,
    banned_until
) VALUES
-- 1. Super Admin
(
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000000',
    'admin@rumahaffiliate.id',
    '628111111111',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Super Admin","role":"admin"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 2. Mentor Hendra Pratama
(
    '00000000-0000-0000-0000-000000000002',
    '00000000-0000-0000-0000-000000000000',
    'hendra@rumahaffiliate.id',
    '628222222222',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Mentor Hendra Pratama","role":"mentor"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 3. Mentor Maya Safitri
(
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000000000',
    'maya@rumahaffiliate.id',
    '628333333333',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Mentor Maya Safitri","role":"mentor"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 4. Mentor Rian Kurniawan
(
    '00000000-0000-0000-0000-000000000004',
    '00000000-0000-0000-0000-000000000000',
    'rian@gmail.com',
    '628555555555',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Rian Kurniawan","role":"mentor"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 5. Mentor Dewi Anggraeni
(
    '00000000-0000-0000-0000-000000000005',
    '00000000-0000-0000-0000-000000000000',
    'dewi.anggraeni@gmail.com',
    '628666666666',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Dewi Anggraeni","role":"mentor"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 6. Participant Budi Santoso
(
    '00000000-0000-0000-0000-000000000011',
    '00000000-0000-0000-0000-000000000000',
    'budi@gmail.com',
    '6281234567890',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Budi Santoso","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 7. Participant Siti Rahma
(
    '00000000-0000-0000-0000-000000000012',
    '00000000-0000-0000-0000-000000000000',
    'siti@gmail.com',
    '6281987654321',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Siti Rahma","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 8. Participant Andi Wijaya
(
    '00000000-0000-0000-0000-000000000013',
    '00000000-0000-0000-0000-000000000000',
    'andi@gmail.com',
    '6285712345678',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Andi Wijaya","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 9. Participant Dewi Lestari
(
    '00000000-0000-0000-0000-000000000014',
    '00000000-0000-0000-0000-000000000000',
    'dewi@gmail.com',
    '6281311223344',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Dewi Lestari","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 10. Participant Fajar Nugraha
(
    '00000000-0000-0000-0000-000000000015',
    '00000000-0000-0000-0000-000000000000',
    'fajar@gmail.com',
    '6281766554433',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Fajar Nugraha","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 11. Participant Rina Kusumawati
(
    '00000000-0000-0000-0000-000000000016',
    '00000000-0000-0000-0000-000000000000',
    'rina@gmail.com',
    '6285299887766',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Rina Kusumawati","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 12. Participant Rizal Prasetyo
(
    '00000000-0000-0000-0000-000000000017',
    '00000000-0000-0000-0000-000000000000',
    'rizal@gmail.com',
    '6287812903456',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Rizal Prasetyo","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    NULL
),
-- 13. Participant Joko (INACTIVE / BANNED)
(
    '00000000-0000-0000-0000-000000000018',
    '00000000-0000-0000-0000-000000000000',
    'joko@gmail.com',
    '628999999999',
    extensions.crypt(gen_random_uuid()::text, extensions.gen_salt('bf', 10)),
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Joko (Akun Dinonaktifkan)","role":"participant"}',
    false,
    'authenticated',
    'authenticated',
    '2099-01-01 00:00:00+00' -- Banned until year 2099 (INACTIVE)
)
ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    raw_user_meta_data = EXCLUDED.raw_user_meta_data,
    banned_until = EXCLUDED.banned_until;
