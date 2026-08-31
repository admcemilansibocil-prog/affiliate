import { Participant, DailyReport, ResourceMaterial, StatusType } from '../types';

const PARTICIPANTS_KEY = 'impact_affiliate_participants_v1';
const REPORTS_KEY = 'impact_affiliate_reports_v1';

// Seed Data Awal untuk Demo/MVP Instant Ready
const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'p1',
    name: 'Budi Santoso',
    phone: '6281234567890',
    location: 'Jakarta',
    platform: 'TikTok',
    joinedDate: '2026-08-01',
    targetCommission: 5000000,
    status: 'Hijau',
    lastReportDate: '2026-08-19'
  },
  {
    id: 'p2',
    name: 'Siti Rahma',
    phone: '6281987654321',
    location: 'Bandung',
    platform: 'Shopee',
    joinedDate: '2026-08-03',
    targetCommission: 3500000,
    status: 'Hijau',
    lastReportDate: '2026-08-19'
  },
  {
    id: 'p3',
    name: 'Andi Wijaya',
    phone: '6285712345678',
    location: 'Surabaya',
    platform: 'TikTok & Shopee',
    joinedDate: '2026-08-05',
    targetCommission: 4000000,
    status: 'Kuning',
    lastReportDate: '2026-08-18'
  },
  {
    id: 'p4',
    name: 'Dewi Lestari',
    phone: '6281311223344',
    location: 'Medan',
    platform: 'TikTok',
    joinedDate: '2026-08-02',
    targetCommission: 6000000,
    status: 'Merah',
    lastReportDate: '2026-08-16'
  },
  {
    id: 'p5',
    name: 'Fajar Nugraha',
    phone: '6281766554433',
    location: 'Yogyakarta',
    platform: 'Shopee',
    joinedDate: '2026-08-07',
    targetCommission: 3000000,
    status: 'Kuning',
    lastReportDate: '2026-08-18'
  },
  {
    id: 'p6',
    name: 'Rina Kusumawati',
    phone: '6285299887766',
    location: 'Makassar',
    platform: 'TikTok & Shopee',
    joinedDate: '2026-08-04',
    targetCommission: 4500000,
    status: 'Merah',
    lastReportDate: '2026-08-15'
  },
  {
    id: 'p7',
    name: 'Rizal Prasetyo',
    phone: '6287812903456',
    location: 'Semarang',
    platform: 'TikTok',
    joinedDate: '2026-08-10',
    targetCommission: 2500000,
    status: 'Hijau',
    lastReportDate: '2026-08-19'
  }
];

