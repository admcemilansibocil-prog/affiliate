// ============================================================================
// RUMAH AFFILIATE - SUPABASE CLIENT & SERVICE ADAPTER
// File: src/services/supabaseService.ts
// Target Domain: https://rumahaffiliate.id
// Status: DYNAMIC ENVIRONMENT VARIABLES (NO HARDCODED KEYS)
// ============================================================================

export interface SupabaseConfig {
  supabaseUrl: string;
  supabasePublishableKey: string;
}

export type AppEnvironment = 'development' | 'staging' | 'production';

export const getEnvironment = (): AppEnvironment => {
  const mode =
    (import.meta as any).env?.VITE_APP_ENV ||
    (import.meta as any).env?.MODE ||
    (import.meta as any).env?.NODE_ENV ||
    'development';

  if (mode === 'production') return 'production';
  if (mode === 'staging') return 'staging';

  return 'development';
};

export const isSupabaseConfigured = (): boolean => {
  const env = getEnvironment();

  const url = (import.meta as any).env?.VITE_SUPABASE_URL;

  const key =
    (import.meta as any).env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
    (import.meta as any).env?.VITE_SUPABASE_ANON_KEY;

  if (env === 'production') {
    // PRODUCTION SAFETY GUARD
    // Jangan izinkan production menggunakan database staging.
    if (url && url.includes('ymdrhtkpyufynbrdwdn')) {
      console.error(
        '🚨 [CRITICAL SECURITY ERROR] Lingkungan Production mendeteksi URL Staging. Koneksi diblokir.'
      );

      return false;
    }

    return Boolean(
      url &&
        key &&
        !url.includes('your-project-ref') &&
        !url.includes('YOUR_PRODUCTION')
    );
  }

  return Boolean(
    url &&
      key &&
      url !== 'https://your-project-ref.supabase.co'
  );
};

/**
 * Universal Database Service Interface
 *
 * Public credentials dibaca dari environment variables:
 * - VITE_SUPABASE_URL
 * - VITE_SUPABASE_PUBLISHABLE_KEY
 */
export class DatabaseService {
  // --------------------------------------------------------------------------
  // BASE URL
  // --------------------------------------------------------------------------

  private static getBaseUrl(): string {
    const env = getEnvironment();

    const url =
      (import.meta as any).env?.VITE_SUPABASE_URL || '';

    if (
      env === 'production' &&
      url.includes('ymdrhtkpyufynbrdwdn')
    ) {
      throw new Error(
        '🚨 KEAMANAN KRITIS: Production tidak diizinkan menggunakan URL database Staging.'
      );
    }

    return url;
  }

  // --------------------------------------------------------------------------
  // PUBLISHABLE KEY
  // --------------------------------------------------------------------------

  private static getPublishableKey(): string {
    return (
      (import.meta as any).env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
      (import.meta as any).env?.VITE_SUPABASE_ANON_KEY ||
      ''
    );
  }

  // --------------------------------------------------------------------------
  // HEADERS
  // --------------------------------------------------------------------------

  private static getHeaders(token?: string) {
    const key = this.getPublishableKey();

    return {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${token || key}`,
      Prefer: 'return=representation'
    };
  }

  // --------------------------------------------------------------------------
  // ERROR HANDLER
  // --------------------------------------------------------------------------

  private static handleFailure(
    operation: string,
    error: any
  ) {
    const env = getEnvironment();

    if (
      env === 'production' ||
      env === 'staging'
    ) {
      console.error(
        `[DATABASE ERROR in ${env}] ${operation}:`,
        error
      );

      throw new Error(
        `Koneksi database ${env} gagal pada operasi ${operation}. Silakan muat ulang.`
      );
    }

    console.warn(
      `[DEV FALLBACK] ${operation} failed:`,
      error
    );

    return null;
  }

  // ==========================================================================
  // 0. HEALTH / CONNECTIVITY TEST
  // ==========================================================================

  static async checkConnection(): Promise<{
    ok: boolean;
    status: number;
    message: string;
  }> {
    if (!isSupabaseConfigured()) {
      return {
        ok: false,
        status: 0,
        message:
          'Supabase URL atau Publishable Key belum dikonfigurasi di environment variables.'
      };
    }

    try {
      const url = this.getBaseUrl();

      const res = await fetch(
        `${url}/auth/v1/health`,
        {
          headers: this.getHeaders()
        }
      );

      return {
        ok: res.ok || res.status === 200,
        status: res.status,
        message: res.ok
          ? 'Terhubung ke Supabase Auth API'
          : `HTTP ${res.status}: ${res.statusText}`
      };
    } catch (e: any) {
      return {
        ok: false,
        status: 500,
        message:
          e.message ||
          'Gagal menghubungi server Supabase'
      };
    }
  }

  // ==========================================================================
  // 1. PROFILES / USERS
  // ==========================================================================

  static async getProfiles(token?: string) {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/profiles?select=*`,
        {
          headers: this.getHeaders(token)
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getProfiles',
        e
      );
    }
  }

  // ==========================================================================
  // 2. TRAINING POINTS
  // ==========================================================================

