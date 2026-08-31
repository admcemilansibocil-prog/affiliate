import React from 'react';
import { Participant, DailyReport } from '../../types';
import { StatusBadge } from '../StatusBadge';
import { AlertCircle, MessageSquare, MapPin, Calendar, HelpCircle } from 'lucide-react';

interface PriorityFollowUpListProps {
  participants: Participant[];
  reports: DailyReport[];
  onOpenWhatsApp: (participant: Participant, latestReport?: DailyReport) => void;
}

export const PriorityFollowUpList: React.FC<PriorityFollowUpListProps> = ({
  participants,
  reports,
  onOpenWhatsApp
}) => {
  // Filter participants in Red and Yellow status
  const priorityList = participants
    .filter((p) => p.status === 'Merah' || p.status === 'Kuning')
    .sort((a, b) => {
      // Merah first, then Kuning
      if (a.status === 'Merah' && b.status !== 'Merah') return -1;
      if (a.status !== 'Merah' && b.status === 'Merah') return 1;
      return 0;
    });

  if (priorityList.length === 0) {
    return (
      <div className="bg-emerald-50/60 rounded-2xl p-6 border border-emerald-200/80 text-center">
        <p className="text-sm font-bold text-emerald-800">
          🎉 Luar biasa! Tidak ada peserta berstatus Merah atau Kuning saat ini.
        </p>
        <p className="text-xs text-emerald-600 mt-1">Semua peserta aktif dan berkinerja lancar!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Daftar Prioritas Follow-Up Harian</h3>
            <p className="text-xs text-slate-500">
              Peserta yang membutuhkan intervensi cepat atau tindak lanjut kendala
            </p>
          </div>
        </div>
        <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold rounded-full">
          {priorityList.length} Perlu Follow-Up
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {priorityList.map((participant) => {
          const pReports = reports
            .filter((r) => r.participantId === participant.id)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

          const latestReport = pReports.length > 0 ? pReports[0] : undefined;

          return (
            <div
              key={participant.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                participant.status === 'Merah'
                  ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300'
                  : 'bg-amber-50/40 border-amber-200 hover:border-amber-300'
              }`}
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{participant.name}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {participant.location}
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-slate-700">{participant.platform}</span>
                    </div>
                  </div>
                  <StatusBadge status={participant.status} />
                </div>

                {/* Last active & obstacle detail */}
                <div className="my-3 p-2.5 bg-white/90 rounded-lg border border-slate-200/60 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      Laporan Terakhir:
                    </span>
                    <span className="font-semibold text-slate-800">
                      {participant.lastReportDate || 'Belum pernah'}
                    </span>
                  </div>

                  {latestReport?.obstacles && (
                    <div className="pt-1.5 border-t border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1 mb-0.5">
                        <HelpCircle className="w-3 h-3 text-amber-500" />
                        Kendala Dilaporkan:
                      </span>
                      <p className="text-xs text-slate-700 italic line-clamp-2">
                        "{latestReport.obstacles}"
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenWhatsApp(participant, latestReport)}
                className={`w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all shadow-sm ${
                  participant.status === 'Merah'
                    ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20'
                    : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Follow-Up WhatsApp</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