const INITIAL_REPORTS: DailyReport[] = [
  // Budi Santoso (p1) - Active & High Performing
  {
    id: 'r101',
    participantId: 'p1',
    date: '2026-08-17',
    contentCount: 3,
    contentUrl: 'https://tiktok.com/@budi/video/101',
    promotedProducts: 'Botol Minum Tumbler Ergonomis, Stand HP Metal',
    viewsCount: 15400,
    followersCount: 1250,
    ordersCount: 42,
    estimatedCommission: 380000,
    obstacles: 'Tidak ada kendala, video VT ke-2 naik di FYP.',
    createdAt: '2026-08-17T20:00:00Z'
  },
  {
    id: 'r102',
    participantId: 'p1',
    date: '2026-08-18',
    contentCount: 4,
    contentUrl: 'https://tiktok.com/@budi/video/102',
    promotedProducts: 'Lampur Tidur Proyektor, Organiser Meja',
    viewsCount: 28900,
    followersCount: 1420,
    ordersCount: 68,
    estimatedCommission: 610000,
    obstacles: 'Sedikit keterlambatan re-stock produk sampel.',
    createdAt: '2026-08-18T20:30:00Z'
  },
  {
    id: 'r103',
    participantId: 'p1',
    date: '2026-08-19',
    contentCount: 3,
    contentUrl: 'https://tiktok.com/@budi/video/103',
    promotedProducts: 'Kipas Angin Portable Mini',
    viewsCount: 34200,
    followersCount: 1580,
    ordersCount: 85,
    estimatedCommission: 765000,
    obstacles: 'Tidak ada kendala.',
    createdAt: '2026-08-19T08:15:00Z'
  },

  // Siti Rahma (p2) - Active Shopee
  {
    id: 'r201',
    participantId: 'p2',
    date: '2026-08-18',
    contentCount: 2,
    contentUrl: 'https://shopee.co.id/universal-link/video/201',
    promotedProducts: 'Gamis Aesthetic Premium',
    viewsCount: 8400,
    followersCount: 890,
    ordersCount: 19,
    estimatedCommission: 240000,
    obstacles: 'Pencahayaan video malam hari kurang fokus.',
    createdAt: '2026-08-18T21:00:00Z'
  },
  {
    id: 'r202',
    participantId: 'p2',
    date: '2026-08-19',
    contentCount: 3,
    contentUrl: 'https://shopee.co.id/universal-link/video/202',
    promotedProducts: 'Hijab Pashmina Silk, Cermin Lipat',
    viewsCount: 14200,
    followersCount: 960,
    ordersCount: 31,
    estimatedCommission: 390000,
    obstacles: 'Sudah atasi lighting pakai ring light baru.',
    createdAt: '2026-08-19T07:45:00Z'
  },

  // Andi Wijaya (p3) - Kuning (Kendala audio & turun views)
  {
    id: 'r301',
    participantId: 'p3',
    date: '2026-08-18',
    contentCount: 1,
    contentUrl: 'https://tiktok.com/@andi/video/301',
    promotedProducts: 'Headset Bluetooth TWS',
    viewsCount: 1200,
    followersCount: 520,
    ordersCount: 2,
    estimatedCommission: 35000,
    obstacles: 'Kena copyright sound musik di TikTok, views kena pembatasan.',
    createdAt: '2026-08-18T19:00:00Z'
  },

  // Dewi Lestari (p4) - Merah (Belum isi laporan 3 hari)
  {
    id: 'r401',
    participantId: 'p4',
    date: '2026-08-16',
    contentCount: 1,
    contentUrl: 'https://tiktok.com/@dewi/video/401',
    promotedProducts: 'Skincare Brightening Serum',
    viewsCount: 650,
    followersCount: 310,
    ordersCount: 0,
    estimatedCommission: 0,
    obstacles: 'Bingung membuat hook 3 detik pertama agar penonton bertahan.',
    createdAt: '2026-08-16T18:00:00Z'
  },

  // Fajar Nugraha (p5) - Kuning (Ada kendala ide konten)
  {
    id: 'r501',
    participantId: 'p5',
    date: '2026-08-18',
    contentCount: 1,
    contentUrl: 'https://shopee.co.id/video/501',
    promotedProducts: 'Holder HP Mobil Automatic',
    viewsCount: 2100,
    followersCount: 440,
    ordersCount: 4,
    estimatedCommission: 48000,
    obstacles: 'Kehabisan ide script konversi produk aksesoris mobil.',
    createdAt: '2026-08-18T22:00:00Z'
  },

  // Rina Kusumawati (p6) - Merah (No update >= 4 hari & order drop)
  {
    id: 'r601',
    participantId: 'p6',
    date: '2026-08-15',
    contentCount: 1,
    contentUrl: 'https://tiktok.com/@rina/video/601',
    promotedProducts: 'Sapu Otomatis 3in1',
    viewsCount: 450,
    followersCount: 610,
    ordersCount: 0,
    estimatedCommission: 0,
    obstacles: 'Sakit flu 3 hari, belum sempat bikin konten baru.',
    createdAt: '2026-08-15T15:00:00Z'
  },

  // Rizal Prasetyo (p7) - Hijau (Baru rajin)
  {
    id: 'r701',
    participantId: 'p7',
    date: '2026-08-19',
    contentCount: 2,
    contentUrl: 'https://tiktok.com/@rizal/video/701',
    promotedProducts: 'T-Shirt Oversize Cotton Combed',
    viewsCount: 9800,
    followersCount: 780,
    ordersCount: 22,
    estimatedCommission: 198000,
    obstacles: 'Tidak ada kendala, respon audiens bagus di VT fashion.',
    createdAt: '2026-08-19T09:00:00Z'
  }
];