  static async getTrainingPoints() {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/training_points?select=*`,
        {
          headers: this.getHeaders()
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getTrainingPoints',
        e
      );
    }
  }

  // ==========================================================================
  // 3. PRODUCTS MASTER CATALOG
  // ==========================================================================

  static async getProducts() {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/products?is_active=eq.true&order=name.asc`,
        {
          headers: this.getHeaders()
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getProducts',
        e
      );
    }
  }

  // ==========================================================================
  // 4. MENTOR ASSIGNMENTS
  // ==========================================================================

  static async getMentorAssignments(
    token?: string
  ) {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/mentor_assignments?select=*`,
        {
          headers: this.getHeaders(token)
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getMentorAssignments',
        e
      );
    }
  }

  // ==========================================================================
  // 5. DAILY REPORTS
  // ==========================================================================

  static async getDailyReports(
    token?: string
  ) {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/daily_reports?select=*,content_items(*)`,
        {
          headers: this.getHeaders(token)
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getDailyReports',
        e
      );
    }
  }

  // ==========================================================================
  // 6. MATERIALS & TIPS
  // ==========================================================================

  static async getMaterials(
    token?: string
  ) {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/materials?status=eq.ACTIVE&order=featured.desc,sort_order.asc`,
        {
          headers: this.getHeaders(token)
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getMaterials',
        e
      );
    }
  }

  // ==========================================================================
  // 7. PRODUCT ANALYTICS VIEW
  // ==========================================================================

  static async getProductAnalytics(
    token?: string
  ) {
    if (!isSupabaseConfigured()) {
      if (getEnvironment() !== 'development') {
        throw new Error(
          'Konfigurasi Supabase belum terpasang.'
        );
      }

      return null;
    }

    try {
      const res = await fetch(
        `${this.getBaseUrl()}/rest/v1/view_product_analytics?select=*&order=total_commission_earned.desc`,
        {
          headers: this.getHeaders(token)
        }
      );

      if (!res.ok) {
        throw new Error(
          `HTTP ${res.status}: ${await res.text()}`
        );
      }

      return await res.json();
    } catch (e) {
      return this.handleFailure(
        'getProductAnalytics',
        e
      );
    }
  }

  // ==========================================================================
  // 8. SAVE / UPDATE DAILY REPORT
  // ==========================================================================
  //
  // Digunakan oleh form laporan harian peserta.
  //
  // Jika laporan untuk participant + tanggal tersebut sudah ada:
  //     UPDATE
  //
  // Jika belum ada:
  //     INSERT
  //
  // Database juga memiliki UNIQUE(participant_id, report_date).
  // ==========================================================================

  static async saveDailyReport(
    participantId: string,
    reportDate: string,
    data: {
      totalVideos: number;
      totalViews: number;
      totalOrders: number;
      totalCommission: number;
      obstacles: string;
    },
    token?: string
  ) {
    if (!isSupabaseConfigured()) {
      throw new Error(
        'Supabase belum dikonfigurasi. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY.'
      );
    }

    try {
      const baseUrl =
        `${this.getBaseUrl()}/rest/v1/daily_reports`;

      // ----------------------------------------------------------------------
      // Cek apakah laporan tanggal tersebut sudah ada
      // ----------------------------------------------------------------------

      const checkResponse = await fetch(
        `${baseUrl}?participant_id=eq.${encodeURIComponent(
          participantId
        )}&report_date=eq.${encodeURIComponent(
          reportDate
        )}&select=id`,
        {
          method: 'GET',
          headers: this.getHeaders(token)
        }
      );

      if (!checkResponse.ok) {
        throw new Error(
          `Gagal memeriksa laporan: HTTP ${checkResponse.status}: ${await checkResponse.text()}`
        );
      }

      const existingReports =
        await checkResponse.json();

      // ----------------------------------------------------------------------
      // Data yang akan disimpan
      // ----------------------------------------------------------------------

      const payload = {
        participant_id: participantId,
        report_date: reportDate,
        total_videos: Number(data.totalVideos) || 0,
        total_views: Number(data.totalViews) || 0,
        total_orders: Number(data.totalOrders) || 0,
        total_commission:
          Number(data.totalCommission) || 0,
        obstacles: data.obstacles || '',
        status: 'submitted',
        updated_at: new Date().toISOString()
      };

      // ----------------------------------------------------------------------
      // UPDATE
      // ----------------------------------------------------------------------

      if (
        Array.isArray(existingReports) &&
        existingReports.length > 0
      ) {
        const existingId =
          existingReports[0].id;

        const updateResponse = await fetch(
          `${baseUrl}?id=eq.${encodeURIComponent(
            existingId
          )}`,
          {
            method: 'PATCH',
            headers: this.getHeaders(token),
            body: JSON.stringify(payload)
          }
        );

        if (!updateResponse.ok) {
          throw new Error(
            `Gagal memperbarui laporan: HTTP ${updateResponse.status}: ${await updateResponse.text()}`
          );
        }

        const updated =
          await updateResponse.json();

        return updated[0] || null;
      }

      // ----------------------------------------------------------------------
      // INSERT
      // ----------------------------------------------------------------------

      const insertResponse = await fetch(
        baseUrl,
        {
          method: 'POST',
          headers: this.getHeaders(token),
          body: JSON.stringify(payload)
        }
      );

      if (!insertResponse.ok) {
        throw new Error(
          `Gagal menyimpan laporan: HTTP ${insertResponse.status}: ${await insertResponse.text()}`
        );
      }

      const inserted =
        await insertResponse.json();

      return inserted[0] || null;
    } catch (error) {
      console.error(
        '[Supabase] saveDailyReport:',
        error
      );

      throw error;
    }
  }
}