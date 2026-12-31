import React, { useState, useMemo } from 'react';
import { Plus, Edit3, Trash2, Star, Search, Check, X } from 'lucide-react';
import { GalleryItem } from '../../types';
import { sanitizeUrl } from '../../utils/url';

interface GalleryManagerProps {
  items: GalleryItem[];
  onAddNew: () => void;
  onEditItem: (item: GalleryItem) => void;
  onDeleteItem: (itemId: string) => void;
  onToggleFeatured: (itemId: string) => void;
}

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Commercial',
  'Narrative',
  'VFX & CGI',
  'Fashion',
  'Music Video',
  'Experimental',
];

export const GalleryManager: React.FC<GalleryManagerProps> = ({
  items,
  onAddNew,
  onEditItem,
  onDeleteItem,
  onToggleFeatured,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GalleryItem['category']>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.director.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, query, category]);

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-2xl font-bold text-white">
            ניהול גלריית היצירות
          </h3>
          <p className="text-xs text-neutral-400">
            עריכה, סימון מומלצים ופרסום מיידי לארכיון הסרטים באתר הציבורי.
          </p>
        </div>
        <button
          type="button"
          onClick={onAddNew}
          className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#e5c455] text-[#050505] font-bold px-5 py-2.5 text-xs transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>הוסף יצירה חדשה</span>
        </button>
      </div>

      {/* Search + Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חיפוש יצירה, לקוח או במאי..."
            className="w-full bg-[#0a0a0a] border border-white/12 pr-10 pl-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none border-b border-white/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                category === cat
                  ? 'border-[#D4AF37] text-white'
                  : 'border-transparent text-neutral-500 hover:text-neutral-200'
              }`}
            >
              {cat === 'All' ? 'הכל' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const safeThumb = sanitizeUrl(item.thumbnailUrl);
          const isConfirming = confirmDeleteId === item.id;
          return (
            <div
              key={item.id}
              className="bg-[#0a0a0a] border border-white/12 hover:border-[#D4AF37]/45 transition-colors flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                {safeThumb && (
                  <img
                    src={safeThumb}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 pointer-events-none" />

                <div className="absolute top-3 left-3">
                  <button
                    type="button"
                    onClick={() => onToggleFeatured(item.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer border ${
                      item.featured
                        ? 'bg-[#D4AF37] text-[#050505] border-[#D4AF37]'
                        : 'bg-black/75 text-neutral-300 border-white/20 hover:border-[#D4AF37]'
                    }`}
                    title="סמן כמומלץ בגלריה"
                  >
                    <Star className={`w-3 h-3 ${item.featured ? 'fill-[#050505]' : ''}`} />
                    <span>{item.featured ? 'מומלץ' : 'רגיל'}</span>
                  </button>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 bg-black/75 text-[#D4AF37] text-[10px] font-mono border border-[#D4AF37]/30 uppercase">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4 flex flex-col flex-grow justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-neutral-500">
                    <span>{item.client}</span>
                    <span className="font-mono tabular-nums">{item.year}</span>
                  </div>
                  <h4 className="font-serif-editorial text-xl font-bold text-white line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-neutral-400 text-xs line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500">בימוי: {item.director}</span>
                  <div className="flex items-center gap-1.5">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteItem(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="h-8 px-2.5 bg-[#B22222] text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>מחק</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          aria-label="בטל מחיקה"
                          className="w-8 h-8 border border-white/15 text-neutral-300 inline-flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onEditItem(item)}
                          aria-label={`ערוך את ${item.title}`}
                          className="w-8 h-8 border border-white/12 hover:border-[#D4AF37] text-neutral-300 hover:text-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label={`מחק את ${item.title}`}
                          className="w-8 h-8 border border-white/12 hover:border-[#B22222] text-neutral-300 hover:text-[#e05252] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border border-white/12 bg-[#0a0a0a] py-16 text-center text-sm text-neutral-400">
          לא נמצאו יצירות התואמות לסינון הנוכחי.
        </div>
      )}
    </div>
  );
};
