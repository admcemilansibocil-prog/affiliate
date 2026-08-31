import React, { useState } from 'react';
import { getTodayString } from '../../services/storageService';
import { DatabaseService } from '../../services/supabaseService';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Link as LinkIcon,
  ShoppingBag,
  Eye,
  Users,
  ShoppingCart,
  DollarSign,
  HelpCircle
} from 'lucide-react';

interface DailyReportFormProps {
  participantId: string;
  onReportSubmitted: () => void;
}

export const DailyReportForm: React.FC<DailyReportFormProps> = ({
  participantId,
  onReportSubmitted
}) => {
  const todayStr = getTodayString();

  const [date, setDate] = useState(todayStr);
  const [contentCount, setContentCount] = useState<number>(2);
  const [contentUrl, setContentUrl] = useState('');
  const [promotedProducts, setPromotedProducts] = useState('');
  const [viewsCount, setViewsCount] = useState<number | ''>('');
  const [followersCount, setFollowersCount] = useState<number | ''>('');
  const [ordersCount, setOrdersCount] = useState<number | ''>('');
  const [estimatedCommission, setEstimatedCommission] = useState<number | ''>('');
  const [obstacles, setObstacles] = useState('');

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSaving) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    if (!promotedProducts.trim()) {
      setErrorMessage(
        'Mohon isi nama/niche produk yang dipromosikan.'
      );
      return;
    }

    if (!date) {
      setErrorMessage(
        'Mohon pilih tanggal laporan.'
      );
      return;
    }

    setIsSaving(true);

    try {
      await DatabaseService.saveDailyReport(
        participantId,
        date,
        {
          totalVideos: Number(contentCount) || 0,
          totalViews: Number(viewsCount) || 0,
          totalOrders: Number(ordersCount) || 0,
          totalCommission:
            Number(estimatedCommission) || 0,
          obstacles: obstacles.trim()
        }
      );

      setSuccessMessage(
        'Laporan harian berhasil disimpan ke database! Data dashboard akan diperbarui.'
      );

      // Reset field yang memang diisi setiap hari.
      setContentUrl('');
      setPromotedProducts('');
      setViewsCount('');
      setOrdersCount('');
      setEstimatedCommission('');
      setObstacles('');

      // Beritahu parent agar dashboard membaca data terbaru.
      onReportSubmitted();

      setTimeout(() => {
        setSuccessMessage(null);
      }, 4000);
    } catch (error: any) {
      console.error(
        '[DailyReportForm] Gagal menyimpan laporan:',
        error
      );

      setErrorMessage(
        error?.message ||
          'Laporan gagal disimpan ke database. Silakan coba lagi.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200/80">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
          📝
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Form Update Harian
          </h2>

          <p className="text-xs text-slate-500">
            Isi capaian konten dan komisi affiliate kamu untuk hari ini
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="mb-4 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-4 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-sm flex items-center gap-2 animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Row 1: Tanggal & Jumlah Konten */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Tanggal Laporan
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Jumlah Konten Diupload
            </label>

            <input
              type="number"
              min="0"
              value={contentCount}
              onChange={(e) =>
                setContentCount(Number(e.target.value))
              }
              placeholder="Contoh: 3"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>
        </div>

        {/* Row 2: Link Konten & Produk Promosi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
              <LinkIcon className="w-3.5 h-3.5 text-slate-400" />
              <span>Link Konten Utama</span>
            </label>

            <input
              type="url"
              value={contentUrl}
              onChange={(e) =>
                setContentUrl(e.target.value)
              }
              placeholder="https://tiktok.com/@username/video/..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
              <ShoppingBag className="w-3.5 h-3.5 text-slate-400" />
              <span>Produk yang Dipromosikan</span>
            </label>

            <input
              type="text"
              value={promotedProducts}
              onChange={(e) =>
                setPromotedProducts(e.target.value)
              }
              placeholder="Contoh: Gamis Rayon Premium, Tumbler Ergonomis"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>
        </div>

        {/* Row 3: Views, Follower, Order, Komisi */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <Eye className="w-3 h-3 text-slate-400" />
              <span>Total Views</span>
            </label>

            <input
              type="number"
              min="0"
              value={viewsCount}
              onChange={(e) =>
                setViewsCount(
                  e.target.value === ''
                    ? ''
                    : Number(e.target.value)
                )
              }
              placeholder="15000"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <Users className="w-3 h-3 text-slate-400" />
              <span>Total Follower</span>
            </label>

            <input
              type="number"
              min="0"
              value={followersCount}
              onChange={(e) =>
                setFollowersCount(
                  e.target.value === ''
                    ? ''
                    : Number(e.target.value)
                )
              }
              placeholder="1250"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <ShoppingCart className="w-3 h-3 text-slate-400" />
              <span>Jumlah Order</span>
            </label>

            <input
              type="number"
              min="0"
              value={ordersCount}
              onChange={(e) =>
                setOrdersCount(
                  e.target.value === ''
                    ? ''
                    : Number(e.target.value)
                )
              }
              placeholder="35"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-slate-400" />
              <span>Estimasi Komisi (Rp)</span>
            </label>

            <input
              type="number"
              min="0"
              value={estimatedCommission}
              onChange={(e) =>
                setEstimatedCommission(
                  e.target.value === ''
                    ? ''
                    : Number(e.target.value)
                )
              }
              placeholder="450000"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>
        </div>

        {/* Row 4: Kendala */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>Kendala / Catatan Perhatian (Opsional)</span>
          </label>

          <textarea
            rows={2}
            value={obstacles}
            onChange={(e) =>
              setObstacles(e.target.value)
            }
            placeholder="Tulis kendala jika ada (misal: views drop, kena klaim hak cipta audio, bingung hook video, dll.)"
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold text-sm rounded-xl shadow-lg transition-all ${
              isSaving
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 shadow-emerald-600/25 hover:scale-[1.01]'
            }`}
          >
            {isSaving ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Simpan Laporan Harian</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};