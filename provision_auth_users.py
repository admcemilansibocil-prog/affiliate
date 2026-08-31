# ============================================================================
# RUMAH AFFILIATE - OFFICIAL SUPABASE AUTH ADMIN API PROVISIONING SCRIPT
# File: provision_auth_users.py
# Target: https://ymdrhtkpjyufynbrdwdn.supabase.co
# Status: DYNAMIC UUID DISCOVERY (SUPABASE AUTH AS SOURCE OF TRUTH)
# ============================================================================

import os, json, secrets, ssl, urllib.request

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

SUPABASE_URL = os.getenv("VITE_SUPABASE_URL", os.getenv("SUPABASE_URL", "https://ymdrhtkpjyufynbrdwdn.supabase.co"))
SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", os.getenv("SUPABASE_SECRET_KEY", "")).strip()

USERS_TO_PROVISION = [
    # 1. Super Admin
    {
        "old_id": "u_admin",
        "email": "admin@rumahaffiliate.id",
        "phone": "628111111111",
        "name": "Super Admin",
        "role": "admin",
        "is_inactive": False
    },
    # 2. Mentors (4 Akun)
    {
        "old_id": "u_mentor1",
        "email": "hendra@rumahaffiliate.id",
        "phone": "628222222222",
        "name": "Mentor Hendra Pratama",
        "role": "mentor",
        "is_inactive": False
    },
    {
        "old_id": "u_mentor2",
        "email": "maya@rumahaffiliate.id",
        "phone": "628333333333",
        "name": "Mentor Maya Safitri",
        "role": "mentor",
        "is_inactive": False
    },
    {
        "old_id": "u_mentor_pending",
        "email": "rian@gmail.com",
        "phone": "628555555555",
        "name": "Rian Kurniawan",
        "role": "mentor",
        "is_inactive": False
    },
    {
        "old_id": "u_mentor_unassigned",
        "email": "dewi.anggraeni@gmail.com",
        "phone": "628666666666",
        "name": "Dewi Anggraeni",
        "role": "mentor",
        "is_inactive": False
    },
    # 3. Participants (7 Active + 1 Inactive)
    {
        "old_id": "p1",
        "email": "budi@gmail.com",
        "phone": "6281234567890",
        "name": "Budi Santoso",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p2",
        "email": "siti@gmail.com",
        "phone": "6281987654321",
        "name": "Siti Rahma",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p3",
        "email": "andi@gmail.com",
        "phone": "6285712345678",
        "name": "Andi Wijaya",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p4",
        "email": "dewi@gmail.com",
        "phone": "6281311223344",
        "name": "Dewi Lestari",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p5",
        "email": "fajar@gmail.com",
        "phone": "6281766554433",
        "name": "Fajar Nugraha",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p6",
        "email": "rina@gmail.com",
        "phone": "6285299887766",
        "name": "Rina Kusumawati",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "p7",
        "email": "rizal@gmail.com",
        "phone": "6287812903456",
        "name": "Rizal Prasetyo",
        "role": "participant",
        "is_inactive": False
    },
    {
        "old_id": "u_inactive_demo",
        "email": "joko@gmail.com",
        "phone": "628999999999",
        "name": "Joko (Akun Dinonaktifkan)",
        "role": "participant",
        "is_inactive": True
    }
]

def get_headers():
    return {
        "apikey": SERVICE_ROLE_KEY,
        "Authorization": f"Bearer {SERVICE_ROLE_KEY}",
        "Content-Type": "application/json"
    }

def fetch_existing_users():
    """Fetch existing users via Supabase Auth Admin API to ensure idempotency."""
    req = urllib.request.Request(
        f"{SUPABASE_URL}/auth/v1/admin/users?per_page=100",
        headers=get_headers()
    )
    try:
        with urllib.request.urlopen(req, context=ctx) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            users = data.get("users", [])
            return {u["email"].lower(): u for u in users if u.get("email")}
    except Exception as e:
        print(f"Error fetching existing users: {e}")
        return {}

