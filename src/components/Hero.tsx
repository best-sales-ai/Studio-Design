import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { GalleryItem, StudioProfile } from '../types';
import { formatInlineStudioName } from './StudioWordmark';
import { sanitizeUrl } from '../utils/url';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';

interface HeroProps {
  studioProfile: StudioProfile;
  featuredItems?: GalleryItem[];
  onExploreGallery: () => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  studioProfile,
  featuredItems = [],
  onExploreGallery,
  onOpenBooking,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const leadReel =
    featuredItems.find((item) => item.featured && sanitizeUrl(item.videoUrl)) ||
    featuredItems.find((item) => sanitizeUrl(item.videoUrl)) ||
    featuredItems[0];

  const heroVideoUrl = sanitizeUrl(leadReel?.videoUrl || '');
  const heroPosterUrl = sanitizeUrl(leadReel?.thumbnailUrl || '') || realCinemaHero;

  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (!v || !heroVideoUrl) return;
    v.load();
    v.play().catch(() => {});
  }, [heroVideoUrl]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = isMuted;
  }, [isMuted]);

  const scrollToWorks = () => {
    const target = document.getElementById('home-directory');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-screen max-w-full h-[100dvh] min-h-[600px] overflow-hidden bg-[#141312]"
      dir="rtl"
    >
      {/* Elegant Still Poster Base During Load */}
      <img
        src={heroPosterUrl}
        alt={leadReel?.title || formatInlineStudioName(studioProfile.studioName)}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
          videoReady ? 'opacity-0' : 'opacity-100 animate-ken-burns'
        }`}
      />

      {/* Full-Viewport Client Video */}
      {heroVideoUrl && (
        <video
          ref={videoRef}
          src={heroVideoUrl}
          poster={heroPosterUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Measured Uniform Contrast Scrim (minimal, gradient-free feel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141312]/35"
      />

      {/* Quiet Editorial Title & Minimal Text Actions */}
      <div className="relative z-10 h-full cinema-container flex flex-col justify-end pb-12 sm:pb-16 pt-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-[#F7F5F0]/25 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 max-w-2xl text-right"
          >
            <p className="text-[11px] sm:text-xs font-normal tracking-[0.2em] uppercase text-[#F7F5F0]/75">
              {formatInlineStudioName(studioProfile.studioName)}
              {leadReel?.title ? ` · ${leadReel.title}` : ''}
            </p>

            <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#F7F5F0] leading-[1.12] tracking-tight text-balance">
              {studioProfile.slogan}
            </h1>

            <div className="flex flex-wrap items-center gap-7 pt-2">
              <button
                type="button"
                onClick={onExploreGallery}
                className="editorial-link-action text-sm font-normal text-[#F7F5F0] cursor-pointer"
              >
                <span>צפה בעבודות</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action text-sm font-normal text-[#F7F5F0]/80 hover:text-[#F7F5F0] cursor-pointer"
              >
                <span>הזמן הפקה</span>
              </button>
            </div>
          </motion.div>

          {/* Discreet Utility Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-6 text-[#F7F5F0]/80 shrink-0">
            {heroVideoUrl && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                className="inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#F7F5F0] transition-opacity cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'שמע מושתק' : 'שמע פעיל'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToWorks}
              aria-label="גלול למטה"
              className="inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#F7F5F0] transition-opacity cursor-pointer"
            >
              <span>המשך לגלריה</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
