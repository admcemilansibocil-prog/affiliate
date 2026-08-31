import React from 'react';
import { Participant, DailyReport, MentorFilterState } from '../../types';
import { StatusBadge } from '../StatusBadge';
import { MessageSquare, MapPin, Calendar, ExternalLink, HelpCircle } from 'lucide-react';

interface ParticipantTableProps {
  participants: Participant[];
  reports: DailyReport[];
  filter: MentorFilterState;
  onOpenWhatsApp: (participant: Participant, latestReport?: DailyReport) => void;
}

export const ParticipantTable: React.FC<ParticipantTableProps> = ({
  participants,
  reports,
  filter,
  onOpenWhatsApp
}) => {
  // Apply filtering
  const filteredParticipants = participants.filter((p) => {
    // Search query
    if (
      filter.searchQuery &&
      !p.name.toLowerCase().includes(filter.searchQuery.toLowerCase()) &&
      !p.location.toLowerCase().includes(filter.searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Location
    if (filter.location !== 'Semua' && p.location !== filter.location) {
      return false;
    }

    // Status
    if (filter.status !== 'Semua' && p.status !== filter.status) {
      return false;
    }

    // Platform
    if (filter.platform !== 'Semua' && p.platform !== filter.platform) {
      return false;
    }

    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">Daftar Semua Peserta Binaan</h3>
          <p className="text-xs text-slate-500">
            Total {filteredParticipants.length} dari {participants.length} peserta ditampilkan
          </p>
        </div>
      </div>

      {filteredParticipants.length === 0 ? (
        <div className="p-8 text-center text-slate-500 text-sm">
          Tidak ada peserta yang cocok dengan kriteria filter.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-4 py-3.5">Nama Peserta</th>
                <th className="px-4 py-3.5">Platform</th>
                <th className="px-4 py-3.5">Lokasi</th>
                <th className="px-4 py-3.5">Status Aktif</th>
                <th className="px-4 py-3.5">Laporan Terakhir</th>
                <th className="px-4 py-3.5">Total Komisi</th>
                <th className="px-4 py-3.5">Kendala Terbaru</th>
                <th className="px-4 py-3.5 text-right">Aksi Follow-Up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredParticipants.map((p) => {
                const pReports = reports
                  .filter((r) => r.participantId === p.id)
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

                const latestReport = pReports.length > 0 ? pReports[0] : undefined;
                const totalCommission = pReports.reduce((sum, r) => sum + r.estimatedCommission, 0);

                return (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    
                    {/* Nama Peserta */}
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-slate-900 text-sm">{p.name}</div>
                      <div className="text-[11px] text-slate-400 font-normal">WA: {p.phone}</div>
                    </td>

                    {/* Platform */}
                    <td className="px-4 py-3.5">
                      <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {p.platform}
                      </span>
                    </td>

                    {/* Lokasi */}
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {p.location}
                      </span>
                    </td>

                    {/* Status Badges */}
                    <td className="px-4 py-3.5">
                      <StatusBadge status={p.status} />
                    </td>

                    {/* Laporan Terakhir */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{p.lastReportDate || '-'}</span>
                      </div>
                    </td>

                    {/* Total Komisi */}
                    <td className="px-4 py-3.5 font-bold text-emerald-600">
                      Rp {totalCommission.toLocaleString('id-ID')}
                    </td>

                    {/* Kendala Terbaru */}
                    <td className="px-4 py-3.5 max-w-xs">
                      {latestReport?.obstacles ? (
                        <div className="text-[11px] text-slate-700 flex items-start gap-1">
                          <HelpCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{latestReport.obstacles}</span>
                        </div>
                      ) : (
                        <span className="text-slate-300 text-[11px] italic">Tidak ada kendala</span>
                      )}
                    </td>

                    {/* Aksi WhatsApp */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={() => onOpenWhatsApp(p, latestReport)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all hover:scale-105"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Follow-Up WA</span>
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
