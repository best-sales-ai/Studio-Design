import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { MoveHorizontal, ArrowLeft } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';
import realCarShoot from '../assets/images/real_car_shoot_1798718543251.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';

interface ActionAct {
  num: string;
  label: string;
  title: string;
  caption: string;
  meta: string;
  imageUrl: string;
  scrollFraction: number;
}

const ACTION_ACTS: ActionAct[] = [
  {
    num: '01',
    label: 'מערכה ראשונה · צילום שטח לילי',
    title: 'לילה על השדרה בפריז',
    caption:
      'רכב קופה שחור מט נוסע על מרצפות רטובות מגשם — צילום מעקב אותנטי ב-35 מ״מ משולב עם תאורת רחוב חמה והשתקפויות שני אמיתיות.',
    meta: 'PARIS LOCATION · 35MM FILM · 24 FPS',
    imageUrl: realCarShoot,
    scrollFraction: 0.12,
  },
  {
    num: '02',
    label: 'מערכה שנייה · אופנה באור טבעי',
    title: 'מעיל השני בבטון חשוף',
    caption:
      'אור שמש של שעת בין ערביים פוגש עמודי בטון ארכיטקטוניים ותנועת קשמיר אדומה — אסתטיקה נקייה של קולנוע אירופאי אמיתי.',
    meta: 'KODAK PORTRA · GOLDEN HOUR · 8K',
    imageUrl: realFashionStudio,
    scrollFraction: 0.5,
  },
  {
    num: '03',
    label: 'מערכה שלישית · חדר הצבע',
    title: 'החתימה הקולנועית הסופית',
    caption:
      'בחדר העריכה החשוך כל פריים מקבל עומק צבע, גרעין פילם עדין וקצב מדויק — המפגש בין במאי אנושי ליכולות הפקה מודרניות.',
    meta: 'COLOR SUITE · HDR MASTER · SOUND DESIGN',
    imageUrl: realColoristSuite,
    scrollFraction: 0.88,
  },
];

interface ActionScrollStoryProps {
  onOpenBooking: () => void;
}

