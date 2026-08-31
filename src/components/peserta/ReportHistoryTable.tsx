import React from 'react';
import { DailyReport } from '../../types';
import { ExternalLink, Calendar, AlertTriangle } from 'lucide-react';

interface ReportHistoryTableProps {
  reports: DailyReport[];
}

export const ReportHistoryTable: React.FC<ReportHistoryTableProps> = ({ reports }) => {
  if (reports.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 text-center border border-slate-200/80">
        <p className="text-sm text-slate-500">Belum ada riwayat laporan harian disubmit.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Histori Laporan Harian</h3>
          <p className="text-xs text-slate-500">Daftar semua entri aktivitas yang telah Anda laporkan</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">
          {reports.length} Laporan
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Konten & Produk</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Komisi (Rp)</th>
              <th className="px-4 py-3">Kendala</th>
              <th className="px-4 py-3 text-right">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reports.map((report) => {
              const hasObstacle =
                report.obstacles &&
                report.obstacles.trim() !== '' &&
                !report.obstacles.toLowerCase().includes('tidak ada kendala');

              return (
                <tr key={report.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap font-medium text-slate-900">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{report.date}</span>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-800">{report.promotedProducts}</div>
                    <div className="text-[11px] text-slate-400">{report.contentCount} Konten Uploaded</div>
                  </td>

                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {report.viewsCount.toLocaleString('id-ID')}
                  </td>

                  <td className="px-4 py-3 font-semibold text-indigo-600">
                    {report.ordersCount.toLocaleString('id-ID')} pcs
                  </td>

                  <td className="px-4 py-3 font-bold text-emerald-600">
                    Rp {report.estimatedCommission.toLocaleString('id-ID')}
                  </td>

                  <td className="px-4 py-3 max-w-xs">
                    {hasObstacle ? (
                      <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[11px]">
                        <AlertTriangle className="w-3 h-3 shrink-0 text-amber-500" />
                        <span className="truncate">{report.obstacles}</span>
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[11px] italic">Lancar</span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {report.contentUrl ? (
                      <a
                        href={report.contentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold text-[11px]"
                      >
                        <span>Lihat</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
