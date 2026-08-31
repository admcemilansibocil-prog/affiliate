import React from 'react';
import { Participant } from '../types';
import { TrendingUp, User, ShieldCheck, RefreshCw } from 'lucide-react';

interface NavbarProps {
  currentRole: 'Peserta' | 'Mentor';
  onRoleChange: (role: 'Peserta' | 'Mentor') => void;
  participants: Participant[];
  selectedParticipantId: string;
  onParticipantChange: (id: string) => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  participants,
  selectedParticipantId,
  onParticipantChange,
  onResetData
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-sm backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-tight">
                Impact Affiliate
              </h1>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Dashboard Monitoring TikTok & Shopee
              </p>
            </div>
          </div>

          {/* Center/Right Controls */}
          <div className="flex items-center gap-3">
            
            {/* Peserta Selector (Only in Peserta Role Mode) */}
            {currentRole === 'Peserta' && (
              <div className="hidden md:flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs">
                <span className="text-slate-500 font-medium pl-2">Lihat sebagai:</span>
                <select
                  value={selectedParticipantId}
                  onChange={(e) => onParticipantChange(e.target.value)}
                  className="bg-white border-0 rounded-lg text-slate-800 font-semibold px-2 py-1 focus:ring-2 focus:ring-emerald-500 shadow-sm text-xs"
                >
                  {participants.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.platform} - {p.location})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Role Switcher Toggle */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
              <button
                onClick={() => onRoleChange('Peserta')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currentRole === 'Peserta'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Peserta</span>
              </button>

              <button
                onClick={() => onRoleChange('Mentor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currentRole === 'Mentor'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Mentor</span>
              </button>
            </div>

            {/* Demo Reset Button */}
            <button
              onClick={onResetData}
              title="Reset Demo Data"
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

          </div>

        </div>

        {/* Mobile Dropdown Participant Selector */}
        {currentRole === 'Peserta' && (
          <div className="md:hidden pb-3 border-t border-slate-100 pt-2 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Akun Peserta:</span>
            <select
              value={selectedParticipantId}
              onChange={(e) => onParticipantChange(e.target.value)}
              className="bg-slate-100 border border-slate-200 rounded-lg text-slate-800 font-semibold px-2 py-1 text-xs"
            >
              {participants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.platform})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </header>
  );
};