export const INITIAL_RESOURCES: ResourceMaterial[] = [
  {
    id: 'res-1',
    title: 'Formula Hook 3 Detik Pertama Yang Terbukti FYP di TikTok',
    platform: 'TikTok',
    category: 'Strategi Hook',
    description: 'Panduan menyusun kalimat pembuka (Visual + Text + Sound) untuk menghentikan scroll audiens dalam 3 detik.',
    linkUrl: 'https://impactaffiliate.id/materi/hook-3-detik-fyp',
    type: 'article',
    readTime: '5 menit'
  },
  {
    id: 'res-2',
    title: 'Cara Maksimalkan Fitur Shopee Video Agar Banjir Komisi',
    platform: 'Shopee',
    category: 'Shopee Video',
    description: 'Trik menyematkan keranjang oranye pada Shopee Video dan memilih produk komisi tinggi (XTRA Commission).',
    linkUrl: 'https://impactaffiliate.id/materi/shopee-video-mastery',
    type: 'video',
    readTime: '12 menit'
  },
  {
    id: 'res-3',
    title: 'Template Skrip Soft Selling Produk Home & Living',
    platform: 'Umum',
    category: 'Script & Content',
    description: 'Struktur skrip Storytelling: Problem -> Pain Point -> Solusi Produk -> CTA Keranjang Kuning/Oranye.',
    linkUrl: 'https://impactaffiliate.id/materi/template-skrip-softsell',
    type: 'template',
    readTime: 'Dokumen Template'
  },
  {
    id: 'res-4',
    title: 'Solusi Saat Views Dropping & Kena Shadowban / Restriksi Sound',
    platform: 'TikTok',
    category: 'Mindset & Tips',
    description: 'Langkah audit akun: Cara ganti commercial audio, cek kesehatan akun, dan konsistensi jam posting ideal.',
    linkUrl: 'https://impactaffiliate.id/materi/mengatasi-views-drop',
    type: 'article',
    readTime: '7 menit'
  }
];

// Helper: Hitung Tanggal Hari Ini (Format YYYY-MM-DD)
export function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

