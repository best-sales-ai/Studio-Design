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
      className="py-24 md:py-36 bg-transparent border-t border-white/10"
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
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חיפוש לפי שם, לקוח או במאי..."
                className="w-full lg-input rounded-full pr-11 pl-5 py-3 text-sm text-white placeholder-neutral-400 text-right"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Liquid Glass Category Filter Bar */}
        <ScrollReveal delay={0.05}>
          <div className="inline-flex max-w-full items-center gap-1 p-1.5 rounded-full lg-surface-subtle overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'lg-btn-gold font-bold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 12-Column Asymmetric Cinema Archive Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center rounded-3xl lg-surface lg-sheen space-y-5">
            <p className="text-neutral-200 text-lg">לא נמצאו סרטים התואמים את הסינון.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="lg-btn-gold rounded-full px-7 py-3 text-sm font-bold cursor-pointer"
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
                    className="group p-2.5 rounded-[28px] lg-surface lg-sheen hover:border-[#D4AF37]/50 transition-colors duration-300 cursor-pointer flex flex-col h-full overflow-hidden"
                  >
                    {/* Widescreen Media Viewport */}
                    <div
                      className={`relative overflow-hidden bg-black rounded-[20px] ${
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

                      {/* Centered Liquid Glass Play Affordance */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 rounded-full lg-btn-crimson flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300">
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
