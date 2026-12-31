import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { GalleryItem, StudioProfile } from '../types';
import { formatInlineStudioName } from './StudioWordmark';
import { HeroWebGLOverlay } from './HeroWebGLOverlay';
import { sanitizeUrl, resolveStudioVideoUrl, getStudioFallbackVideoUrl } from '../utils/url';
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
  const [useFallbackVideo, setUseFallbackVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [reelIndex, setReelIndex] = useState(0);

  const playableReels = useMemo(() => {
    const ordered = [
      ...featuredItems.filter((item) => item.featured),
      ...featuredItems.filter((item) => !item.featured),
    ];
    const withVideo = ordered.filter((item) =>
      Boolean(resolveStudioVideoUrl(item.videoUrl, `${item.category} ${item.id}`))
    );
    if (withVideo.length > 0) return withVideo.slice(0, 3);
    return ordered.slice(0, 1);
  }, [featuredItems]);

  const safeIndex = playableReels.length > 0 ? reelIndex % playableReels.length : 0;
  const leadReel = playableReels[safeIndex];

  const resolvedReelVideo = resolveStudioVideoUrl(
    leadReel?.videoUrl || '',
    `${leadReel?.category || ''} ${leadReel?.id || ''}`
  );
  const fallbackReelVideo = getStudioFallbackVideoUrl(
    `${leadReel?.category || ''} ${leadReel?.id || ''}`
  );
  const heroVideoUrl = useFallbackVideo
    ? fallbackReelVideo
    : resolvedReelVideo || fallbackReelVideo;
  const heroPosterUrl = sanitizeUrl(leadReel?.thumbnailUrl || '') || realCinemaHero;

  useEffect(() => {
    setUseFallbackVideo(false);
  }, [leadReel?.id, resolvedReelVideo]);

  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (!v || !heroVideoUrl) return;
    v.defaultMuted = true;
    v.muted = true;
    v.load();
    if (v.readyState >= 2) {
      setVideoReady(true);
    }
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
      className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden bg-[#121110]"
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
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => {
            if (!useFallbackVideo && heroVideoUrl !== fallbackReelVideo) {
              setUseFallbackVideo(true);
            } else {
              setVideoReady(false);
            }
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Interactive Three.js WebGL Optical Diffusion & Film Grain Layer */}
      <HeroWebGLOverlay />

      {/* Graded Multi-Stop Cinema Scrim for Guaranteed WCAG Text Contrast Over Bright Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#121110]/90 via-[#121110]/52 to-[#121110]/42"
      />

      {/* Understated 12-Column Editorial Framing Over Full-Screen Video */}
      <div className="relative z-10 h-full cinema-container flex flex-col justify-between pt-28 pb-10 sm:pb-12">
        {/* Discreet Reel Switcher in Upper Corner */}
        <div className="flex items-center justify-end">
          {playableReels.length > 1 && (
            <div
              className="flex items-center gap-4 px-4 py-2 bg-[#121110]/65 backdrop-blur-md border border-[#FCFBF8]/24 text-[11px] font-mono text-[#FCFBF8] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)]"
              dir="ltr"
            >
              {playableReels.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setReelIndex(idx)}
                  className={`pb-0.5 border-b-2 transition-all duration-200 cursor-pointer tabular-nums ${
                    idx === safeIndex
                      ? 'border-[#5E4534] text-[#FCFBF8] opacity-100 font-semibold'
                      : 'border-transparent text-[#FCFBF8]/70 hover:opacity-100'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom 12-Column Editorial Title & Minimal Text Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end border-t border-[#FCFBF8]/32 pt-6 sm:pt-8">
          <motion.div
            key={leadReel?.id || 'hero-title'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-4 text-right"
          >
            <p className="text-xs font-medium tracking-[0.18em] text-[#FCFBF8]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {leadReel ? `${leadReel.title} · ${leadReel.client}` : formatInlineStudioName(studioProfile.studioName)}
            </p>

            <h1 className="font-serif-editorial type-display-hero font-normal text-[#FCFBF8] text-balance drop-shadow-[0_2px_22px_rgba(0,0,0,0.7)]">
              {studioProfile.slogan}
            </h1>

            <div className="flex flex-wrap items-center gap-8 pt-2">
              <button
                type="button"
                onClick={onExploreGallery}
                className="group editorial-link-action-light text-sm font-medium text-[#FCFBF8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] cursor-pointer"
              >
                <span>ארכיון היצירות</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action-light text-sm font-medium text-[#FCFBF8]/90 hover:text-[#FCFBF8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] cursor-pointer"
              >
                <span>הזמנת הפקה</span>
              </button>
            </div>
          </motion.div>

          {/* Discreet Utility Controls */}
          <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-7 text-[#FCFBF8]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] shrink-0">
            {heroVideoUrl && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                className="inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#FCFBF8] transition-colors duration-200 cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'ללא שמע' : 'עם שמע'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToWorks}
              aria-label="גלול לעבודות נבחרות"
              className="group inline-flex items-center gap-2 text-xs tracking-wide hover:text-[#FCFBF8] transition-colors duration-200 cursor-pointer"
            >
              <span>עבודות נבחרות</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
