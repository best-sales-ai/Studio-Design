import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowLeft, ChevronDown } from 'lucide-react';
import { StudioProfile } from '../types';
import { CinemaScene3D } from './CinemaScene3D';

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
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax layers (compositor transform + opacity only)
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const metricsY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-[#050505]"
      dir="rtl"
    >
      {/* Layer 1: Animated AI neural cinema backdrop with Ken Burns + scroll parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="/src/assets/images/maison_ai_neural_cinema_1798717525980.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55 animate-ken-burns"
        />
        {/* Measured scrim for crisp 4.5:1 contrast over media */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#050505]/95 via-[#050505]/72 to-[#050505]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/75" />
        <div className="absolute inset-0 cinema-grain-overlay pointer-events-none" />
      </motion.div>

      {/* Layer 2: Interactive scroll-linked 3D Three.js AI Cinema Optics Engine */}
      <CinemaScene3D className="absolute inset-0 z-10 w-full h-full opacity-95" />

      {/* Layer 3: Semantic RTL Typography & Primary Action (Right-anchored on desktop, unobstructing 3D sculpture) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex-grow flex items-center">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="w-full lg:w-[58%] text-right space-y-7 py-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-semibold tracking-wider text-[#D4AF37]"
          >
            {studioProfile.studioName} · סטודיו קולנועי ליצירת וידאו בבינה מלאכותית
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-editorial text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.06] text-balance"
          >
            {studioProfile.slogan}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-base sm:text-lg text-neutral-300 font-normal leading-relaxed"
          >
            {studioProfile.bio}
          </motion.p>

          {/* Primary + Secondary CTAs (solid high-contrast surfaces, zero backdrop-blur over WebGL) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button
              onClick={onExploreGallery}
              className="flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#e1c158] text-black font-bold px-8 py-4 rounded-xl shadow-lg shadow-black/50 transition-all duration-200 text-sm sm:text-base whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black" />
              <span>צפה בגלריית יצירות</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="flex items-center justify-center gap-3 bg-[#B22222] hover:bg-[#c82828] text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-black/50 transition-all duration-200 text-sm sm:text-base border border-red-400/20 whitespace-nowrap cursor-pointer"
            >
              <span>הזמן הפקת AI</span>
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Layer 4: Full-width bottom metrics strip + scroll cue */}
      <motion.div
        style={{ y: metricsY }}
        className="relative z-20 max-w-7xl w-full mx-auto pt-8 border-t border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 flex-grow text-right">
            <div className="space-y-1">
              <div className="font-serif-editorial font-bold text-3xl sm:text-4xl text-[#D4AF37] tabular-nums">
                24+
              </div>
              <p className="text-xs sm:text-sm text-neutral-400">פרסים בינלאומיים</p>
            </div>

            <div className="space-y-1">
              <div className="font-serif-editorial font-bold text-3xl sm:text-4xl text-white tabular-nums">
                180+
              </div>
              <p className="text-xs sm:text-sm text-neutral-400">סרטי מותג ופרסומות AI</p>
            </div>

            <div className="space-y-1">
              <div className="font-serif-editorial font-bold text-3xl sm:text-4xl text-[#e05252] tabular-nums">
                ×10
              </div>
              <p className="text-xs sm:text-sm text-neutral-400">מהירות הפקה מול סט פיזי</p>
            </div>

            <div className="space-y-1">
              <div className="font-serif-editorial font-bold text-3xl sm:text-4xl text-white tabular-nums">
                8K HDR
              </div>
              <p className="text-xs sm:text-sm text-neutral-400">תוצרי מאסטר קולנועיים</p>
            </div>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById('showreel');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden lg:flex items-center gap-2 text-xs text-neutral-300 hover:text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
          >
            <span>גלול לשואוריל</span>
            <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
