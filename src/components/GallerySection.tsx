import React, { useState } from 'react';
import { Play, Search } from 'lucide-react';
import { GalleryItem } from '../types';
import { ScrollReveal, TiltCard3D } from './MotionPrimitives';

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
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="gallery"
      className="py-24 md:py-36 bg-[#050505] border-t border-white/10"
      dir="rtl"
    >
      <div className="cinema-container space-y-14">
        {/* Exact 12-Col Section Header + Search */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF37]">
                ארכיון הסרטים
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] text-balance">
                יצירות נבחרות.
              </h2>
              <p className="text-neutral-400 text-base max-w-xl leading-relaxed">
                קמפיינים מסחריים, סרטי פעולה ואופנה שנוצרו בבינה מלאכותית — לחץ על כל סרט לצפייה במסך מלא.
              </p>
            </div>

            <div className="lg:col-span-4 relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חיפוש לפי שם, לקוח או במאי..."
                className="w-full bg-[#0a0a0a] border border-white/15 pr-11 pl-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37] transition-colors text-right"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Crisp Architectural Category Filter Strip */}
        <ScrollReveal delay={0.05}>
          <div className="flex items-center gap-0 border-y border-white/10 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-6 py-4 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#D4AF37] font-bold bg-white/[0.03]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#D4AF37]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 12-Column Asymmetric Cinema Archive Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center border border-white/10 bg-[#0a0a0a] space-y-5">
            <p className="text-neutral-300 text-lg">לא נמצאו סרטים התואמים את הסינון.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-7 py-3 bg-[#D4AF37] text-[#050505] text-sm font-bold hover:bg-[#e5c455] transition-colors cursor-pointer"
            >
              איפוס סינון
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredItems.map((item, idx) => {
              const isHeroFeature =
                idx === 0 && selectedCategory === 'All' && searchQuery.trim() === '';
              return (
                <ScrollReveal
                  key={item.id}
                  delay={idx * 0.05}
                  className={isHeroFeature ? 'md:col-span-2' : ''}
                >
                  <TiltCard3D
                    onClick={() => onSelectItem(item)}
                    maxTilt={isHeroFeature ? 2.5 : 4.5}
                    className="group bg-[#0a0a0a] border border-white/10 hover:border-[#D4AF37]/60 transition-colors duration-300 cursor-pointer flex flex-col h-full"
                  >
                    {/* Widescreen Media Viewport */}
                    <div
                      className={`relative overflow-hidden bg-black ${
                        isHeroFeature ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/9]'
                      }`}
                    >
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                      {/* Subtle golden optical framing corners on hover */}
                      <div className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#D4AF37]/0 group-hover:border-[#D4AF37]/90 transition-colors duration-300" />
                      <div className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#D4AF37]/0 group-hover:border-[#D4AF37]/90 transition-colors duration-300" />

                      {/* Centered Play Affordance */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-[#B22222] text-white flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300 border border-white/25">
                          <Play className="w-6 h-6 fill-white mr-0.5" />
                        </div>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs pointer-events-none">
                        <span className="font-semibold text-[#D4AF37]">
                          {isHeroFeature ? `הקרנת הדגל · ${item.category}` : item.category}
                        </span>
                        <span className="font-mono tabular-nums text-white/90">{item.duration}</span>
                      </div>
                    </div>

                    {/* Crisp Aligned Copy Block (zero pills) */}
                    <div className="p-7 lg:p-8 flex flex-col flex-grow justify-between gap-5 text-right">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                          <span>{item.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>במאי: {item.director}</span>
                        </div>
                        <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-neutral-300 text-sm leading-relaxed line-clamp-2 max-w-3xl">
                          {item.description}
                        </p>
                      </div>

                      {item.awards && item.awards.length > 0 && (
                        <div className="pt-4 border-t border-white/10 text-xs text-[#D4AF37] font-medium">
                          {item.awards.join(' · ')}
                        </div>
                      )}
                    </div>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
