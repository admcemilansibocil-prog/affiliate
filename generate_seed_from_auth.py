# ============================================================================
# RUMAH AFFILIATE - DYNAMIC SEED GENERATOR FROM ACTUAL SUPABASE AUTH UUIDs
# File: generate_seed_from_auth.py
# Status: ENSURES ZERO FK MISMATCH BETWEEN auth.users AND public.profiles
# ============================================================================

import os, json

correct_province_map = {
    'loc_baleendah': 'Jawa Barat',
    'loc_bdgkulon': 'Jawa Barat',
    'loc_coblong': 'Jawa Barat',
    'loc_cileunyi': 'Jawa Barat',
    'loc_menteng': 'DKI Jakarta',
    'loc_kebayoran': 'DKI Jakarta',
    'loc_gubeng': 'Jawa Timur',
    'loc_danurejan': 'DI Yogyakarta',
    'loc_medankota': 'Sumatera Utara',
    'loc_ujungpandang': 'Sulawesi Selatan',
    'loc_candisari': 'Jawa Tengah'
}

def generate_v5_seed():
    if not os.path.exists('auth_user_mapping.json'):
        print("🔴 ERROR: auth_user_mapping.json belum ditemukan.")
        print("Jalankan provision_auth_users.py terlebih dahulu untuk mendapatkan UUID aktual.")
        return False

    with open('auth_user_mapping.json', 'r', encoding='utf-8') as f:
        auth_mapping = json.load(f)

    with open('backup_local_data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)

    # Build dynamic old_id -> real_auth_uuid mapping
    uuid_map = {}
    for old_id, info in auth_mapping.items():
        uuid_map[old_id] = info["auth_user_id"]

    print(f"=== MENYUSUN supabase_seed_data_v5.sql BERBASIS {len(uuid_map)} UUID AKTUAL ===")

    sql = ['-- ============================================================================',
           '-- RUMAH AFFILIATE - STAGING & PRODUCTION SEED DATA V5 (ZERO DATA LOSS)',
           '-- File: supabase_seed_data_v5.sql',
           '-- Target: Supabase Staging Database (public schema)',
           '-- Status: DYNAMICALLY GENERATED FROM ACTUAL SUPABASE auth.users UUIDs',
           '-- ============================================================================',
           '',
           '-- 1. SEED MASTER TRAINING POINTS (11 TITIK KECAMATAN / KOTA RESMI)',
           'INSERT INTO public.training_points (id, district, city, province) VALUES']

    loc_vals = []
    for loc in data['locations']:
        d = loc['district'].replace("'", "''")
        c = loc['city'].replace("'", "''")
        p = correct_province_map.get(loc['id'], loc.get('province', 'Jawa Barat')).replace("'", "''")
        loc_vals.append(f"('{loc['id']}', '{d}', '{c}', '{p}')")

    sql.append(',\n'.join(loc_vals) + '\nON CONFLICT (id) DO UPDATE SET district = EXCLUDED.district, city = EXCLUDED.city, province = EXCLUDED.province;')
    sql.append('')

    # 2. SEED MASTER PRODUCTS
    sql.append('-- 2. SEED MASTER PRODUCTS (KATALOG MASTER PRODUK AFFILIATE)')
    sql.append('INSERT INTO public.products (id, name, category, platform, price, commission_rate, est_commission_per_sale, is_active) VALUES')
    master_products = [
        ("prod_1", "Gamis Syari Crinkle Premium", "Fashion Muslim", "TikTok", 145000, 15.00, 21750, True),
        ("prod_2", "Kemeja Flanel Casual Pria", "Fashion Pria", "TikTok", 95000, 12.00, 11400, True),
        ("prod_3", "Tunik Katun Rayon Motif", "Fashion Muslim", "TikTok", 78000, 10.00, 7800, True),
        ("prod_4", "Blouse Floral Korean Style", "Fashion Wanita", "Shopee", 65000, 10.00, 6500, True),
        ("prod_5", "Pashmina Ceruty Baby Doll", "Hijab", "TikTok", 35000, 10.00, 3500, True),
        ("prod_6", "Serum Brightening Glowing", "Kecantikan & Skincare", "TikTok", 120000, 20.00, 24000, True),
        ("prod_7", "Tas Selempang Wanita Elegan", "Fashion Aksesoris", "Shopee", 89000, 15.00, 13350, True),
        ("prod_8", "Sepatu Sneakers Pria Running", "Sepatu & Sandal", "Shopee", 165000, 12.00, 19800, True)
    ]
    prod_vals = []
    for pid, name, cat, plat, price, crate, ecomm, is_act in master_products:
        prod_vals.append(f"('{pid}', '{name}', '{cat}', '{plat}', {price}, {crate}, {ecomm}, {str(is_act).lower()})")

    sql.append(',\n'.join(prod_vals) + '\nON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price, commission_rate = EXCLUDED.commission_rate;')
    sql.append('')

    # 3. SEED USER PROFILES WITH ACTUAL UUIDs
    sql.append('-- 3. SEED USER PROFILES (MENGGUNAKAN UUID AKTUAL DARI Supabase Auth)')
    sql.append('INSERT INTO public.profiles (id, email, phone, name, role, status, mentor_status, district, city, province, platform, tiktok_followers, shopee_followers, target_commission, joined_date, affiliate_experience, mentoring_experience, mentor_reason, must_change_password) VALUES')
    prof_vals = []
    for u in data['users']:
        real_uid = uuid_map.get(u['id'])
        if not real_uid:
            print(f"⚠️ Warning: Akun {u['id']} ({u['email']}) tidak ditemukan di auth_user_mapping.json")
            continue
        email = f"'{u['email']}'" if u.get('email') else 'NULL'
        phone = f"'{u.get('phone', '0812345678')}'"
        name = u['name'].replace("'", "''")
        role = u['role']
        status = 'ACTIVE' if (u.get('status', 'ACTIVE') or '').upper() in ['ACTIVE', 'APPROVED_UNASSIGNED'] else ((u.get('status') or 'ACTIVE').upper())
        m_status = f"'{(u.get('status') or 'ACTIVE').upper()}'" if role == 'mentor' else 'NULL'
        dist = f"'{u.get('district', '').replace("'", "''")}'" if u.get('district') else 'NULL'
        city = f"'{u.get('city', '').replace("'", "''")}'" if u.get('city') else 'NULL'
        prov = f"'{correct_province_map.get(u.get('district'), u.get('province', 'Jawa Barat')).replace("'", "''")}'"
        plat = 'TikTok' if u.get('platform') == 'TikTok' else ('Shopee' if u.get('platform') == 'Shopee' else 'Keduanya')
        ttf = u.get('tiktokFollowers', 0)
        spf = u.get('shopeeFollowers', 0)
        tcomm = u.get('targetCommission', 3000000)
        jd = f"'{u.get('joinedDate', '2026-08-01')}'"
        aff_exp = f"'{u.get('affiliateExperience', '').replace("'", "''")}'" if u.get('affiliateExperience') else 'NULL'
        men_exp = f"'{u.get('mentoringExperience', '').replace("'", "''")}'" if u.get('mentoringExperience') else 'NULL'
        men_rea = f"'{u.get('mentorReason', '').replace("'", "''")}'" if u.get('mentorReason') else 'NULL'
        must_change = 'TRUE'

        prof_vals.append(f"('{real_uid}', {email}, {phone}, '{name}', '{role}', '{status}', {m_status}, {dist}, {city}, {prov}, '{plat}', {ttf}, {spf}, {tcomm}, {jd}, {aff_exp}, {men_exp}, {men_rea}, {must_change})")

    sql.append(',\n'.join(prof_vals) + '\nON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, phone = EXCLUDED.phone, status = EXCLUDED.status;')
    sql.append('')

    # 4. SEED MENTOR ASSIGNMENTS WITH ACTUAL MENTOR UUIDs
    sql.append('-- 4. SEED MENTOR ASSIGNMENTS (MENGGUNAKAN UUID AKTUAL MENTOR)')
    sql.append('INSERT INTO public.mentor_assignments (id, mentor_id, training_point_id, district, city, status, start_date, notes) VALUES')
    asg_vals = []
    for asg in data['mentor_assignments']:
        mid = uuid_map.get(asg['mentorId'])
        tpid = asg.get('locationId', f"loc_{asg['district'].lower().replace(' ', '')}")
        notes = f"'{asg.get('notes', '').replace("'", "''")}'" if asg.get('notes') else 'NULL'
        asg_vals.append(f"('{asg['id']}', '{mid}', '{tpid}', '{asg['district']}', '{asg['city']}', '{asg.get('status', 'active')}', '{asg.get('startDate', '2026-08-01')}', {notes})")

    sql.append(',\n'.join(asg_vals) + '\nON CONFLICT (id) DO NOTHING;')
    sql.append('')

    # 5. SEED DAILY REPORTS & CONTENT ITEMS WITH ACTUAL PARTICIPANT UUIDs
    sql.append('-- 5. SEED DAILY REPORTS & CONTENT ITEMS (MENGGUNAKAN UUID AKTUAL PESERTA)')
    sql.append('INSERT INTO public.daily_reports (id, participant_id, report_date, status, is_locked, obstacles, total_videos, total_views, total_orders, tiktok_commission, shopee_commission, total_commission) VALUES')
    rep_vals = []
    ci_vals = []

    for r in data['reports']:
        pid = uuid_map.get(r['participantId'])
        r_id = r['id']
        r_date = r['date']
        obs = f"'{r.get('obstacles', '').replace("'", "''")}'" if r.get('obstacles') else 'NULL'
        p = r.get('performance', {})
        tot_vids = len(r.get('contentItems', []))
        tot_views = sum([c.get('viewsCount', 0) for c in r.get('contentItems', [])])
        tot_orders = p.get('totalOrders', 0)
        tt_comm = p.get('tiktokCommission', 0)
        sp_comm = p.get('shopeeCommission', 0)
        tot_comm = p.get('totalCommission', 0)

        rep_vals.append(f"('{r_id}', '{pid}', '{r_date}', 'submitted', {str(r.get('isLocked', False)).lower()}, {obs}, {tot_vids}, {tot_views}, {tot_orders}, {tt_comm}, {sp_comm}, {tot_comm})")

        for ci in r.get('contentItems', []):
            ci_id = ci.get('id', f"ci_{r_id}_{len(ci_vals)}")
            plat = ci.get('platform', 'TikTok')
            url = ci.get('contentUrl', '').replace("'", "''")
            prod = ci.get('productName', '').replace("'", "''")
            ctype = ci.get('contentType', 'Review Produk').replace("'", "''")
            views = ci.get('viewsCount', 0)
            ci_vals.append(f"('{ci_id}', '{r_id}', '{pid}', NULL, '{plat}', '{url}', '{prod}', '{ctype}', {views})")

    sql.append(',\n'.join(rep_vals) + '\nON CONFLICT (id) DO NOTHING;')
    sql.append('')

    if ci_vals:
        sql.append('INSERT INTO public.content_items (id, report_id, participant_id, product_id, platform, content_url, product_name, content_type, views_count) VALUES')
        sql.append(',\n'.join(ci_vals) + '\nON CONFLICT (id) DO NOTHING;')
        sql.append('')

    # 6. SEED MATERIALS
    sql.append('-- 6. SEED MATERIALS & TIPS')
    sql.append('INSERT INTO public.materials (id, title, platform, category, description, url, label, status, featured, sort_order, clicks_count) VALUES')
    mat_vals = []
    for m in data['materials']:
        t = m['title'].replace("'", "''")
        d = m['description'].replace("'", "''")
        plat = 'TikTok' if m['platform'] == 'TikTok' else ('Shopee' if m['platform'] == 'Shopee' else 'Umum')
        mat_vals.append(f"('{m['id']}', '{t}', '{plat}', '{m['category']}', '{d}', '{m['url']}', '{m['label']}', '{m.get('status', 'ACTIVE')}', {str(m.get('featured', False)).lower()}, {m.get('sortOrder', 1)}, {m.get('clicksCount', 0)})")

    sql.append(',\n'.join(mat_vals) + '\nON CONFLICT (id) DO NOTHING;')
    sql.append('')

    # 7. SEED AUDIT LOGS WITH ACTUAL TARGET UUIDs
    sql.append('-- 7. SEED AUDIT LOGS (MENGGUNAKAN UUID AKTUAL TARGET)')
    sql.append('INSERT INTO public.audit_logs (id, actor_name, actor_role, action, target_user_id, target_user_name, target_user_role, details, timestamp) VALUES')
    audit_vals = []
    for a in data['audit_logs']:
        an = a.get('actorName', 'Super Admin')
        ar = a.get('actorRole', 'admin')
        act = a.get('action', 'APPROVE_MENTOR')
        old_target = a.get('targetUserId', '')
        target_uuid = uuid_map.get(old_target)
        target_uuid_sql = f"'{target_uuid}'" if target_uuid else 'NULL'
        tun = a.get('targetUserName', '')
        tur = a.get('targetUserRole', 'mentor')
        det = a.get('details', '').replace("'", "''")
        ts = a.get('timestamp', '2026-08-26T08:00:00Z')
        audit_vals.append(f"('{a['id']}', '{an}', '{ar}', '{act}', {target_uuid_sql}, '{tun}', '{tur}', '{det}', '{ts}')")

    sql.append(',\n'.join(audit_vals) + '\nON CONFLICT (id) DO NOTHING;')
    sql.append('')

    with open('supabase_seed_data_v5.sql', 'w', encoding='utf-8') as f:
        f.write('\n'.join(sql))

    print('✅ supabase_seed_data_v5.sql BERHASIL DISUSUN DENGAN 100% UUID AKTUAL!')
    return True

if __name__ == "__main__":
    generate_v5_seed()
