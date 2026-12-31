import React, { useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Play, Search, X, LayoutGrid, Rows3, ArrowUpLeft, Award } from 'lucide-react';
import { GalleryItem } from '../types';
import { ScrollReveal, TiltCard3D } from './MotionPrimitives';
import { sanitizeUrl } from '../utils/url';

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

interface FlagshipStageProps {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
  reducedMotion: boolean;
}

const FlagshipStageCard: React.FC<FlagshipStageProps> = ({
  item,
  onSelect,
  reducedMotion,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const mediaScale = useTransform(
    smoothProgress,
    [0, 0.48, 1],
    reducedMotion ? [1, 1, 1] : [1.1, 1.02, 1.08]
  );
  const mediaY = useTransform(
    smoothProgress,
    [0, 1],
    reducedMotion ? ['0%', '0%'] : ['-5%', '5%']
  );
  const cardRotateX = useTransform(
    smoothProgress,
    [0, 0.42, 0.85],
    reducedMotion ? [0, 0, 0] : [5, 0, -2.5]
  );
  const cornerOpacity = useTransform(smoothProgress, [0.15, 0.5, 0.85], [0.35, 1, 0.35]);

  const safeThumb = sanitizeUrl(item.thumbnailUrl);

  return (
    <div ref={stageRef} className="perspective-stage">
      <motion.article
        style={{ rotateX: cardRotateX }}
        className="group relative rounded-[30px] lg-surface lg-sheen overflow-hidden cursor-pointer hover:border-[#D4AF37]/55 transition-colors duration-300 will-change-transform"
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item);
          }
        }}
        role="button"
        tabIndex={0}
      >
        {/* Top optical hairline accent */}
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#fafafa]/40 to-[#B22222]" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Widescreen Scroll-Parallax Cinema Frame */}
          <div className="lg:col-span-8 p-2.5 sm:p-3.5">
            <div className="relative aspect-[16/9] w-full h-full min-h-[260px] rounded-[22px] overflow-hidden bg-black">
              {safeThumb ? (
                <motion.img
                  src={safeThumb}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  style={{ scale: mediaScale, y: mediaY }}
                  className="w-full h-full object-cover will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#16141d] via-[#09090d] to-[#1d1112] flex items-center justify-center text-neutral-500 text-sm">
                  {item.title}
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />
              <div className="absolute inset-0 cinema-grain-overlay pointer-events-none" />

              {/* Optical Aperture Brackets */}
              <motion.span
                aria-hidden="true"
                style={{ opacity: cornerOpacity }}
                className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#D4AF37]"
              />
              <motion.span
                aria-hidden="true"
                style={{ opacity: cornerOpacity }}
                className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#D4AF37]"
              />

              {/* Centered Play Affordance */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full lg-btn-crimson flex items-center justify-center opacity-90 group-hover:opacity-100 transform scale-95 group-hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(178,34,34,0.45)]">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white mr-0.5" />
                </div>
              </div>

              {/* Clean bottom optical readout (zero pills) */}
              <div
                className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs pointer-events-none"
                dir="ltr"
              >
                <span className="font-mono uppercase tracking-[0.14em] text-[#D4AF37]">
                  FEATURED REEL · 01
                </span>
                <span className="font-mono tabular-nums text-white/90">{item.duration}</span>
              </div>
            </div>
          </div>

          {/* Editorial Director Sidebar */}
          <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 text-right border-t lg:border-t-0 lg:border-r border-white/10">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400 border-b border-white/10 pb-3.5">
                <span className="font-semibold text-[#D4AF37]">הקרנת הדגל</span>
                <span className="font-mono tabular-nums" dir="ltr">
                  {item.year} · {item.category}
                </span>
              </div>

              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-[1.12] text-balance">
                {item.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                <span>{item.client}</span>
                <span aria-hidden="true">·</span>
                <span>בימוי: {item.director}</span>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="space-y-4 pt-5 border-t border-white/10">
              {item.awards && item.awards.length > 0 && (
                <div className="flex items-start gap-2 text-xs text-[#D4AF37] font-medium leading-relaxed">
                  <Award className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{item.awards.join(' · ')}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                <span>פתח חדר הקרנה במסך מלא</span>
                <span className="w-9 h-9 rounded-full lg-btn-glass flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#050505] group-hover:border-[#D4AF37] transition-all">
                  <ArrowUpLeft className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

interface ParallaxGalleryCardProps {
  item: GalleryItem;
  index: number;
  spanClass: string;
  aspectClass: string;
  onSelect: (item: GalleryItem) => void;
  reducedMotion: boolean;
}

const ParallaxGalleryCard: React.FC<ParallaxGalleryCardProps> = ({
  item,
  index,
  spanClass,
  aspectClass,
  onSelect,
  reducedMotion,
}) => {
  const cardWrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardWrapperRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  // Alternating vertical column drift for editorial museum parallax rhythm
  const columnParallaxRange = index % 2 === 0 ? [18, -18] : [34, -10];
  const cardY = useTransform(
    smooth,
    [0, 1],
    reducedMotion ? [0, 0] : columnParallaxRange
  );
  const innerImgY = useTransform(
    smooth,
    [0, 1],
    reducedMotion ? ['0%', '0%'] : ['-7%', '7%']
  );
  const innerImgScale = useTransform(
    smooth,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [1.11, 1.05, 1.1]
  );

  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={cardWrapperRef}
      layout
      initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={{ y: cardY }}
      className={`${spanClass} will-change-transform`}
    >
      <TiltCard3D
        onClick={() => onSelect(item)}
        maxTilt={4}
        className="group p-2.5 rounded-[28px] lg-surface lg-sheen hover:border-[#D4AF37]/50 transition-colors duration-300 cursor-pointer flex flex-col h-full overflow-hidden"
      >
        <div className={`relative overflow-hidden bg-black rounded-[20px] ${aspectClass}`}>
          {safeThumb ? (
            <motion.img
              src={safeThumb}
              alt={item.title}
              referrerPolicy="no-referrer"
              style={{ y: innerImgY, scale: innerImgScale }}
              className="w-full h-full object-cover will-change-transform"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#14141c] via-[#09090d] to-[#1a1212] flex items-center justify-center text-neutral-500 text-xs">
              {item.title}
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

          {/* Corner optical framing mark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-[#D4AF37]/55 opacity-60 group-hover:opacity-100 transition-opacity"
          />

          {/* Centered Liquid Glass Play Affordance */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full lg-btn-crimson flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_32px_rgba(178,34,34,0.45)]">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white mr-0.5" />
            </div>
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs pointer-events-none">
            <span className="font-mono text-[#D4AF37] tabular-nums" dir="ltr">
              {displayIndex} · {item.category}
            </span>
            <span className="font-mono tabular-nums text-white/90">{item.duration}</span>
          </div>
        </div>

        {/* Crisp Editorial Copy Block (zero pills) */}
        <div className="p-6 lg:p-7 flex flex-col flex-grow justify-between gap-4 text-right">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
              <span>{item.client}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{item.year}</span>
              <span aria-hidden="true">·</span>
              <span>במאי: {item.director}</span>
            </div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
              {item.title}
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed line-clamp-2 max-w-2xl">
              {item.description}
            </p>
          </div>

          {item.awards && item.awards.length > 0 && (
            <div className="pt-3.5 border-t border-white/10 text-xs text-[#D4AF37] font-medium">
              {item.awards.join(' · ')}
            </div>
          )}
        </div>
      </TiltCard3D>
    </motion.div>
  );
};

interface FilmstripRowProps {
  item: GalleryItem;
  index: number;
  onSelect: (item: GalleryItem) => void;
  reducedMotion: boolean;
}

const FilmstripIndexRow: React.FC<FilmstripRowProps> = ({
  item,
  index,
  onSelect,
  reducedMotion,
}) => {
  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(item)}
      className="group relative w-full text-right p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center hover:bg-white/[0.045] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
    >
      {/* Animated golden top sweep line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[1px] w-0 group-hover:w-full bg-gradient-to-l from-[#D4AF37] via-white/50 to-[#B22222] transition-all duration-500 ease-out"
      />

      <div className="md:col-span-3 aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/10 relative">
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#14141c] to-[#1a1212]" />
        )}
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <div className="w-10 h-10 rounded-full lg-btn-crimson flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="w-4 h-4 fill-white mr-0.5" />
          </div>
        </div>
      </div>

      <div className="md:col-span-6 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
          <span className="font-mono text-[#D4AF37] tabular-nums" dir="ltr">
            {displayIndex}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.client}</span>
          <span aria-hidden="true">·</span>
          <span>{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>במאי: {item.director}</span>
        </div>
        <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="md:col-span-3 flex md:flex-col md:items-end justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono tabular-nums text-neutral-300" dir="ltr">
          <span>{item.year}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#D4AF37]">{item.duration}</span>
        </div>
        <span className="inline-flex items-center gap-2 text-neutral-300 group-hover:text-[#D4AF37] font-semibold transition-colors">
          <span>הקרן סרט</span>
          <ArrowUpLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.button>
  );
};

export const GallerySection: React.FC<GallerySectionProps> = ({ items, onSelectItem }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'editorial' | 'index'>('editorial');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.35,
  });

  const ambientLightY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-12%', '14%']
  );
  const ambientLightOpacity = useTransform(smoothScroll, [0, 0.3, 0.8, 1], [0.25, 0.75, 0.65, 0.2]);
  const archiveScrubScale = useTransform(smoothScroll, [0.05, 0.92], [0, 1]);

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
      ref={sectionRef}
      id="gallery"
      className="relative py-24 md:py-36 bg-transparent border-t border-white/10 overflow-hidden"
      dir="rtl"
    >
      {/* Scroll-driven Volumetric Studio Light Wash */}
      <motion.div
        aria-hidden="true"
        style={{ y: ambientLightY, opacity: ambientLightOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(ellipse_62%_48%_at_25%_30%,rgba(212,175,55,0.13),transparent_68%),radial-gradient(ellipse_55%_45%_at_78%_55%,rgba(178,34,34,0.11),transparent_68%)] will-change-transform"
      />

      <div className="relative z-10 cinema-container space-y-12 md:space-y-16">
        {/* 12-Col Section Header + Search */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#D4AF37]">
                <span>ארכיון הסרטים</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="font-mono tabular-nums text-neutral-400" dir="ltr">
                  {String(filteredItems.length).padStart(2, '0')} REELS
                </span>
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] text-balance">
                יצירות נבחרות בתנועה.
              </h2>
              <p className="text-neutral-300/85 text-base max-w-xl leading-relaxed">
                קמפיינים מסחריים, סרטי אקשן ואופנה בבימוי קולנועי ובינה מלאכותית — גלול לחשיפת עומק הפריימים או בחר יצירה להקרנה מלאה.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-grow">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none z-10" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="חיפוש לפי שם, לקוח או במאי..."
                  className="w-full lg-input rounded-full pr-11 pl-10 py-3 text-sm text-white placeholder-neutral-400 text-right"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="נקה חיפוש"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex items-center p-1 rounded-full lg-surface-subtle self-start sm:self-auto shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  aria-label="תצוגת גלריה קולנועית"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'lg-btn-gold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>במה</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-label="תצוגת אינדקס סרטים"
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    viewMode === 'index'
                      ? 'lg-btn-gold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5" />
                  <span>אינדקס</span>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Scroll-Scrubbing Archive Hairline + Sliding Liquid-Glass Category Filter */}
        <div className="space-y-4">
          <div className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
            <motion.div
              style={{ scaleX: archiveScrubScale }}
              className="absolute inset-y-0 right-0 left-0 origin-right bg-gradient-to-l from-[#B22222] via-[#D4AF37] to-[#FAFAFA]"
            />
          </div>

          <div className="inline-flex max-w-full items-center gap-1 p-1.5 rounded-full lg-surface-subtle overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#050505] font-bold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryActiveFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full lg-btn-gold z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center rounded-3xl lg-surface lg-sheen space-y-5">
            <p className="text-neutral-200 text-lg">לא נמצאו סרטים התואמים את הסינון.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="lg-btn-gold rounded-full px-7 py-3 text-sm font-bold cursor-pointer"
            >
              איפוס סינון
            </button>
          </div>
        ) : viewMode === 'index' ? (
          /* Editorial Full-Width Filmstrip Index */
          <div className="rounded-[28px] lg-surface lg-sheen divide-y divide-white/10 overflow-hidden">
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
          /* Sculptural Scroll-Parallax Bento Archive */
          <div className="space-y-10 lg:space-y-14">
            {flagshipItem && (
              <FlagshipStageCard
                item={flagshipItem}
                onSelect={onSelectItem}
                reducedMotion={prefersReducedMotion}
              />
            )}

            {gridItems.length > 0 && (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-9 items-start"
              >
                <AnimatePresence mode="popLayout">
                  {gridItems.map((item, idx) => {
                    const globalIdx = showFlagshipStage ? idx + 1 : idx;
                    // Asymmetric editorial rhythm across pairs: 7+5 then 5+7 on desktop
                    const rowPair = Math.floor(idx / 2);
                    const isFirstInPair = idx % 2 === 0;
                    const isOnlyOrLastOdd =
                      idx === gridItems.length - 1 && gridItems.length % 2 === 1;

                    let spanClass = 'md:col-span-6 lg:col-span-6';
                    let aspectClass = 'aspect-[16/10]';
                    if (isOnlyOrLastOdd) {
                      spanClass = 'md:col-span-12';
                      aspectClass = 'aspect-[16/9] md:aspect-[21/9]';
                    } else if (rowPair % 2 === 0) {
                      spanClass = isFirstInPair
                        ? 'md:col-span-6 lg:col-span-7'
                        : 'md:col-span-6 lg:col-span-5';
                      aspectClass = isFirstInPair ? 'aspect-[16/10]' : 'aspect-[4/3]';
                    } else {
                      spanClass = isFirstInPair
                        ? 'md:col-span-6 lg:col-span-5'
                        : 'md:col-span-6 lg:col-span-7';
                      aspectClass = isFirstInPair ? 'aspect-[4/3]' : 'aspect-[16/10]';
                    }

                    return (
                      <ParallaxGalleryCard
                        key={item.id}
                        item={item}
                        index={globalIdx}
                        spanClass={spanClass}
                        aspectClass={aspectClass}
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