// Hitung Selisih Hari antara 2 Tanggal String YYYY-MM-DD
function getDaysDifference(dateStr1: string, dateStr2: string): number {
  const d1 = new Date(dateStr1);
  const d2 = new Date(dateStr2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

// Algoritma Kalkulasi Status Otomatis (Hijau, Kuning, Merah)
export function calculateParticipantStatus(
  participant: Participant,
  reports: DailyReport[]
): StatusType {
  const participantReports = reports
    .filter((r) => r.participantId === participant.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const today = getTodayString();

  if (participantReports.length === 0) {
    return 'Merah'; // Belum ada laporan sama sekali
  }

  const latestReport = participantReports[0];
  const daysSinceLastReport = getDaysDifference(latestReport.date, today);

  // Jika tidak update >= 2 hari -> MERAH
  if (daysSinceLastReport >= 2) {
    return 'Merah';
  }

  // Cek apakah 3 laporan terakhir ordernya 0 berturut-turut
  if (participantReports.length >= 3) {
    const last3Reports = participantReports.slice(0, 3);
    const totalOrdersIn3Days = last3Reports.reduce((sum, r) => sum + r.ordersCount, 0);
    if (totalOrdersIn3Days === 0) {
      return 'Merah';
    }
  }

  // Jika tidak update 1 hari ATAU laporan terakhir mencantumkan kendala signifikan -> KUNING
  const hasObstacle =
    latestReport.obstacles &&
    latestReport.obstacles.trim() !== '' &&
    !latestReport.obstacles.toLowerCase().includes('tidak ada kendala') &&
    !latestReport.obstacles.toLowerCase().includes('aman');

  if (daysSinceLastReport === 1 || hasObstacle) {
    return 'Kuning';
  }

  // Sisanya (Update hari ini & performa lancar) -> HIJAU
  return 'Hijau';
}

// Storage Service API
export const StorageService = {
  // Inisialisasi Data awal di LocalStorage jika belum ada
  initStorage(): void {
    if (!localStorage.getItem(PARTICIPANTS_KEY)) {
      localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(INITIAL_PARTICIPANTS));
    }
    if (!localStorage.getItem(REPORTS_KEY)) {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
    }
  },

  // Get Semua Participants (dengan status ter-update)
  getParticipants(): Participant[] {
    this.initStorage();
    const rawP = localStorage.getItem(PARTICIPANTS_KEY);
    const rawR = localStorage.getItem(REPORTS_KEY);

    const participants: Participant[] = rawP ? JSON.parse(rawP) : INITIAL_PARTICIPANTS;
    const reports: DailyReport[] = rawR ? JSON.parse(rawR) : INITIAL_REPORTS;

    // Recalculate status & lastReportDate real-time
    return participants.map((p) => {
      const pReports = reports
        .filter((r) => r.participantId === p.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      const computedStatus = calculateParticipantStatus(p, reports);
      const lastReportDate = pReports.length > 0 ? pReports[0].date : p.lastReportDate;

      return {
        ...p,
        status: computedStatus,
        lastReportDate
      };
    });
  },

  // Get Participant By ID
  getParticipantById(id: string): Participant | undefined {
    return this.getParticipants().find((p) => p.id === id);
  },

  // Get Daily Reports By Participant ID
  getReportsByParticipantId(participantId: string): DailyReport[] {
    this.initStorage();
    const rawR = localStorage.getItem(REPORTS_KEY);
    const reports: DailyReport[] = rawR ? JSON.parse(rawR) : INITIAL_REPORTS;

    return reports
      .filter((r) => r.participantId === participantId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  // Get Semua Reports
  getAllReports(): DailyReport[] {
    this.initStorage();
    const rawR = localStorage.getItem(REPORTS_KEY);
    return rawR ? JSON.parse(rawR) : INITIAL_REPORTS;
  },

  // Tambah Laporan Harian Baru (Form Peserta)
  addDailyReport(reportData: Omit<DailyReport, 'id' | 'createdAt'>): DailyReport {
    this.initStorage();
    const reports = this.getAllReports();

    const newReport: DailyReport = {
      ...reportData,
      id: 'rep_' + Date.now(),
      createdAt: new Date().toISOString()
    };

    // Jika sudah ada laporan di tanggal yang sama untuk peserta ini, overwrite / replace
    const existingIndex = reports.findIndex(
      (r) => r.participantId === reportData.participantId && r.date === reportData.date
    );

    if (existingIndex >= 0) {
      reports[existingIndex] = newReport;
    } else {
      reports.unshift(newReport);
    }

    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));

    // Update lastReportDate pada data peserta
    const participants = this.getParticipants();
    const updatedParticipants = participants.map((p) => {
      if (p.id === reportData.participantId) {
        return {
          ...p,
          lastReportDate: reportData.date
        };
      }
      return p;
    });

    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(updatedParticipants));

    return newReport;
  },

  // Format Template WhatsApp Otomatis berdasarkan Status
  generateWhatsAppTemplate(participant: Participant, latestReport?: DailyReport): {
    message: string;
    waUrl: string;
  } {
    const cleanPhone = participant.phone.replace(/[^0-9]/g, '');
    let text = '';

    if (participant.status === 'Hijau') {
      const views = latestReport ? latestReport.viewsCount.toLocaleString('id-ID') : 'tinggi';
      const commission = latestReport
        ? `Rp ${latestReport.estimatedCommission.toLocaleString('id-ID')}`
        : 'bagus';

      text = `Halo kak ${participant.name}! 👋🏻\n\nKeren sekali performa affiliate kamu di ${participant.platform} hari ini! 🔥\nViews konten mencapai ${views} dan estimasi komisi sudah ${commission}.\n\nPertahankan konsistensi pembuatan kontennya ya kak. Ada target baru yang ingin kamu capai minggu ini?`;
    } else if (participant.status === 'Kuning') {
      const obstacleInfo = latestReport && latestReport.obstacles
        ? `\n\nCatatan kendala kamu: "${latestReport.obstacles}"`
        : '';

      text = `Halo kak ${participant.name}! 👋🏻\n\nSaya mentor dari Impact Affiliate ingin menyapa dan menanyakan kabar progres affiliate kamu di ${participant.platform}.${obstacleInfo}\n\nAda kesulitan teknis, ide skrip, atau riset produk yang bisa kita bantu diskusikan bersama kak? Yuk semangat! 💪🏻`;
    } else {
      // Merah
      text = `Halo kak ${participant.name}! 👋🏻\n\nKami memperhatikan kamu belum melakukan update laporan harian affiliate di ${participant.platform} selama beberapa hari terakhir.\n\nApakah ada kendala utama yang sedang dialami kak? Jangan ragu untuk sampaikan ya, kita bisa jadwalkan sesi coaching/diskusi singkat 1-on-1 untuk bantu evaluasi strategi kamu. Ditunggu reaksinya ya kak! 🚀`;
    }

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;

    return { message: text, waUrl };
  },

  // Reset Data ke Seed Awal (Utility untuk demo)
  resetToDefault(): void {
    localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(INITIAL_PARTICIPANTS));
    localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
  }
};