export const ActionScrollStory: React.FC<ActionScrollStoryProps> = ({ onOpenBooking }) => {
  const pinnedContainerRef = useRef<HTMLDivElement | null>(null);
  const comparatorRef = useRef<HTMLDivElement | null>(null);
  const [activeActIdx, setActiveActIdx] = useState(0);

  // Interactive Pre-Vis -> 8K Final Split Comparator state (physical % from left edge)
  const [compIdx, setCompIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = comparatorRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPct));
    setSplitPercent(clamped);
  };

  const handleComparatorPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow right-click context menu normally
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(e.clientX);
  };

  const handleComparatorPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handleComparatorPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleComparatorKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPercent(96);
    }
  };

  const { scrollYProgress } = useScroll({
    target: pinnedContainerRef,
    offset: ['start 72px', 'end end'],
  });

  // Track active act index for crisp indicator highlight & clickable timeline
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) setActiveActIdx(0);
    else if (latest < 0.68) setActiveActIdx(1);
    else setActiveActIdx(2);
  });

  // Act 1 compositor choreography
  const act1Opacity = useTransform(scrollYProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const act1Scale = useTransform(scrollYProgress, [0, 0.42], [1.02, 1.12]);
  const act1TextY = useTransform(scrollYProgress, [0, 0.34], [0, -36]);

  // Act 2 compositor choreography
  const act2Opacity = useTransform(scrollYProgress, [0.28, 0.42, 0.62, 0.76], [0, 1, 1, 0]);
  const act2Scale = useTransform(scrollYProgress, [0.28, 0.76], [1.08, 1.0]);
  const act2TextY = useTransform(scrollYProgress, [0.28, 0.5, 0.76], [36, 0, -36]);

  // Act 3 compositor choreography
  const act3Opacity = useTransform(scrollYProgress, [0.62, 0.76, 1], [0, 1, 1]);
  const act3Scale = useTransform(scrollYProgress, [0.62, 1], [1.08, 1.0]);
  const act3TextY = useTransform(scrollYProgress, [0.62, 0.85], [36, 0]);

  const scrubScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const jumpToAct = (fraction: number) => {
    const el = pinnedContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top - 72;
    const scrollable = Math.max(el.offsetHeight - (window.innerHeight - 72), 1);
    window.scrollTo({
      top: Math.max(0, docTop + scrollable * fraction),
      behavior: 'smooth',
    });
  };

  const selectedComp = ACTION_ACTS[compIdx];

  return (
    <section id="acts" className="relative bg-[#050505]" dir="rtl">
      {/* PART 1: Scroll-Pinned 3-Act Movie Trailer Sequence (A1.Gallery inspired) */}
      <div ref={pinnedContainerRef} className="relative h-[260vh]">
        <div className="sticky top-[72px] h-[calc(100dvh-72px)] min-h-[540px] w-full overflow-hidden bg-black flex flex-col">
          {/* Layered Act Backgrounds */}
          {[
            { act: ACTION_ACTS[0], opacity: act1Opacity, scale: act1Scale },
            { act: ACTION_ACTS[1], opacity: act2Opacity, scale: act2Scale },
            { act: ACTION_ACTS[2], opacity: act3Opacity, scale: act3Scale },
          ].map(({ act, opacity, scale }) => (
            <motion.div
              key={act.num}
              style={{ opacity, scale }}
              className="absolute inset-0 will-change-transform"
              aria-hidden="true"
            >
              <img
                src={act.imageUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {/* Measured cinematic contrast scrims */}
              <div className="absolute inset-0 bg-gradient-to-l from-[#050505]/92 via-[#050505]/45 to-[#050505]/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-transparent to-[#050505]/65" />
            </motion.div>
          ))}

          {/* Subtle CinemaScope hairlines + film grain */}
          <div className="pointer-events-none absolute inset-0 cinema-grain-overlay z-10" aria-hidden="true" />
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-white/10 z-20" aria-hidden="true" />

          {/* Corner optical framing brackets (subtle architectural signature) */}
          <div className="pointer-events-none absolute top-6 right-6 lg:right-14 w-5 h-5 border-t border-r border-[#D4AF37]/50 z-20" aria-hidden="true" />
          <div className="pointer-events-none absolute top-6 left-6 lg:left-14 w-5 h-5 border-t border-l border-[#D4AF37]/50 z-20" aria-hidden="true" />

          {/* Top Stage Info Row */}
          <div className="relative z-20 cinema-container pt-8 flex items-center justify-between text-xs text-neutral-300">
            <span className="font-semibold tracking-[0.12em] text-[#D4AF37]">
              רצף סצנות אינטראקטיבי
            </span>
            <span className="font-mono tabular-nums text-white" dir="ltr">
              ACT {ACTION_ACTS[activeActIdx].num} / 03
            </span>
          </div>

          {/* Center Act Typography (Scroll-linked crossfade & vertical settle) */}
          <div className="relative z-20 cinema-container flex-grow flex items-center">
            <div className="relative w-full max-w-2xl min-h-[240px]">
              {[
                { act: ACTION_ACTS[0], opacity: act1Opacity, y: act1TextY },
                { act: ACTION_ACTS[1], opacity: act2Opacity, y: act2TextY },
                { act: ACTION_ACTS[2], opacity: act3Opacity, y: act3TextY },
              ].map(({ act, opacity, y }) => (
                <motion.div
                  key={act.num}
                  style={{ opacity, y }}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-5 will-change-transform"
                >
                  <p className="text-xs sm:text-sm font-semibold text-[#D4AF37] tracking-wide">
                    {act.label}
                  </p>
                  <h2 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.04] tracking-tight text-balance">
                    {act.title}
                  </h2>
                  <p className="text-sm sm:text-base lg:text-lg text-neutral-200 leading-relaxed max-w-xl">
                    {act.caption}
                  </p>
                  <p className="font-mono text-xs text-neutral-400 tracking-wide pt-1" dir="ltr">
                    {act.meta}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Timeline Scrub Bar + Clickable 3-Act Index */}
          <div className="relative z-20 border-t border-white/15 bg-[#050505]/75">
            {/* Continuous scroll-driven progress line */}
            <div className="relative h-[2px] w-full bg-white/10">
              <motion.div
                style={{ scaleX: scrubScaleX }}
                className="absolute inset-y-0 right-0 left-0 origin-right bg-gradient-to-l from-[#B22222] via-[#D4AF37] to-[#FAFAFA]"
              />
            </div>

            <div className="cinema-container grid grid-cols-3 divide-x divide-x-reverse divide-white/10">
              {ACTION_ACTS.map((act, idx) => {
                const isActive = idx === activeActIdx;
                return (
                  <button
                    key={act.num}
                    onClick={() => jumpToAct(act.scrollFraction)}
                    className={`py-4 px-3 sm:px-6 text-right transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] ${
                      isActive ? 'text-white bg-white/[0.04]' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-[11px] tabular-nums text-[#D4AF37] mb-0.5">
                      {act.num}
                    </span>
                    <span className="block text-xs sm:text-sm font-semibold truncate">
                      {act.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: Interactive Pre-Vis → Final 8K AI Master Split Lab */}
      <div className="border-t border-white/10 py-24 md:py-36 bg-[#050505]">
        <div className="cinema-container space-y-14">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#D4AF37]">
                  שקיפות יצירה · מטרום-הדמיה למאסטר
                </p>
                <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] tracking-tight text-balance">
                  גרור וראה את רגע ההיווצרות.
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                {ACTION_ACTS.map((item, idx) => (
                  <button
                    key={item.num}
                    onClick={() => setCompIdx(idx)}
                    className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                      compIdx === idx
                        ? 'bg-[#D4AF37] text-[#050505] border-[#D4AF37]'
                        : 'bg-transparent text-neutral-300 border-white/15 hover:border-[#D4AF37]/60 hover:text-white'
                    }`}
                  >
                    <span className="font-mono ml-1.5 opacity-80">{item.num}</span>
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10 bg-[#0a0a0a]">
              {/* Left/Main 8-col Widescreen Split Frame (physical LTR coordinates lock divider & clip-path 1:1) */}
              <div
                ref={comparatorRef}
                dir="ltr"
                role="slider"
                tabIndex={0}
                aria-label="השוואת שלב טרום-הדמיה מול פריים קולנועי סופי"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(splitPercent)}
                onPointerDown={handleComparatorPointerDown}
                onPointerMove={handleComparatorPointerMove}
                onPointerUp={handleComparatorPointerUp}
                onPointerCancel={handleComparatorPointerUp}
                onKeyDown={handleComparatorKeyDown}
                className="lg:col-span-8 relative aspect-[16/9] w-full overflow-hidden bg-black select-none touch-pan-y cursor-ew-resize focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
              >
                <img
                  key={`after-${selectedComp.num}`}
                  src={selectedComp.imageUrl}
                  alt={selectedComp.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />

                {/* Pre-vis clipped monochrome wireframe frame (LEFT side: 0% -> splitPercent%) */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  aria-hidden="true"
                >
                  <img
                    key={`before-${selectedComp.num}`}
                    src={selectedComp.imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-70"
                    draggable={false}
                  />
                  <div className="absolute inset-0 previs-grid opacity-50" />
                  <div className="absolute inset-0 bg-[#050505]/25" />
                </div>

                {/* Vertical Razor Divider Handle (locked to left: splitPercent% — matches clip-path exactly) */}
                <div
                  className="absolute inset-y-0 z-20 pointer-events-none"
                  style={{ left: `${splitPercent}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="w-[2px] h-full bg-gradient-to-b from-[#D4AF37] via-white to-[#B22222]" />
                  <div
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#050505]/95 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center transition-transform duration-150 ${
                      isDragging ? 'scale-110 shadow-[0_0_24px_rgba(212,175,55,0.45)]' : 'scale-100'
                    }`}
                  >
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <span
                  dir="rtl"
                  className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 text-[11px] font-semibold text-white bg-[#050505]/85 border border-white/15 px-3 py-1.5 pointer-events-none"
                >
                  שלב טרום-הדמיה
                </span>
                <span
                  dir="rtl"
                  className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 text-[11px] font-semibold text-[#D4AF37] bg-[#050505]/85 border border-[#D4AF37]/30 px-3 py-1.5 pointer-events-none"
                >
                  מאסטר AI · 8K
                </span>
              </div>

              {/* Right 4-col Razor Editorial Spec Column */}
              <div className="lg:col-span-4 p-8 lg:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-r border-white/10">
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs text-neutral-400 border-b border-white/10 pb-4">
                    <span className="text-[#D4AF37] font-semibold">{selectedComp.label}</span>
                    <span className="font-mono tabular-nums">{selectedComp.num}</span>
                  </div>
                  <h3 className="font-serif-editorial text-3xl font-bold text-white leading-tight">
                    {selectedComp.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {selectedComp.caption}
                  </p>
                  <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                    <span className="block text-neutral-500">מפרט אופטי ומאסטרינג</span>
                    <span className="block font-mono text-neutral-200" dir="ltr">
                      {selectedComp.meta}
                    </span>
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="w-full flex items-center justify-between px-6 py-4 bg-[#B22222] hover:bg-[#c82828] text-white font-bold text-sm transition-colors duration-150 cursor-pointer"
                >
                  <span>הפק סצנה כזו למותג שלך</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
