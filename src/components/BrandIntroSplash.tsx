import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { StudioProfile } from '../types';
import { sanitizeBrandImageSrc, MAX_LOGO_DATA_URL_LENGTH } from '../utils/url';
import { StudioWordmark, formatInlineStudioName } from './StudioWordmark';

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
  const [emblemReady, setEmblemReady] = useState(profileLoaded);
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  };

  const safeLogo = sanitizeBrandImageSrc(
    studioProfile.logoUrl,
    '',
    MAX_LOGO_DATA_URL_LENGTH
  );

  // Show wordmark & optical stage immediately; wait at most 550ms before revealing fallback monogram vs uploaded logo.
  useEffect(() => {
    if (profileLoaded) {
      setEmblemReady(true);
      return;
    }
    const graceTimer = window.setTimeout(() => setEmblemReady(true), 550);
    return () => window.clearTimeout(graceTimer);
  }, [profileLoaded]);

  // Hold the single centered reveal briefly, then exit smoothly.
  useEffect(() => {
    if (!emblemReady || exiting) return;
    const holdMs = prefersReducedMotion ? 800 : 2100;
    const timer = window.setTimeout(() => setExiting(true), holdMs);
    return () => window.clearTimeout(timer);
  }, [emblemReady, exiting, prefersReducedMotion]);

  // Failsafe guarantee: even if an exit animation frame is skipped or interrupted, unmount the splash cleanly.
  useEffect(() => {
    if (!exiting) return;
    const maxExitMs = prefersReducedMotion ? 450 : 1200;
    const failsafeTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, maxExitMs);
    return () => window.clearTimeout(failsafeTimer);
  }, [exiting, prefersReducedMotion]);

  // Prevent background scrolling only while active (immediately release when exiting starts).
  useEffect(() => {
    if (exiting) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exiting]);

  // Allow instant skip via Escape / Enter / Space.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const inlineStudioName = formatInlineStudioName(studioProfile.studioName);
  const monogram = (inlineStudioName.charAt(0) || 'M').toUpperCase();

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {!exiting && (
        <motion.div
          key="brand-intro-curtain"
          role="dialog"
          aria-label={inlineStudioName}
          onClick={() => setExiting(true)}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.2 : 0.5,
              delay: prefersReducedMotion ? 0.1 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className={`fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 select-none overflow-hidden ${
            exiting ? 'pointer-events-none' : 'cursor-pointer'
          }`}
          dir="rtl"
        >
          {/* Ambient Studio Light Leaks (visible from frame 0) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1.06 }}
            exit={{
              opacity: 0,
              scale: 1.12,
              transition: { duration: prefersReducedMotion ? 0.18 : 0.4 },
            }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(212,175,55,0.22),transparent_44%),radial-gradient(circle_at_68%_65%,rgba(178,34,34,0.14),transparent_46%)]"
          />

          {/* Single Centerpiece Logo Reveal (renders immediately; inner emblem settles smoothly) */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.92, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.18 } }
                : {
                    opacity: 0,
                    scale: 1.04,
                    y: -8,
                    transition: { duration: 0.32, delay: 0, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex flex-col items-center gap-6 text-center"
          >
            {/* Liquid Glass Optical Frame */}
            <div className="relative p-1 rounded-[34px] bg-gradient-to-b from-[#D4AF37]/55 via-white/15 to-[#B22222]/35 shadow-[0_24px_80px_-20px_rgba(212,175,55,0.35)]">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[30px] bg-[#09090d]/85 backdrop-blur-2xl border border-white/10 flex items-center justify-center overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                {emblemReady && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {safeLogo ? (
                      <img
                        src={safeLogo}
                        alt={inlineStudioName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-3"
                      />
                    ) : (
                      <span className="font-serif-editorial text-5xl sm:text-6xl font-bold text-[#D4AF37] tracking-tight">
                        {monogram}
                      </span>
                    )}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Centered Two-Line Studio Wordmark */}
            <div className="flex flex-col items-center text-center space-y-3">
              <h1>
                <StudioWordmark name={studioProfile.studioName} size="splash" />
              </h1>

              {/* Hairline Golden Aperture Line */}
              <div className="relative h-px w-36 mx-auto bg-white/12 overflow-hidden rounded-full">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.5 : 1.9,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
