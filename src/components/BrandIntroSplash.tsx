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

  // Hold calmly, then dissolve smoothly into the full-screen video hero.
  useEffect(() => {
    if (exiting) return;
    const holdMs = prefersReducedMotion ? 650 : 1450;
    const timer = window.setTimeout(() => setExiting(true), holdMs);
    return () => window.clearTimeout(timer);
  }, [exiting, prefersReducedMotion]);

  // Failsafe guarantee: unmount cleanly even if transition callback is interrupted.
  useEffect(() => {
    if (!exiting) return;
    const maxExitMs = prefersReducedMotion ? 400 : 950;
    const failsafeTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, maxExitMs);
    return () => window.clearTimeout(failsafeTimer);
  }, [exiting, prefersReducedMotion]);

  // Prevent background scrolling only while active.
  useEffect(() => {
    if (exiting) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [exiting]);

  // Instant skip via Escape / Enter / Space.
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
              duration: prefersReducedMotion ? 0.2 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className={`fixed inset-0 z-[100] bg-[#F7F5F0] flex flex-col items-center justify-center px-6 select-none overflow-hidden ${
            exiting ? 'pointer-events-none' : 'cursor-pointer'
          }`}
          dir="rtl"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center justify-center text-center max-w-full space-y-5"
          >
            <h1 className="max-w-full">
              <StudioWordmark name={studioProfile.studioName} size="splash" tone="dark" />
            </h1>

            <div className="relative h-px w-24 mx-auto bg-[#DED8CE] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.4 : 1.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-center bg-[#1A1918]/55"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
