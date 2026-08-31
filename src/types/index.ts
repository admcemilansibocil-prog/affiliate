export type StatusType = 'Hijau' | 'Kuning' | 'Merah';

export type PlatformType = 'TikTok' | 'Shopee' | 'TikTok & Shopee';

export interface Participant {
  id: string;
  name: string;
  phone: string; // Misal "628123456789"
  location: string; // Kota/Kabupaten
  platform: PlatformType;
  joinedDate: string; // YYYY-MM-DD
  targetCommission: number;
  avatarUrl?: string;
  status: StatusType; // Hijau, Kuning, Merah (Kalkulasi Otomatis)
  lastReportDate?: string;
}

export interface DailyReport {
  id: string;
  participantId: string;
  date: string; // YYYY-MM-DD
  contentCount: number;
  contentUrl: string;
  promotedProducts: string;
  viewsCount: number;
  followersCount: number;
  ordersCount: number;
  estimatedCommission: number;
  obstacles: string; // Kendala
  createdAt: string;
}

export interface ResourceMaterial {
  id: string;
  title: string;
  platform: PlatformType | 'Umum';
  category: 'Strategi Hook' | 'Shopee Video' | 'Script & Content' | 'Mindset & Tips';
  description: string;
  linkUrl: string;
  type: 'video' | 'article' | 'template';
  readTime?: string;
}

export interface MentorFilterState {
  searchQuery: string;
  location: string;
  status: StatusType | 'Semua';
  platform: PlatformType | 'Semua';
}
