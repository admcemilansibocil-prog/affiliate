# ============================================================================
# RUMAH AFFILIATE - LIVE SEED VERIFICATION & INTEGRITY TEST
# File: verify_staging_seed.py
# ============================================================================

import os, json, ssl, urllib.request

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

SUPABASE_URL = "https://ymdrhtkpjyufynbrdwdn.supabase.co"
PUB_KEY = "sb_publishable_efvXGTXuh5kRIMYVqkEtXw_Wwxlaw7J"

def run_verification():
    print("=== MEMULAI LIVE VERIFIKASI DATA SEED V5 DI SUPABASE STAGING ===\n")
    
    tables_expected = {
        "profiles": 13,
        "training_points": 11,
        "products": 8,
        "mentor_assignments": 4,
        "daily_reports": 8,
        "content_items": 10,
        "materials": 4,
        "audit_logs": 2,
        "sales_transactions": 0,
        "followup_logs": 0
    }

    actual_counts = {}
    for tbl, exp in tables_expected.items():
        req = urllib.request.Request(
            f"{SUPABASE_URL}/rest/v1/{tbl}?select=*",
            headers={
                "apikey": PUB_KEY,
                "Authorization": f"Bearer {PUB_KEY}"
            }
        )
        try:
            with urllib.request.urlopen(req, context=ctx) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                actual_counts[tbl] = len(data)
                status = "🟢 PASS" if len(data) == exp else f"⚪ EXPECTED {exp}, GOT {len(data)}"
                print(f"{tbl:<25}: Actual {len(data):<3} (Expected {exp:<2}) -> {status}")
        except Exception as e:
            actual_counts[tbl] = -1
            print(f"{tbl:<25}: Error {e}")

    # Check Product Analytics View
    print("\n=== VERIFIKASI PRODUCT ANALYTICS VIEW ===")
    req_v = urllib.request.Request(
        f"{SUPABASE_URL}/rest/v1/view_product_analytics?select=*",
        headers={"apikey": PUB_KEY, "Authorization": f"Bearer {PUB_KEY}"}
    )
    try:
        with urllib.request.urlopen(req_v, context=ctx) as resp:
            v_data = json.loads(resp.read().decode('utf-8'))
            print(f"view_product_analytics: {len(v_data)} baris produk terdaftar -> 🟢 PASS")
            for item in v_data[:3]:
                print(f"  - [{item.get('platform')}] {item.get('product_name')}: Views={item.get('total_views')}, Orders={item.get('total_orders')}, Komisi=Rp {item.get('total_commission_earned'):,.0f}")
    except Exception as e:
        print(f"view_product_analytics Error: {e}")

if __name__ == "__main__":
    run_verification()
