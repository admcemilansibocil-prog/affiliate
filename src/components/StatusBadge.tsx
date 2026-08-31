import React from 'react';
import { StatusType } from '../types';

interface StatusBadgeProps {
  status: StatusType;
  showDetail?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, showDetail = false }) => {
  let badgeStyle = '';
  let dotStyle = '';
  let label = '';
  let detailText = '';

  switch (status) {
    case 'Hijau':
      badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      dotStyle = 'bg-emerald-500 animate-pulse';
      label = 'Hijau (Aktif & Optimal)';
      detailText = 'Laporan terisi 24j terakhir & performa lancar';
      break;
    case 'Kuning':
      badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200';
      dotStyle = 'bg-amber-500';
      label = 'Kuning (Perlu Perhatian)';
      detailText = '1 hari belum update / ada kendala dilaporkan';
      break;
    case 'Merah':
      badgeStyle = 'bg-rose-50 text-rose-700 border-rose-200';
      dotStyle = 'bg-rose-500 animate-ping';
      label = 'Merah (Butuh Intervensi)';
      detailText = '>= 2 hari belum update / 0 order berturut-turut';
      break;
  }

  return (
    <div className="inline-flex flex-col">
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badgeStyle}`}
      >
        <span className={`w-2 h-2 rounded-full ${dotStyle}`} />
        {label}
      </span>
      {showDetail && (
        <span className="text-[11px] text-slate-500 mt-1">{detailText}</span>
      )}
    </div>
  );
};
