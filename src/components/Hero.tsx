import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  const [reelIndex, setReelIndex] = useState(0);

  const playableReels = useMemo(() => {
    const withVideo = featuredItems.filter((item) => Boolean(sanitizeUrl(item.videoUrl)));
    if (withVideo.length > 0) return withVideo.slice(0, 3);
    return featuredItems.slice(0, 1);
  }, [featuredItems]);

  const safeIndex = playableReels.length > 0 ? reelIndex % playableReels.length : 0;
  const leadReel = playableReels[safeIndex];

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
      className="relative w-screen max-w-full h-[100dvh] min-h-[620px] overflow-hidden bg-[#141312]"
      dir="rtl"
    >
      {/* Still Poster Layer Until Video Ready */}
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

      {/* Uniform Quiet Scrim (No Gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141312]/32"
      />

      {/* Understated Editorial Framing Over Full-Screen Video */}
      <div className="relative z-10 h-full cinema-container flex flex-col justify-between pt-28 pb-10 sm:pb-14">
        {/* Discreet Reel Switcher in Upper Corner When Multiple Reels Exist */}
        <div className="flex items-center justify-end">
          {playableReels.length > 1 && (
            <div className="flex items-center gap-4 text-[11px] font-mono text-[#F7F5F0]/75" dir="ltr">
              {playableReels.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setReelIndex(idx)}
                  className={`pb-0.5 border-b transition-opacity cursor-pointer ${
                    idx === safeIndex
                      ? 'border-[#F7F5F0] text-[#F7F5F0] opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Editorial Title & Minimal Text Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-[#F7F5F0]/25 pt-7 sm:pt-9">
          <motion.div
            key={leadReel?.id || 'hero-title'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 max-w-2xl text-right"
          >
            <p className="text-[11px] sm:text-xs font-normal tracking-[0.18em] text-[#F7F5F0]/80">
              {leadReel ? `${leadReel.title} · ${leadReel.client}` : formatInlineStudioName(studioProfile.studioName)}
            </p>

            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-normal text-[#F7F5F0] leading-[1.08] tracking-tight text-balance">
              {studioProfile.slogan}
            </h1>

            <div className="flex flex-wrap items-center gap-8 pt-2">
              <button
                type="button"
                onClick={onExploreGallery}
                className="editorial-link-action text-sm font-normal text-[#F7F5F0] cursor-pointer"
              >
                <span>ארכיון היצירות</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action text-sm font-normal text-[#F7F5F0]/80 hover:text-[#F7F5F0] cursor-pointer"
              >
                <span>הזמנת הפקה</span>
              </button>
            </div>
          </motion.div>

          {/* Discreet Utility Controls */}
          <div className="flex items-center justify-between lg:justify-end gap-7 text-[#F7F5F0]/85 shrink-0">
            {heroVideoUrl && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                className="inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#F7F5F0] transition-opacity cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'ללא שמע' : 'עם שמע'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToWorks}
              aria-label="גלול לעבודות נבחרות"
              className="inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#F7F5F0] transition-opacity cursor-pointer"
            >
              <span>עבודות נבחרות</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