def run_provisioning():
    if not SERVICE_ROLE_KEY:
        print("🔴 ERROR: SUPABASE_SERVICE_ROLE_KEY belum terkonfigurasi di environment.")
        print("Silakan export SUPABASE_SERVICE_ROLE_KEY=\"<your-service-role-key>\" sebelum menjalankan skrip ini.")
        return False

    print("=== MEMULAI OFFICIAL SUPABASE AUTH ADMIN API PROVISIONING ===")
    existing_users = fetch_existing_users()
    print(f"User yang sudah ada di Supabase Auth: {len(existing_users)} akun\n")

    auth_id_mapping = {}
    terminal_credentials = []
    created_count = 0
    reused_count = 0

    for user in USERS_TO_PROVISION:
        email_key = user["email"].lower()
        if email_key in existing_users:
            actual_user = existing_users[email_key]
            actual_id = actual_user["id"]
            auth_id_mapping[user["old_id"]] = {
                "email": user["email"],
                "auth_user_id": actual_id,
                "role": user["role"],
                "name": user["name"],
                "is_inactive": user["is_inactive"],
                "status": "EXISTING"
            }
            print(f"ℹ️ [{user['role'].upper()}] {user['email']} sudah terdaftar (UUID Aktual: {actual_id})")
            reused_count += 1
            continue

        # Generate Temporary Password Kriptografis Unik
        temp_password = f"Sec_{secrets.token_urlsafe(10)}!9A"

        # Supabase Auth Admin API Payload (UUID dihasilkan otomatis oleh Supabase Auth)
        payload = {
            "email": user["email"],
            "phone": user["phone"],
            "password": temp_password,
            "email_confirm": True,
            "phone_confirm": True,
            "user_metadata": {
                "name": user["name"],
                "role": user["role"],
                "is_inactive": user["is_inactive"]
            }
        }

        # Ban inactive user via Admin API
        if user["is_inactive"]:
            payload["ban_duration"] = "876000h" # 100 years

        req = urllib.request.Request(
            f"{SUPABASE_URL}/auth/v1/admin/users",
            data=json.dumps(payload).encode('utf-8'),
            headers=get_headers(),
            method='POST'
        )

        try:
            with urllib.request.urlopen(req, context=ctx) as resp:
                if resp.status in [200, 201]:
                    res_data = json.loads(resp.read().decode('utf-8'))
                    # SUPABASE AUTH SEBAGAI SOURCE OF TRUTH: Tangkap UUID aktual dari response
                    actual_id = res_data.get("id")
                    
                    # Simpan metadata mapping TANPA password
                    auth_id_mapping[user["old_id"]] = {
                        "email": user["email"],
                        "auth_user_id": actual_id,
                        "role": user["role"],
                        "name": user["name"],
                        "is_inactive": user["is_inactive"],
                        "status": "CREATED"
                    }
                    
                    # Tambahkan ke daftar handoff terminal satu kali
                    terminal_credentials.append({
                        "role": user["role"].upper(),
                        "name": user["name"],
                        "email": user["email"],
                        "temp_password": temp_password
                    })
                    print(f"✅ [{user['role'].upper()}] {user['email']} berhasil dibuat (UUID Aktual: {actual_id})")
                    created_count += 1
        except urllib.error.HTTPError as e:
            err_body = e.read().decode('utf-8')
            print(f"❌ Gagal membuat {user['email']}: HTTP {e.code} - {err_body}")

    # Simpan mapping resmi ke local mapping file (TANPA PASSWORD)
    with open('auth_user_mapping.json', 'w', encoding='utf-8') as f:
        json.dump(auth_id_mapping, f, indent=2)

    # Cetak Handoff Credentials SATU KALI di terminal
    if terminal_credentials:
        print("\n" + "=" * 70)
        print("  STAGING CREDENTIALS — DISPLAY ONCE (SIMPAN DENGAN AMAN)")
        print("=" * 70)
        print("⚠️  PERINGATAN: Kredensial ini HANYA ditampilkan SATU KALI di layar terminal.")
        print("    Password TIDAK disimpan di auth_user_mapping.json atau file mana pun.")
        print("-" * 70)
        for cred in terminal_credentials:
            print(f"[{cred['role']:<11}] {cred['email']:<28} -> {cred['temp_password']}")
        print("=" * 70)

    print("\n=== RINGKASAN PROVISIONING ===")
    print(f"Total Akun Baru Dibuat  : {created_count}")
    print(f"Total Akun Ditemukan    : {reused_count}")
    print(f"Total Auth Users Aktif  : {len(auth_id_mapping)} / 13")
    print(f"Mapping tersimpan di    : auth_user_mapping.json (Memuat UUID Aktual Supabase)")
    return True

if __name__ == "__main__":
    run_provisioning()
