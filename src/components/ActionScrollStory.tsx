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
    label: 'מערכה ראשונה · לילה בפריז',
    title: 'שדרות באור גשם',
    caption:
      'תנועת מצלמה עוקבת על אבני מרצפת רטובות — צילום שטח ב-35 מ״מ בשילוב השתקפויות טבעיות ואור רחוב מאופק.',
    meta: 'PARIS LOCATION · 35MM FILM · 24 FPS',
    imageUrl: realCarShoot,
    scrollFraction: 0.12,
  },
  {
    num: '02',
    label: 'מערכה שנייה · קוטור ואור',
    title: 'סילואט בבטון חשוף',
    caption:
      'שעת בין ערביים אירופאית בין עמודי בטון ארכיטקטוניים ותנועת בד נקייה — קצב שקט של בית אופנה עכשווי.',
    meta: 'NATURAL LIGHT · STUDIO ARCHITECTURE',
    imageUrl: realFashionStudio,
    scrollFraction: 0.5,
  },
  {
    num: '03',
    label: 'מערכה שלישית · חדר הצבע',
    title: 'החתימה הסופית',
    caption:
      'בחדר העריכה כל פריים מתגבש לשפה צבעונית רגועה, גרעין פילם עדין וניגודיות מאוזנת המשרתת את הסיפור.',
    meta: 'COLOR SUITE · FILM FINISH · SOUND DESIGN',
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
    offset: ['start 80px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) setActiveActIdx(0);
    else if (latest < 0.68) setActiveActIdx(1);
    else setActiveActIdx(2);
  });

  const act1Opacity = useTransform(scrollYProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const act1Scale = useTransform(scrollYProgress, [0, 0.42], [1.0, 1.03]);

  const act2Opacity = useTransform(scrollYProgress, [0.28, 0.42, 0.62, 0.76], [0, 1, 1, 0]);
  const act2Scale = useTransform(scrollYProgress, [0.28, 0.76], [1.03, 1.0]);

  const act3Opacity = useTransform(scrollYProgress, [0.62, 0.76, 1], [0, 1, 1]);
  const act3Scale = useTransform(scrollYProgress, [0.62, 1], [1.03, 1.0]);

  const scrubScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const jumpToAct = (fraction: number) => {
    const el = pinnedContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top - 80;
    const scrollable = Math.max(el.offsetHeight - (window.innerHeight - 80), 1);
    window.scrollTo({
      top: Math.max(0, docTop + scrollable * fraction),
      behavior: 'smooth',
    });
  };

  const selectedComp = ACTION_ACTS[compIdx];

  return (
    <section id="acts" className="bg-[#F5F2EC] text-[#111110]" dir="rtl">
      {/* PART 1: Subtle Scroll-Pinned Editorial Sequence */}
      <div ref={pinnedContainerRef} className="relative h-[195vh]">
        <div className="sticky top-20 h-[calc(100dvh-80px)] min-h-[540px] w-full overflow-hidden bg-[#121110] flex flex-col">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/88 via-[#121110]/55 to-[#121110]/42" />
            </motion.div>
          ))}

          {/* Top Stage Info Row */}
          <div className="relative z-20 cinema-container pt-8 flex items-center justify-between text-xs font-medium text-[#FCFBF8]/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
            <span className="tracking-[0.2em] uppercase">רצף סצנות</span>
            <span className="font-mono tabular-nums" dir="ltr">
              {ACTION_ACTS[activeActIdx].num} / 03
            </span>
          </div>

          {/* Center Act Typography */}
          <div className="relative z-20 cinema-container flex-grow flex items-center">
            <div className="relative w-full max-w-2xl min-h-[220px]">
              {[
                { act: ACTION_ACTS[0], opacity: act1Opacity },
                { act: ACTION_ACTS[1], opacity: act2Opacity },
                { act: ACTION_ACTS[2], opacity: act3Opacity },
              ].map(({ act, opacity }) => (
                <motion.div
                  key={act.num}
                  style={{ opacity }}
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-4"
                >
                  <p className="text-xs font-semibold text-[#FCFBF8] tracking-[0.16em] drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                    {act.label}
                  </p>
                  <h2 className="font-serif-editorial type-display-hero font-normal text-[#FCFBF8] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.7)]">
                    {act.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#FCFBF8]/95 leading-relaxed max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    {act.caption}
                  </p>
                  <p className="font-mono text-xs text-[#FCFBF8]/90 tracking-wider pt-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]" dir="ltr">
                    {act.meta}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Minimal Warm Ivory Timeline Scrub Bar */}
          <div className="relative z-20 bg-[#F5F2EC] border-t border-[#D9D2C6] editorial-depth-bar">
            <div className="relative h-[2px] w-full bg-[#D9D2C6]">
              <motion.div
                style={{ scaleX: scrubScaleX }}
                className="absolute inset-y-0 right-0 left-0 origin-right bg-[#5E4534]"
              />
            </div>

            <div className="cinema-container grid grid-cols-3 divide-x divide-x-reverse divide-[#D9D2C6]">
              {ACTION_ACTS.map((act, idx) => {
                const isActive = idx === activeActIdx;
                return (
                  <button
                    key={act.num}
                    type="button"
                    onClick={() => jumpToAct(act.scrollFraction)}
                    className={`py-4 px-3 sm:px-6 text-right transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5E4534] ${
                      isActive ? 'bg-[#ECE7DE] text-[#111110]' : 'text-[#5A544C] hover:text-[#111110]'
                    }`}
                  >
                    <span className={`block font-mono text-[11px] tabular-nums mb-0.5 ${isActive ? 'text-[#5E4534] font-medium' : ''}`}>
                      {act.num}
                    </span>
                    <span className="block text-xs sm:text-sm font-medium truncate">
                      {act.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PART 2: Interactive Study Sketch -> Final Frame Comparator */}
      <div className="border-t border-[#D9D2C6] py-16 md:py-24 bg-[#F5F2EC]">
        <div className="cinema-container space-y-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#D9D2C6] pb-8">
              <div className="lg:col-span-7 space-y-3">
                <p className="type-kicker">ממתווה בימוי למאסטר</p>
                <h2 className="font-serif-editorial type-display-section font-normal text-[#111110] text-balance">
                  תהליך בניית הפריים.
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-5">
                {ACTION_ACTS.map((item, idx) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setCompIdx(idx)}
                    className={`pb-1.5 text-xs border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      compIdx === idx
                        ? 'border-[#5E4534] text-[#5E4534] font-medium'
                        : 'border-transparent text-[#5A544C] hover:text-[#111110]'
                    }`}
                  >
                    <span className="font-mono ml-1.5">{item.num}</span>
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="editorial-depth-card grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div
                ref={comparatorRef}
                dir="ltr"
                role="slider"
                tabIndex={0}
                aria-label="השוואת מתווה בימוי מול פריים קולנועי סופי"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(splitPercent)}
                onPointerDown={handleComparatorPointerDown}
                onPointerMove={handleComparatorPointerMove}
                onPointerUp={handleComparatorPointerUp}
                onPointerCancel={handleComparatorPointerUp}
                onKeyDown={handleComparatorKeyDown}
                className="lg:col-span-8 relative aspect-[16/9] w-full overflow-hidden bg-[#121110] select-none touch-pan-y cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E4534]"
              >
                <img
                  key={`after-${selectedComp.num}`}
                  src={selectedComp.imageUrl}
                  alt={selectedComp.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />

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
                    className="w-full h-full object-cover grayscale contrast-125 brightness-75"
                    draggable={false}
                  />
                  <div className="absolute inset-0 previs-grid opacity-40" />
                </div>

                {/* Minimal Vertical Split Line */}
                <div
                  className="absolute inset-y-0 z-20 pointer-events-none"
                  style={{ left: `${splitPercent}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="w-[1.5px] h-full bg-[#FCFBF8]" />
                  <div
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#FCFBF8] text-[#111110] border border-[#D9D2C6] editorial-depth-media flex items-center justify-center transition-transform duration-150 ${
                      isDragging ? 'scale-105' : 'scale-100'
                    }`}
                  >
                    <MoveHorizontal className="w-3.5 h-3.5" />
                  </div>
                </div>

                <span
                  dir="rtl"
                  className="absolute top-4 left-4 z-10 text-[11px] text-[#FCFBF8] bg-[#121110]/70 backdrop-blur-sm px-3 py-1 pointer-events-none"
                >
                  מתווה בימוי
                </span>
                <span
                  dir="rtl"
                  className="absolute top-4 right-4 z-10 text-[11px] text-[#FCFBF8] bg-[#121110]/70 backdrop-blur-sm px-3 py-1 pointer-events-none"
                >
                  מאסטר סופי
                </span>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-r border-[#D9D2C6]">
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs text-[#5A544C] border-b border-[#D9D2C6] pb-4">
                    <span className="font-medium text-[#34312D]">{selectedComp.label}</span>
                    <span className="font-mono font-medium text-[#5E4534] tabular-nums">{selectedComp.num}</span>
                  </div>
                  <h3 className="font-serif-editorial text-3xl font-normal text-[#111110] leading-tight">
                    {selectedComp.title}
                  </h3>
                  <p className="text-sm text-[#34312D] leading-relaxed">
                    {selectedComp.caption}
                  </p>
                  <div className="pt-4 border-t border-[#D9D2C6] space-y-1.5 text-xs">
                    <span className="block text-[#5A544C]">מפרט אופטי</span>
                    <span className="block font-mono text-[#111110]" dir="ltr">
                      {selectedComp.meta}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="group editorial-link-action self-start text-xs font-medium text-[#111110] cursor-pointer"
                >
                  <span>הפקת פרויקט דומה</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
