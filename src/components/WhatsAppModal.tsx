import React, { useState } from 'react';
import { Participant, DailyReport } from '../types';
import { StorageService } from '../services/storageService';
import { MessageSquare, ExternalLink, X, Copy, Check } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface WhatsAppModalProps {
  participant: Participant | null;
  latestReport?: DailyReport;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  participant,
  latestReport,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!participant) return null;

  const { message, waUrl } = StorageService.generateWhatsAppTemplate(participant, latestReport);

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-xl">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Follow-Up WhatsApp</h3>
            <p className="text-xs text-slate-500">
              Pesan otomatis berdasarkan status <span className="font-semibold text-slate-700">{participant.name}</span> ({participant.platform})
            </p>
            <div className="mt-2">
              <StatusBadge status={participant.status} />
            </div>
          </div>
        </div>

        {/* Message Preview Box */}
        <div className="my-5">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Template Pesan Otomatis (Siap Kirim)
          </label>
          <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-sm text-slate-800 whitespace-pre-line relative font-sans leading-relaxed">
            {message}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Tersalin!' : 'Salin Teks'}
          </button>
          
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02]"
          >
            <span>Kirim via WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
