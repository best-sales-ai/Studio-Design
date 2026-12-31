import React, { useState } from 'react';
import { Play, Award, Search, Sparkles, Filter } from 'lucide-react';
import { GalleryItem } from '../types';

interface GallerySectionProps {
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
}

const CATEGORIES = [
  { id: 'All', label: 'הכל' },
  { id: 'Commercial', label: 'מסחרי' },
  { id: 'Narrative', label: 'קולנועי' },
  { id: 'VFX & CGI', label: 'VFX ואפקטים' },
  { id: 'Fashion', label: 'אופנה' },
  { id: 'Music Video', label: 'קליפים' },
  { id: 'Experimental', label: 'ניסיוני' },
] as const;

export const GallerySection: React.FC<GallerySectionProps> = ({ items, onSelectItem }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" dir="rtl">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>יצירות מופת נבחרות</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
            גלריית הסטודיו
          </h2>
          <p className="text-slate-400 text-base max-w-xl">
            חקור את תיק העבודות עטור הפרסים שלנו המשלב קמפיינים מסחריים, סרטי עלילה ומיצגי אמנות דיגיטלית.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="חיפוש סרטים, לקוחות, במאים..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pr-11 pl-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors text-right"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
        <Filter className="w-4 h-4 text-amber-400 shrink-0 ml-1 hidden sm:block" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-slate-950 font-semibold shadow-lg shadow-amber-500/20'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-20 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
          <p className="text-slate-400 text-lg">לא נמצאו יצירות קולנועיות התואמות את החיפוש.</p>
          <button
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="px-5 py-2 bg-amber-500/10 text-amber-400 text-sm font-medium rounded-xl border border-amber-500/25 hover:bg-amber-500/20 transition-colors"
          >
            איפוס סינון
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group relative bg-[#111827] rounded-3xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 cursor-pointer flex flex-col"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform">
                    <Play className="w-6 h-6 fill-slate-950 mr-0.5" />
                  </div>
                </div>

                {/* Category & Duration badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-amber-300 text-xs font-semibold rounded-full border border-amber-500/20">
                    {item.category}
                  </span>
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-slate-200 text-xs font-medium rounded-full">
                    {item.duration}
                  </span>
                </div>

                {/* Awards badge if any */}
                {item.awards && item.awards.length > 0 && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 text-amber-300 text-xs font-medium bg-amber-500/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-amber-500/20">
                    <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{item.awards[0]}</span>
                  </div>
                )}
              </div>

              {/* Content Description */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>לקוח: <strong className="text-slate-200">{item.client}</strong></span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-white/5 text-slate-300 text-[11px] rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
