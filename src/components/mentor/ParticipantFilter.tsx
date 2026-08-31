import React from 'react';
import { MentorFilterState, StatusType, PlatformType } from '../../types';
import { Search, Filter, RefreshCw } from 'lucide-react';

interface ParticipantFilterProps {
  filter: MentorFilterState;
  onFilterChange: (newFilter: MentorFilterState) => void;
  locations: string[];
}

export const ParticipantFilter: React.FC<ParticipantFilterProps> = ({
  filter,
  onFilterChange,
  locations
}) => {
  const handleReset = () => {
    onFilterChange({
      searchQuery: '',
      location: 'Semua',
      status: 'Semua',
      platform: 'Semua'
    });
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
      
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={filter.searchQuery}
          onChange={(e) => onFilterChange({ ...filter, searchQuery: e.target.value })}
          placeholder="Cari nama peserta..."
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-3">
        
        {/* Filter Lokasi */}
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            value={filter.location}
            onChange={(e) => onFilterChange({ ...filter, location: e.target.value })}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-emerald-500"
          >
            <option value="Semua">Semua Lokasi</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Filter Status */}
        <select
          value={filter.status}
          onChange={(e) =>
            onFilterChange({ ...filter, status: e.target.value as StatusType | 'Semua' })
          }
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-emerald-500"
        >
          <option value="Semua">Semua Status</option>
          <option value="Hijau">🟢 Hijau (Aktif)</option>
          <option value="Kuning">🟡 Kuning (Perhatian)</option>
          <option value="Merah">🔴 Merah (Inaktif)</option>
        </select>

        {/* Filter Platform */}
        <select
          value={filter.platform}
          onChange={(e) =>
            onFilterChange({ ...filter, platform: e.target.value as PlatformType | 'Semua' })
          }
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:ring-2 focus:ring-emerald-500"
        >
          <option value="Semua">Semua Platform</option>
          <option value="TikTok">TikTok</option>
          <option value="Shopee">Shopee</option>
          <option value="TikTok & Shopee">TikTok & Shopee</option>
        </select>

        {/* Reset Filter Button */}
        {(filter.searchQuery ||
          filter.location !== 'Semua' ||
          filter.status !== 'Semua' ||
          filter.platform !== 'Semua') && (
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}

      </div>
    </div>
  );
};
