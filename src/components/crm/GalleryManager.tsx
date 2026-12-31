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
          className="lg-btn-gold inline-flex items-center justify-center gap-2 rounded-full font-bold px-5 py-2.5 text-xs cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>הוסף יצירה חדשה</span>
        </button>
      </div>

      {/* Search + Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 z-10 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חיפוש יצירה, לקוח או במאי..."
            className="w-full lg-input rounded-full pr-10 pl-4 py-2.5 text-sm text-white placeholder-neutral-400"
          />
        </div>
        <div className="inline-flex max-w-full items-center gap-1 p-1 rounded-full lg-surface-subtle overflow-x-auto scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                category === cat
                  ? 'lg-btn-gold'
                  : 'text-neutral-300 hover:text-white hover:bg-white/10'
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
              className="p-2 rounded-[26px] lg-surface lg-sheen hover:border-[#D4AF37]/50 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              <div className="relative aspect-[16/9] rounded-[18px] bg-black overflow-hidden">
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
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      item.featured
                        ? 'lg-btn-gold'
                        : 'lg-surface-strong text-neutral-100 hover:border-[#D4AF37]'
                    }`}
                    title="סמן כמומלץ בגלריה"
                  >
                    <Star className={`w-3 h-3 ${item.featured ? 'fill-[#050505]' : ''}`} />
                    <span>{item.featured ? 'מומלץ' : 'רגיל'}</span>
                  </button>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 rounded-full lg-surface-strong text-[#D4AF37] text-[10px] font-mono border-[#D4AF37]/35 uppercase">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-4 flex flex-col flex-grow justify-between">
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
                          className="h-8 px-3 rounded-full lg-btn-crimson text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>מחק</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          aria-label="בטל מחיקה"
                          className="w-8 h-8 rounded-full lg-btn-glass text-neutral-200 inline-flex items-center justify-center cursor-pointer"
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
                          className="w-8 h-8 rounded-full lg-btn-glass text-neutral-200 hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label={`מחק את ${item.title}`}
                          className="w-8 h-8 rounded-full lg-btn-glass text-neutral-200 hover:text-[#f07070] flex items-center justify-center cursor-pointer"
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
        <div className="rounded-3xl lg-surface py-16 text-center text-sm text-neutral-300">
          לא נמצאו יצירות התואמות לסינון הנוכחי.
        </div>
      )}
    </div>
  );
};
