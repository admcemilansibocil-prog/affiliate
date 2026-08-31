import React, { useState } from 'react';
import { ResourceMaterial } from '../../types';
import { INITIAL_RESOURCES } from '../../services/storageService';
import { BookOpen, Video, FileText, ExternalLink, Sparkles, Filter } from 'lucide-react';

export const LearningResources: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = ['Semua', 'Strategi Hook', 'Shopee Video', 'Script & Content', 'Mindset & Tips'];

  const filteredResources = INITIAL_RESOURCES.filter((res) => {
    if (selectedCategory === 'Semua') return true;
    return res.category === selectedCategory;
  });

  const getTypeIcon = (type: ResourceMaterial['type']) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4 text-purple-600" />;
      case 'template':
        return <FileText className="w-4 h-4 text-emerald-600" />;
      default:
        return <BookOpen className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Materi Bantuan & Panduan Affiliate</h2>
            <p className="text-xs text-slate-500">
              Kumpulan strategi, skrip, dan panduan untuk melejitkan views & komisi kamu
            </p>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Materi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="p-4 rounded-xl border border-slate-200/90 hover:border-emerald-500/40 hover:shadow-md transition-all flex flex-col justify-between bg-slate-50/50"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-semibold text-slate-700">
                  {getTypeIcon(res.type)}
                  <span>{res.category}</span>
                </span>
                <span className="text-[11px] font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                  {res.platform}
                </span>
              </div>

              <h4 className="font-bold text-slate-900 text-sm mb-1 leading-snug hover:text-emerald-700 transition-colors">
                {res.title}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                {res.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 mt-2">
              <span className="text-[11px] text-slate-400 font-medium">{res.readTime}</span>
              <a
                href={res.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
              >
                <span>Pelajari Materi</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
