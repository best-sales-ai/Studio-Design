import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { StudioProfile } from '../types';
import { StudioWordmark, formatInlineStudioName } from './StudioWordmark';

interface BrandIntroSplashProps {
  studioProfile: StudioProfile;
  onComplete: () => void;
}

export const BrandIntroSplash: React.FC<BrandIntroSplashProps> = ({
  studioProfile,
  onComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  };

  // Hold the single centered wordmark briefly, then exit smoothly.
  useEffect(() => {
    if (exiting) return;
    const holdMs = prefersReducedMotion ? 800 : 1900;
    const timer = window.setTimeout(() => setExiting(true), holdMs);
    return () => window.clearTimeout(timer);
  }, [exiting, prefersReducedMotion]);

  // Failsafe guarantee: even if an exit animation frame is skipped or interrupted, unmount the splash cleanly.
  useEffect(() => {
    if (!exiting) return;
    const maxExitMs = prefersReducedMotion ? 450 : 1100;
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
              duration: prefersReducedMotion ? 0.2 : 0.48,
              delay: prefersReducedMotion ? 0.08 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className={`fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 select-none overflow-hidden ${
            exiting ? 'pointer-events-none' : 'cursor-pointer'
          }`}
          dir="rtl"
        >
          {/* Ambient Studio Light Leaks */}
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
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(212,175,55,0.22),transparent_44%),radial-gradient(circle_at_68%_65%,rgba(178,34,34,0.14),transparent_46%)]"
          />

          {/* Single Centered Two-Line Studio Wordmark Only */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.18 } }
                : {
                    opacity: 0,
                    scale: 1.03,
                    y: -6,
                    transition: { duration: 0.32, delay: 0, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex flex-col items-center justify-center text-center max-w-full space-y-5"
          >
            <h1 className="max-w-full">
              <StudioWordmark name={studioProfile.studioName} size="splash" />
            </h1>

            {/* Hairline Golden Aperture Line */}
            <div className="relative h-px w-36 mx-auto bg-white/12 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.45 : 1.75,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
