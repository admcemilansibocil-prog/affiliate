import React from 'react';
import { Participant, DailyReport } from '../../types';
import { Users, CheckCircle2, AlertTriangle, AlertOctagon, DollarSign, ShoppingCart } from 'lucide-react';

interface MentorOverviewCardsProps {
  participants: Participant[];
  reports: DailyReport[];
}

export const MentorOverviewCards: React.FC<MentorOverviewCardsProps> = ({
  participants,
  reports
}) => {
  const totalPeserta = participants.length;

  const hijauCount = participants.filter((p) => p.status === 'Hijau').length;
  const kuningCount = participants.filter((p) => p.status === 'Kuning').length;
  const merahCount = participants.filter((p) => p.status === 'Merah').length;

  const totalCollectiveCommission = reports.reduce((sum, r) => sum + r.estimatedCommission, 0);
  const totalCollectiveOrders = reports.reduce((sum, r) => sum + r.ordersCount, 0);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      
      {/* 1. Total Peserta */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-500 mb-1">
          <span className="text-xs font-semibold">Total Peserta</span>
          <Users className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-slate-900">{totalPeserta}</p>
          <span className="text-[11px] text-slate-400 font-medium">Binaan Aktif</span>
        </div>
      </div>

      {/* 2. Status Hijau */}
      <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-emerald-700 mb-1">
          <span className="text-xs font-semibold">Status Hijau</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-emerald-800">{hijauCount}</p>
          <span className="text-[11px] text-emerald-600 font-medium">Performa Optimal</span>
        </div>
      </div>

      {/* 3. Status Kuning */}
      <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-amber-700 mb-1">
          <span className="text-xs font-semibold">Status Kuning</span>
          <AlertTriangle className="w-4 h-4 text-amber-600" />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-amber-800">{kuningCount}</p>
          <span className="text-[11px] text-amber-600 font-medium">Perlu Perhatian</span>
        </div>
      </div>

      {/* 4. Status Merah */}
      <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-rose-700 mb-1">
          <span className="text-xs font-semibold">Status Merah</span>
          <AlertOctagon className="w-4 h-4 text-rose-600 animate-pulse" />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-rose-800">{merahCount}</p>
          <span className="text-[11px] text-rose-600 font-medium">Butuh Intervensi</span>
        </div>
      </div>

      {/* 5. Total Komisi Kolektif */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-500 mb-1">
          <span className="text-xs font-semibold">Komisi Kolektif</span>
          <DollarSign className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <p className="text-lg font-extrabold text-emerald-700">
            Rp {(totalCollectiveCommission / 1000000).toFixed(1)}M
          </p>
          <span className="text-[11px] text-slate-400 font-medium">Akumulasi Seluruh Peserta</span>
        </div>
      </div>

      {/* 6. Total Order Kolektif */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-500 mb-1">
          <span className="text-xs font-semibold">Order Kolektif</span>
          <ShoppingCart className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <p className="text-2xl font-extrabold text-slate-900">
            {totalCollectiveOrders.toLocaleString('id-ID')}
          </p>
          <span className="text-[11px] text-slate-400 font-medium">Total Terjual</span>
        </div>
      </div>

    </div>
  );
};
