import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Play, ArrowLeft, ArrowDown } from 'lucide-react';
import { StudioProfile } from '../types';
import { formatInlineStudioName } from './StudioWordmark';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';
import realCarShoot from '../assets/images/real_car_shoot_1798718543251.jpg';

interface HeroProps {
  studioProfile: StudioProfile;
  onExploreGallery: () => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  studioProfile,
  onExploreGallery,
  onOpenBooking,
}) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start 72px', 'end end'],
  });

  // Fluid-head damped spring for buttery ARRI-dolly scroll motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // --- Desktop First Real-Life Image: Follows scroll LEFT -> CENTER -> RIGHT ---
  const primaryX = useTransform(smoothProgress, [0, 0.42, 0.78, 1], ['-25%', '0%', '22%', '24%']);
  const primaryY = useTransform(smoothProgress, [0, 0.42, 0.78, 1], ['2%', '-2%', '5%', '4%']);
  const primaryScale = useTransform(smoothProgress, [0, 0.42, 0.78, 1], [0.76, 1.0, 0.68, 0.66]);
  const primaryRotateY = useTransform(smoothProgress, [0, 0.42, 0.78, 1], [9, 0, -8, -8]);
  const primaryRotateZ = useTransform(smoothProgress, [0, 0.42, 0.78, 1], [-1.4, 0, 1.4, 1.4]);
  const primaryBorderColor = useTransform(
    smoothProgress,
    [0, 0.35, 0.55, 1],
    ['rgba(212,175,55,0.35)', 'rgba(212,175,55,0.75)', 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0.28)']
  );
  const frameTickOpacity = useTransform(smoothProgress, [0.22, 0.42, 0.65], [0.2, 1, 0.25]);

  // --- Ambient warm golden cinema light-leak drift tied to scroll ---
  const leakX = useTransform(smoothProgress, [0, 1], ['-15%', '25%']);
  const leakOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.45, 0.8, 0.35]);

  // --- Desktop Second Real-Life Image: Enters from LEFT to meet the gliding Hero Image ---
  const secondOpacity = useTransform(smoothProgress, [0.5, 0.74, 1], [0, 1, 1]);
  const secondX = useTransform(smoothProgress, [0.5, 0.8, 1], ['-52%', '-22%', '-20%']);
  const secondY = useTransform(smoothProgress, [0.5, 0.8, 1], ['16%', '-3%', '-4%']);
  const secondScale = useTransform(smoothProgress, [0.5, 0.85, 1], [0.82, 0.94, 0.94]);
  const secondRotateZ = useTransform(smoothProgress, [0.5, 0.85, 1], [-2, -0.6, -0.6]);

  // --- Opening Hero Copy (visible 0 -> 0.30, fades as interactive scroll stage takes over) ---
  const heroCopyOpacity = useTransform(smoothProgress, [0, 0.2, 0.36], [1, 1, 0]);
  const heroCopyY = useTransform(smoothProgress, [0, 0.36], [0, -40]);
  const heroCopyPointer = useTransform(smoothProgress, (v) => (v > 0.34 ? 'none' : 'auto'));

  // --- Mobile/Tablet Stage B (Frame 01 rises to center, never leaves a black screen!) ---
  const mobileStage1Opacity = useTransform(smoothProgress, [0.24, 0.36, 0.64, 0.76], [0, 1, 1, 0]);
  const mobileStage1Y = useTransform(smoothProgress, [0.24, 0.4, 0.76], [36, 0, -24]);
  const mobileStage1Scale = useTransform(smoothProgress, [0.24, 0.46, 0.76], [0.92, 1, 0.96]);

  // --- Mobile/Tablet Stage C (Frame 02 pairs with Frame 01 and closes the runway) ---
  const mobileStage2Opacity = useTransform(smoothProgress, [0.6, 0.74, 1], [0, 1, 1]);
  const mobileStage2Y = useTransform(smoothProgress, [0.6, 0.78, 1], [36, 0, 0]);
  const mobileStage2Scale = useTransform(smoothProgress, [0.6, 0.82, 1], [0.93, 1, 1]);

  // --- Center Takeover Caption (Desktop) ---
  const centerCaptionOpacity = useTransform(smoothProgress, [0.28, 0.42, 0.56, 0.68], [0, 1, 1, 0]);
  const centerCaptionY = useTransform(smoothProgress, [0.28, 0.42, 0.68], [24, 0, -24]);

  // --- Split Finale Caption (Desktop) ---
  const splitCaptionOpacity = useTransform(smoothProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const splitCaptionY = useTransform(smoothProgress, [0.68, 0.84], [24, 0]);

  const scrubScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  // --- Mobile opening thumbnail subtle parallax ---
  const mobileThumbY = useTransform(smoothProgress, [0, 0.36], ['0%', '-10%']);
  const mobileThumbScale = useTransform(smoothProgress, [0, 0.36], [1, 1.05]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    setPointer({ x, y });
  };

  const handleMouseLeave = () => setPointer({ x: 0, y: 0 });

  return (
    <section
      ref={runwayRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[205vh] lg:h-[230vh] bg-transparent"
      dir="rtl"
    >
      {/* Sticky Live Motion Viewport (tracks dynamic mobile viewport height) */}
      <div className="sticky top-[72px] h-[calc(100dvh-72px)] min-h-[540px] w-full overflow-hidden bg-transparent flex flex-col justify-between perspective-stage">
        {/* Scroll-drifting ambient golden/crimson studio light leak */}
        <motion.div
          aria-hidden="true"
          style={{ x: leakX, opacity: leakOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_42%,rgba(212,175,55,0.16),transparent_52%),radial-gradient(ellipse_at_78%_72%,rgba(178,34,34,0.14),transparent_48%)] will-change-transform"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 cinema-grain-overlay" />

        {/* === DESKTOP LIVE SCROLL-FOLLOWING PRIMARY IMAGE (outer owns scroll, inner owns pointer) === */}
        <div className="hidden lg:flex pointer-events-none absolute inset-0 items-center justify-center z-10">
          <motion.div
            style={{
              x: primaryX,
              y: primaryY,
              scale: primaryScale,
              rotateY: primaryRotateY,
              rotateZ: primaryRotateZ,
            }}
            className="relative w-[56vw] max-w-[820px] will-change-transform"
          >
            <motion.div
              animate={{ x: pointer.x * -0.9, y: pointer.y * -0.7 }}
              transition={{ type: 'spring', stiffness: 120, damping: 24 }}
              style={{ borderColor: primaryBorderColor }}
              className="relative aspect-[16/9] w-full p-2 rounded-[26px] lg-surface lg-sheen overflow-hidden"
            >
              <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-black">
              <img
                src={realCinemaHero}
                alt="צוות צילום ומצלמת ARRI על סט אמיתי בסטודיו Maison M"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />

              {/* Optical corner ticks brighten when image takes center stage */}
              <motion.div
                style={{ opacity: frameTickOpacity }}
                className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#D4AF37]"
                aria-hidden="true"
              />
              <motion.div
                style={{ opacity: frameTickOpacity }}
                className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#D4AF37]"
                aria-hidden="true"
              />

              <div className="absolute bottom-4 right-5 left-5 flex items-center justify-between text-[11px] text-neutral-200 font-mono" dir="ltr">
                <span>STAGE A · ARRI ALEXA · 40MM</span>
                <span className="text-[#D4AF37]">LIVE FRAME 01</span>
              </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* === DESKTOP SECOND REAL-LIFE IMAGE (Enters Left to Join First Image) === */}
        <div className="hidden lg:flex pointer-events-none absolute inset-0 items-center justify-center z-20">
          <motion.div
            style={{
              opacity: secondOpacity,
              x: secondX,
              y: secondY,
              scale: secondScale,
              rotateZ: secondRotateZ,
            }}
            className="relative w-[48vw] max-w-[680px] will-change-transform"
          >
            <motion.div
              animate={{ x: pointer.x * 0.65, y: pointer.y * 0.45 }}
              transition={{ type: 'spring', stiffness: 110, damping: 24 }}
              className="relative aspect-[16/9] w-full p-2 rounded-[26px] lg-surface lg-sheen overflow-hidden"
            >
              <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-black">
                <img
                  src={realCarShoot}
                  alt="צילום רכב לילי ברחובות פריז הגשומים"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-5 left-5 flex items-center justify-between text-[11px] text-neutral-200 font-mono" dir="ltr">
                  <span>PARIS NIGHT SHOOT · 35MM</span>
                  <span className="text-[#e86b6b]">LIVE FRAME 02</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* === MOBILE/TABLET LIVE SCROLL STAGE B: Frame 01 Center Takeover === */}
        <motion.div
          style={{
            opacity: mobileStage1Opacity,
            y: mobileStage1Y,
            scale: mobileStage1Scale,
          }}
          className="lg:hidden pointer-events-none absolute inset-x-0 top-0 bottom-[76px] z-20 flex flex-col items-center justify-center px-6 gap-6 will-change-transform"
        >
          <div className="relative w-full max-w-xl aspect-[16/9] p-1.5 rounded-3xl lg-surface lg-sheen overflow-hidden">
            <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-black">
              <img
                src={realCinemaHero}
                alt="צוות צילום ומצלמת ARRI על סט אמיתי"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
              <div className="absolute bottom-3 right-4 left-4 flex items-center justify-between text-[10px] text-neutral-200 font-mono" dir="ltr">
                <span>STAGE A · ARRI ALEXA</span>
                <span className="text-[#D4AF37]">FRAME 01</span>
              </div>
            </div>
          </div>

          <div className="text-center max-w-md space-y-1.5 px-6 py-4 rounded-2xl lg-surface-subtle">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.08em]">
              תנועת מצלמה חיה · פילם 35 מ״מ
            </p>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
              כל פריים מתחיל בעין אנושית של במאי אמיתי.
            </h2>
          </div>
        </motion.div>

        {/* === MOBILE/TABLET LIVE SCROLL STAGE C: Frame 02 Paris Night Takeover === */}
        <motion.div
          style={{
            opacity: mobileStage2Opacity,
            y: mobileStage2Y,
            scale: mobileStage2Scale,
          }}
          className="lg:hidden pointer-events-none absolute inset-x-0 top-0 bottom-[76px] z-20 flex flex-col items-center justify-center px-6 gap-5 will-change-transform"
        >
          <div className="relative w-full max-w-xl aspect-[16/9] p-1.5 rounded-3xl lg-surface lg-sheen overflow-hidden">
            <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-black">
              <img
                src={realCarShoot}
                alt="צילום רכב לילי ברחובות פריז הגשומים"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
              <div className="absolute bottom-3 right-4 left-4 flex items-center justify-between text-[10px] text-neutral-200 font-mono" dir="ltr">
                <span>PARIS NIGHT SHOOT · 35MM</span>
                <span className="text-[#e86b6b]">FRAME 02</span>
              </div>
            </div>
          </div>

          <div className="text-center max-w-md space-y-1.5 px-6 py-4 rounded-2xl lg-surface-subtle">
            <p className="text-xs font-medium text-[#e86b6b] tracking-[0.08em]">
              צילום שטח · הרחבה בבינה מלאכותית
            </p>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
              מצלמות על האספלט של פריז. דמיון ללא גבולות בעריכה.
            </h2>
          </div>
        </motion.div>

        {/* === PHASE A: Opening Hero Typography === */}
        <motion.div
          style={{
            opacity: heroCopyOpacity,
            y: heroCopyY,
            pointerEvents: heroCopyPointer,
          }}
          className="relative z-30 cinema-container flex-grow flex items-center py-6 lg:py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 lg:space-y-8 text-right">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-[0.08em] text-[#D4AF37]"
              >
                {formatInlineStudioName(studioProfile.studioName)} · בית הפקה קולנועי ווידאו בבינה מלאכותית
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif-editorial text-4xl sm:text-6xl xl:text-[4.6rem] font-bold tracking-tight text-white leading-[1.08] text-balance"
              >
                {studioProfile.slogan}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-lg text-sm sm:text-base lg:text-lg text-neutral-300 font-normal leading-relaxed"
              >
                {studioProfile.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
              >
                <button
                  onClick={onExploreGallery}
                  className="lg-btn-gold flex items-center justify-center gap-2.5 rounded-full font-semibold px-8 py-3.5 text-sm whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-[#050505]" />
                  <span>צפה בעבודות</span>
                </button>

                <button
                  onClick={onOpenBooking}
                  className="lg-btn-crimson flex items-center justify-center gap-2.5 rounded-full font-semibold px-8 py-3.5 text-sm whitespace-nowrap cursor-pointer"
                >
                  <span>הזמן הפקה</span>
                  <ArrowLeft className="w-4 h-4 text-white" />
                </button>
              </motion.div>
            </div>

            {/* Mobile/Tablet Opening Photo */}
            <div className="lg:hidden relative">
              <motion.div
                style={{ y: mobileThumbY, scale: mobileThumbScale }}
                className="aspect-[16/9] w-full p-1.5 rounded-3xl lg-surface lg-sheen overflow-hidden will-change-transform"
              >
                <div className="w-full h-full rounded-[18px] overflow-hidden bg-black">
                  <img
                    src={realCinemaHero}
                    alt="צוות צילום ומצלמת ARRI על סט אמיתי"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* === PHASE B: Center-Stage Caption (Desktop) === */}
        <motion.div
          style={{ opacity: centerCaptionOpacity, y: centerCaptionY }}
          className="hidden lg:flex pointer-events-none absolute bottom-24 inset-x-0 z-30 justify-center px-6"
        >
          <div className="text-center max-w-2xl space-y-1.5 px-8 py-4 rounded-2xl lg-surface-subtle">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.1em]">
              תנועת מצלמה חיה · פילם 35 מ״מ
            </p>
            <h2 className="font-serif-editorial text-3xl xl:text-4xl font-bold text-white">
              כל פריים מתחיל בעין אנושית של במאי אמיתי.
            </h2>
          </div>
        </motion.div>

        {/* === PHASE C: Split-Frame Caption (Desktop) === */}
        <motion.div
          style={{ opacity: splitCaptionOpacity, y: splitCaptionY }}
          className="hidden lg:flex pointer-events-none absolute bottom-24 inset-x-0 z-30 justify-center px-6"
        >
          <div className="text-center max-w-2xl space-y-1.5 px-8 py-4 rounded-2xl lg-surface-subtle">
            <p className="text-xs font-medium text-[#e86b6b] tracking-[0.1em]">
              צילום שטח · הרחבה בבינה מלאכותית
            </p>
            <h2 className="font-serif-editorial text-3xl xl:text-4xl font-bold text-white">
              מצלמות על האספלט של פריז. דמיון ללא גבולות בעריכה.
            </h2>
          </div>
        </motion.div>

        {/* Bottom Liquid Glass Metrics & Scroll Progress Strip */}
        <div className="relative z-30 lg-surface-strong border-x-0 border-b-0">
          <div className="relative h-[2px] w-full bg-white/10">
            <motion.div
              style={{ scaleX: scrubScaleX }}
              className="absolute inset-y-0 right-0 left-0 origin-right bg-gradient-to-l from-[#B22222] via-[#D4AF37] to-[#FAFAFA]"
            />
          </div>

          <div className="cinema-container py-3 sm:py-4 pl-16 sm:pl-10 lg:pl-14 flex items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-10 flex-grow text-right">
              <div>
                <span className="font-serif-editorial font-bold text-lg sm:text-2xl text-[#D4AF37] tabular-nums">
                  24+
                </span>
                <span className="block text-[11px] text-neutral-400">פרסים בינלאומיים</span>
              </div>
              <div>
                <span className="font-serif-editorial font-bold text-lg sm:text-2xl text-white tabular-nums">
                  180+
                </span>
                <span className="block text-[11px] text-neutral-400">הפקות ומותגים</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-serif-editorial font-bold text-xl sm:text-2xl text-[#e05252] tabular-nums">
                  35mm
                </span>
                <span className="block text-[11px] text-neutral-400">שפת צילום אותנטית</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-serif-editorial font-bold text-xl sm:text-2xl text-white tabular-nums">
                  8K HDR
                </span>
                <span className="block text-[11px] text-neutral-400">מאסטר סופי</span>
              </div>
            </div>

            <button
              onClick={() => {
                const el =
                  document.getElementById('acts') ||
                  document.getElementById('home-directory');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden md:flex items-center gap-2.5 text-xs text-neutral-300 hover:text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
            >
              <span>גלול למטה</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
