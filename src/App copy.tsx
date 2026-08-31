import React, { useState, useEffect, useMemo } from 'react';
import { Participant, DailyReport, MentorFilterState } from './types';
import { StorageService } from './services/storageService';
import { Navbar } from './components/Navbar';
import { StatusBadge } from './components/StatusBadge';
import { DailyReportForm } from './components/peserta/DailyReportForm';
import { ProgressCharts } from './components/peserta/ProgressCharts';
import { ReportHistoryTable } from './components/peserta/ReportHistoryTable';
import { LearningResources } from './components/peserta/LearningResources';

import { MentorOverviewCards } from './components/mentor/MentorOverviewCards';
import { PriorityFollowUpList } from './components/mentor/PriorityFollowUpList';
import { ParticipantFilter } from './components/mentor/ParticipantFilter';
import { ParticipantTable } from './components/mentor/ParticipantTable';
import { WhatsAppModal } from './components/WhatsAppModal';

import { LayoutDashboard, BookOpen, MapPin, Calendar, Smartphone } from 'lucide-react';

export function App() {
  const [role, setRole] = useState<'Peserta' | 'Mentor'>('Peserta');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [selectedParticipantId, setSelectedParticipantId] = useState<string>('p1');
  const [allReports, setAllReports] = useState<DailyReport[]>([]);

  // Peserta Tab navigation ('dashboard' | 'materi')
  const [pesertaTab, setPesertaTab] = useState<'dashboard' | 'materi'>('dashboard');

  // Mentor Filter State
  const [filterState, setFilterState] = useState<MentorFilterState>({
    searchQuery: '',
    location: 'Semua',
    status: 'Semua',
    platform: 'Semua'
  });

  // WhatsApp Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [targetParticipant, setTargetParticipant] = useState<Participant | null>(null);
  const [targetReport, setTargetReport] = useState<DailyReport | undefined>(undefined);

  // Load Data from Storage
  const loadData = () => {
    const loadedParticipants = StorageService.getParticipants();
    const loadedReports = StorageService.getAllReports();

    setParticipants(loadedParticipants);
    setAllReports(loadedReports);

    if (loadedParticipants.length > 0 && !selectedParticipantId) {
      setSelectedParticipantId(loadedParticipants[0].id);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Currently Selected Participant for Peserta View
  const currentParticipant = useMemo(() => {
    return participants.find((p) => p.id === selectedParticipantId) || participants[0];
  }, [participants, selectedParticipantId]);

  // Reports for current participant
  const currentParticipantReports = useMemo(() => {
    if (!currentParticipant) return [];
    return allReports
      .filter((r) => r.participantId === currentParticipant.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [allReports, currentParticipant]);

  // Locations list for filter dropdown
  const uniqueLocations = useMemo(() => {
    const locSet = new Set(participants.map((p) => p.location));
    return Array.from(locSet).sort();
  }, [participants]);

  // Handle WhatsApp Action Open
  const handleOpenWhatsApp = (participant: Participant, latestReport?: DailyReport) => {
    setTargetParticipant(participant);
    setTargetReport(latestReport);
    setModalOpen(true);
  };

  // Reset Data for Demo
  const handleResetData = () => {
    if (window.confirm('Reset semua data ke data demo awal?')) {
      StorageService.resetToDefault();
      loadData();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        currentRole={role}
        onRoleChange={setRole}
        participants={participants}
        selectedParticipantId={selectedParticipantId}
        onParticipantChange={setSelectedParticipantId}
        onResetData={handleResetData}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* ================= PESERTA ROLE VIEW ================= */}
        {role === 'Peserta' && currentParticipant && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Header Profile Card Peserta */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center font-extrabold text-2xl text-emerald-400">
                    {currentParticipant.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                        {currentParticipant.name}
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-semibold text-xs border border-emerald-400/20">
                        {currentParticipant.platform}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-300 mt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {currentParticipant.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Bergabung: {currentParticipant.joinedDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        Target: Rp {currentParticipant.targetCommission.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end">
                  <span className="text-xs text-slate-400 font-medium mb-1">Status Aktivitas Saat Ini</span>
                  <StatusBadge status={currentParticipant.status} showDetail />
                </div>
              </div>
            </div>
            
            {/* Sub-Navigation Tabs Peserta */}
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
              <button
                onClick={() => setPesertaTab('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  pesertaTab === 'dashboard'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-slate-600 hover:bg-slate-200/60'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard & Form Harian</span>
              </button>

              <button
                onClick={() => setPesertaTab('materi')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  pesertaTab === 'materi'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-slate-600 hover:bg-slate-200/60'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Materi Bantuan & Panduan</span>
              </button>
            </div>

            {/* Tab 1: Dashboard & Form Harian */}
            {pesertaTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Daily Report Form */}
                <DailyReportForm
                  participantId={currentParticipant.id}
                  onReportSubmitted={loadData}
                />

                {/* Progress Charts */}
                <ProgressCharts reports={currentParticipantReports} />

                {/* History Table */}
                <ReportHistoryTable reports={currentParticipantReports} />
              </div>
            )}

            {/* Tab 2: Materi Bantuan */}
            {pesertaTab === 'materi' && <LearningResources />}
          </div>
        )}

        {/* ================= MENTOR ROLE VIEW ================= */}
        {role === 'Mentor' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Header Banner Mentor */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Dashboard Monitoring Mentor
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Pantau seluruh perkembangan peserta affiliate, filter lokasi/status, dan jalankan follow-up presisi.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-200 font-semibold">Sistem Status Otomatis Aktif</span>
              </div>
            </div>

            {/* Section 1: Ringkasan Eksekutif */}
            <MentorOverviewCards participants={participants} reports={allReports} />

            {/* Section 2: Daftar Prioritas Follow-Up Harian */}
            <PriorityFollowUpList
              participants={participants}
              reports={allReports}
              onOpenWhatsApp={handleOpenWhatsApp}
            />

            {/* Section 3: Filter Control */}
            <ParticipantFilter
              filter={filterState}
              onFilterChange={setFilterState}
              locations={uniqueLocations}
            />

            {/* Section 4: Master Table Semua Peserta */}
            <ParticipantTable
              participants={participants}
              reports={allReports}
              filter={filterState}
              onOpenWhatsApp={handleOpenWhatsApp}
            />

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700">Dashboard Impact Affiliate © 2026</p>
        <p className="mt-1 text-slate-400">Platform Pemantauan & Akselerasi Peserta TikTok & Shopee Affiliate</p>
      </footer>

      {/* WhatsApp Pre-filled Template Modal */}
      {modalOpen && targetParticipant && (
        <WhatsAppModal
          participant={targetParticipant}
          latestReport={targetReport}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
