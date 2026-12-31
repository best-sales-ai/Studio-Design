import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Play, Search, X, LayoutGrid, Rows3, ArrowUpLeft } from 'lucide-react';
import { GalleryItem } from '../types';
import { ScrollReveal } from './MotionPrimitives';
import { sanitizeUrl } from '../utils/url';

interface GallerySectionProps {
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
}

const CATEGORIES = [
  { id: 'All', label: 'הכל' },
  { id: 'Commercial', label: 'מסחרי' },
  { id: 'Narrative', label: 'קולנועי' },
  { id: 'VFX & CGI', label: 'פוסט וצבע' },
  { id: 'Fashion', label: 'אופנה' },
  { id: 'Music Video', label: 'קליפים' },
  { id: 'Experimental', label: 'ניסיוני' },
] as const;

const FlagshipStageCard: React.FC<{
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
}> = ({ item, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const safeVideo = sanitizeUrl(item.videoUrl);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setVideoReady(false);
      }}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      role="button"
      tabIndex={0}
      className="group cursor-pointer border-b border-[#DED8CE] pb-14 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
        {/* Widescreen Unobstructed Video Plate (8 cols) */}
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141312]">
            {safeThumb ? (
              <img
                src={safeThumb}
                alt={item.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
                  hovered && videoReady ? 'opacity-0' : 'opacity-100'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-[#1C1B19] flex items-center justify-center text-[#8C857D] text-sm">
                {item.title}
              </div>
            )}

            {hovered && safeVideo && (
              <video
                src={safeVideo}
                poster={safeThumb}
                autoPlay
                loop
                muted
                playsInline
                onCanPlay={() => setVideoReady(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 text-[#F7F5F0] text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Play className="w-3 h-3 fill-[#F7F5F0]" />
              <span>הקרנה מלאה</span>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Editorial Credits (4 cols) */}
        <div className="lg:col-span-4 space-y-6 text-right">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-[#7A736A] border-b border-[#DED8CE] pb-3">
              <span className="tracking-[0.16em] uppercase">הקרנת הדגל</span>
              <span className="font-mono tabular-nums" dir="ltr">
                {item.year} · {item.duration}
              </span>
            </div>

            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A1918] group-hover:opacity-65 transition-opacity leading-[1.12] text-balance">
              {item.title}
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655E]">
              <span>{item.client}</span>
              <span aria-hidden="true">·</span>
              <span>בימוי: {item.director}</span>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
            </div>

            <p className="text-sm text-[#4A4641] leading-relaxed pt-1">
              {item.description}
            </p>
          </div>

          {item.awards && item.awards.length > 0 && (
            <p className="text-xs text-[#6B655E] pt-3 border-t border-[#DED8CE]">
              {item.awards.join(' · ')}
            </p>
          )}

          <div className="pt-1">
            <span className="editorial-link-action text-xs font-medium text-[#1A1918]">
              <span>צפה בסרט</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

const EditorialGalleryCard: React.FC<{
  item: GalleryItem;
  index: number;
  spanClass: string;
  aspectClass: string;
  staggerClass: string;
  onSelect: (item: GalleryItem) => void;
  reducedMotion: boolean;
}> = ({ item, index, spanClass, aspectClass, staggerClass, onSelect, reducedMotion }) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const safeVideo = sanitizeUrl(item.videoUrl);
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`${spanClass} ${staggerClass}`}
    >
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setVideoReady(false);
        }}
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item);
          }
        }}
        role="button"
        tabIndex={0}
        className="group cursor-pointer flex flex-col space-y-5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918]"
      >
        <div className={`relative overflow-hidden bg-[#141312] ${aspectClass}`}>
          {safeThumb ? (
            <img
              src={safeThumb}
              alt={item.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
                hovered && videoReady ? 'opacity-0' : 'opacity-100'
              }`}
            />
          ) : (
            <div className="w-full h-full bg-[#1C1B19] flex items-center justify-center text-[#8C857D] text-xs">
              {item.title}
            </div>
          )}

          {hovered && safeVideo && (
            <video
              src={safeVideo}
              poster={safeThumb}
              autoPlay
              loop
              muted
              playsInline
              onCanPlay={() => setVideoReady(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 text-[#F7F5F0] text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-3 h-3 fill-[#F7F5F0]" />
            <span>נגן</span>
          </div>
        </div>

        <div className="space-y-2 border-b border-[#DED8CE] pb-5 text-right">
          <div className="flex items-center justify-between text-xs text-[#7A736A]">
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums" dir="ltr">
                {displayIndex}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.client}</span>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
            </div>
            <span className="font-mono tabular-nums" dir="ltr">
              {item.year} · {item.duration}
            </span>
          </div>

          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1A1918] group-hover:opacity-65 transition-opacity leading-snug">
            {item.title}
          </h3>

          <p className="text-[#4A4641] text-sm leading-relaxed line-clamp-2 max-w-2xl">
            {item.description}
          </p>
        </div>
      </article>
    </motion.div>
  );
};

const FilmstripIndexRow: React.FC<{
  item: GalleryItem;
  index: number;
  onSelect: (item: GalleryItem) => void;
  reducedMotion: boolean;
}> = ({ item, index, onSelect, reducedMotion }) => {
  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(item)}
      className="group w-full text-right py-7 px-2 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center hover:bg-[#EFECE6]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918]"
    >
      <div className="md:col-span-3 aspect-[16/9] overflow-hidden bg-[#141312] relative">
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-[#1C1B19]" />
        )}
      </div>

      <div className="md:col-span-6 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A736A]">
          <span className="font-mono tabular-nums" dir="ltr">
            {displayIndex}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.client}</span>
          <span aria-hidden="true">·</span>
          <span>{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>במאי: {item.director}</span>
        </div>
        <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1A1918] group-hover:opacity-65 transition-opacity">
          {item.title}
        </h3>
        <p className="text-sm text-[#4A4641] line-clamp-2 leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="md:col-span-3 flex md:flex-col md:items-end justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono tabular-nums text-[#6B655E]" dir="ltr">
          <span>{item.year}</span>
          <span aria-hidden="true">·</span>
          <span>{item.duration}</span>
        </div>
        <span className="editorial-link-action text-[#1A1918] font-medium">
          <span>הקרן סרט</span>
          <ArrowUpLeft className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.button>
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({ items, onSelectItem }) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'editorial' | 'index'>('editorial');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.director.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const showFlagshipStage =
    viewMode === 'editorial' &&
    selectedCategory === 'All' &&
    searchQuery.trim() === '' &&
    filteredItems.length > 0;

  const flagshipItem = showFlagshipStage ? filteredItems[0] : null;
  const gridItems = showFlagshipStage ? filteredItems.slice(1) : filteredItems;

  return (
    <section
      id="gallery"
      className="py-20 md:py-32 bg-[#F7F5F0] text-[#1A1918]"
      dir="rtl"
    >
      <div className="cinema-container space-y-12 md:space-y-16">
        {/* Clean Editorial Archive Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED8CE] pb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                <span>ארכיון הסרטים</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums" dir="ltr">
                  {String(filteredItems.length).padStart(2, '0')} FILMS
                </span>
              </div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1A1918] tracking-tight leading-[1.06] text-balance">
                עבודות נבחרות.
              </h1>
              <p className="text-[#4A4641] text-sm sm:text-base max-w-xl leading-relaxed">
                סרטי אופנה, מסחר ובימוי עכשווי — עברו עם הסמן לתצוגה חיה או בחרו יצירה להקרנה מלאה.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="relative flex-grow">
                <Search className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A736A] pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="חיפוש לפי שם, לקוח או במאי"
                  className="w-full editorial-input-line pr-7 pl-7 py-2.5 text-sm placeholder-[#8C857D] text-right"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="נקה חיפוש"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-[#7A736A] hover:text-[#1A1918] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Minimal View Mode Switcher */}
              <div className="inline-flex items-center border border-[#DED8CE] self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  aria-label="תצוגת במה"
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'bg-[#1A1918] text-[#F7F5F0] font-medium'
                      : 'text-[#6B655E] hover:text-[#1A1918]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>במה</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-label="תצוגת אינדקס"
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'index'
                      ? 'bg-[#1A1918] text-[#F7F5F0] font-medium'
                      : 'text-[#6B655E] hover:text-[#1A1918]'
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5" />
                  <span>אינדקס</span>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Quiet Underline Category Filters */}
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-none border-b border-[#DED8CE]">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative pb-3 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1A1918] font-medium'
                    : 'text-[#7A736A] hover:text-[#1A1918]'
                }`}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="galleryActiveFilter"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 inset-x-0 h-[1px] bg-[#1A1918]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center border border-[#DED8CE] bg-[#FBF9F6] space-y-5">
            <p className="text-[#4A4641] text-base">לא נמצאו סרטים התואמים את הסינון.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="editorial-link-action text-xs font-medium text-[#1A1918] cursor-pointer"
            >
              איפוס סינון
            </button>
          </div>
        ) : viewMode === 'index' ? (
          <div className="divide-y divide-[#DED8CE] border-b border-[#DED8CE]">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <FilmstripIndexRow
                  key={item.id}
                  item={item}
                  index={idx}
                  onSelect={onSelectItem}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-16 md:space-y-24">
            {flagshipItem && (
              <FlagshipStageCard
                item={flagshipItem}
                onSelect={onSelectItem}
              />
            )}

            {gridItems.length > 0 && (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16 items-start"
              >
                <AnimatePresence mode="popLayout">
                  {gridItems.map((item, idx) => {
                    const globalIdx = showFlagshipStage ? idx + 1 : idx;
                    const rowPair = Math.floor(idx / 2);
                    const isFirstInPair = idx % 2 === 0;
                    const isOnlyOrLastOdd =
                      idx === gridItems.length - 1 && gridItems.length % 2 === 1;

                    let spanClass = 'md:col-span-6';
                    let aspectClass = 'aspect-[16/10]';
                    let staggerClass = '';

                    if (isOnlyOrLastOdd) {
                      spanClass = 'md:col-span-12';
                      aspectClass = 'aspect-[16/9] md:aspect-[21/9]';
                    } else if (rowPair % 2 === 0) {
                      spanClass = isFirstInPair
                        ? 'md:col-span-6 lg:col-span-7'
                        : 'md:col-span-6 lg:col-span-5';
                      aspectClass = isFirstInPair ? 'aspect-[16/10]' : 'aspect-[4/5]';
                      staggerClass = isFirstInPair ? '' : 'md:mt-16';
                    } else {
                      spanClass = isFirstInPair
                        ? 'md:col-span-6 lg:col-span-5'
                        : 'md:col-span-6 lg:col-span-7';
                      aspectClass = isFirstInPair ? 'aspect-[4/5]' : 'aspect-[16/10]';
                      staggerClass = isFirstInPair ? 'md:mt-16' : '';
                    }

                    return (
                      <EditorialGalleryCard
                        key={item.id}
                        item={item}
                        index={globalIdx}
                        spanClass={spanClass}
                        aspectClass={aspectClass}
                        staggerClass={staggerClass}
                        onSelect={onSelectItem}
                        reducedMotion={prefersReducedMotion}
                      />
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
