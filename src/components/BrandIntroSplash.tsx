import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { StudioProfile } from '../types';
import { sanitizeBrandImageSrc, MAX_LOGO_DATA_URL_LENGTH } from '../utils/url';

interface BrandIntroSplashProps {
  studioProfile: StudioProfile;
  profileLoaded: boolean;
  onComplete: () => void;
}

export const BrandIntroSplash: React.FC<BrandIntroSplashProps> = ({
  studioProfile,
  profileLoaded,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  const safeLogo = sanitizeBrandImageSrc(
    studioProfile.logoUrl,
    '',
    MAX_LOGO_DATA_URL_LENGTH
  );

  // Start the exit fade once the studio profile has arrived (or after a short cap).
  useEffect(() => {
    const holdMs = prefersReducedMotion ? 900 : 2800;
    const maxWaitMs = prefersReducedMotion ? 1200 : 3400;

    let timer: number | undefined;
    if (profileLoaded) {
      timer = window.setTimeout(() => setExiting(true), holdMs);
    } else {
      timer = window.setTimeout(() => setExiting(true), maxWaitMs);
    }

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [profileLoaded, prefersReducedMotion]);

  // Prevent background scrolling while the intro curtain is covering the viewport.
  useEffect(() => {
    if (exiting) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exiting]);

  // Allow instant skip via Escape key.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const monogram = (studioProfile.studioName.trim().charAt(0) || 'M').toUpperCase();

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting && (
        <motion.div
          key="brand-intro-curtain"
          role="dialog"
          aria-label={studioProfile.studioName}
          onClick={() => setExiting(true)}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.35 : 0.95,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 select-none cursor-pointer overflow-hidden"
          dir="rtl"
        >
          {/* Subtle Ambient Studio Light Leaks */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(212,175,55,0.2),transparent_42%),radial-gradient(circle_at_68%_65%,rgba(178,34,34,0.14),transparent_45%)]"
          />

          {/* Centerpiece Logo Reveal */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.86, y: 14, filter: 'blur(10px)' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.08, y: -12, filter: 'blur(8px)' }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex flex-col items-center gap-6 text-center"
          >
            {/* Liquid Glass Optical Frame */}
            <div className="relative p-1 rounded-[34px] bg-gradient-to-b from-[#D4AF37]/55 via-white/15 to-[#B22222]/35 shadow-[0_24px_80px_-20px_rgba(212,175,55,0.35)]">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[30px] bg-[#09090d]/85 backdrop-blur-2xl border border-white/10 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                {safeLogo ? (
                  <motion.img
                    key="uploaded-logo"
                    src={safeLogo}
                    alt={studioProfile.studioName}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-contain p-3.5"
                  />
                ) : (
                  <span className="font-serif-editorial text-5xl sm:text-6xl font-bold text-[#D4AF37] tracking-tight">
                    {monogram}
                  </span>
                )}
              </div>
            </div>

            {/* Studio Wordmark */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white tracking-[0.08em]">
                {studioProfile.studioName}
              </h1>

              {/* Hairline Golden Aperture Line */}
              <div className="relative h-px w-36 mx-auto bg-white/12 overflow-hidden rounded-full">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.6 : 2.45,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
