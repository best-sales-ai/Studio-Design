import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { StudioProfile } from '../types';
import { formatInlineStudioName } from './StudioWordmark';
import { ScrollReveal } from './MotionPrimitives';
import realCarShoot from '../assets/images/real_car_shoot_1798718543251.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';

interface ShowreelChapter {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  videoUrl: string;
  timecode: string;
}

const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-1',
    label: '01 · מסחרי ורכב',
    title: 'לילה על השדרה בפריז',
    subtitle: 'צילום מעקב 35 מ״מ · גשם ואור רחוב טבעי',
    imageUrl: realCarShoot,
    videoUrl: '/videos/paris_pursuit.mp4',
    timecode: '00:00:14:08',
  },
  {
    id: 'ch-2',
    label: '02 · אופנה ויוקרה',
    title: 'סילואט בבטון חשוף',
    subtitle: 'אור בין ערביים טבעי · צילום פילם קולנועי',
    imageUrl: realFashionStudio,
    videoUrl: '/videos/noir_fashion.mp4',
    timecode: '00:00:42:19',
  },
  {
    id: 'ch-3',
    label: '03 · גימור וצבע',
    title: 'חדר הצבע והמאסטר',
    subtitle: 'פוסט-פרודקשן ודירוג צבע בקו קולנועי נקי',
    imageUrl: realColoristSuite,
    videoUrl: '/videos/color_suite.mp4',
    timecode: '00:01:18:03',
  },
];

interface ShowreelStageProps {
  studioProfile: StudioProfile;
  onOpenBooking: () => void;
}

export const ShowreelStage: React.FC<ShowreelStageProps> = ({
  studioProfile,
  onOpenBooking,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const activeChapter = SHOWREEL_CHAPTERS[activeIndex];

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (v) {
      v.defaultMuted = true;
      v.muted = isMuted;
      v.load();
      if (isPlayingRef.current) {
        v.play().catch(() => {});
      }
    }
  }, [activeIndex]);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIndex((prev) => (prev + 1) % SHOWREEL_CHAPTERS.length);
      }
    }, 8500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section
      id="showreel"
      className="py-16 md:py-24 bg-[#F5F2EC] text-[#111110]"
      dir="rtl"
    >
      <div className="cinema-container space-y-10 md:space-y-14">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#D9D2C6] pb-8">
            <div className="lg:col-span-8 space-y-3">
              <p className="type-kicker">
                חדר ההקרנה · {formatInlineStudioName(studioProfile.studioName)}
              </p>
              <h1 className="font-serif-editorial type-display-hero font-normal text-[#111110] text-balance">
                שואוריל בפורמט רחב.
              </h1>
              <p className="text-sm sm:text-base text-[#34312D] max-w-xl leading-relaxed">
                מקבץ עבודות נבחר בהקרנה רציפה — בחרו פרק למעבר בין סגנונות וגוונים.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group editorial-link-action text-sm font-medium text-[#111110] whitespace-nowrap cursor-pointer"
              >
                <span>הפקת סרט מותאם</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Unobstructed Cinema Screen + Elevated Ivory Credits */}
        <ScrollReveal>
          <div className="editorial-depth-card overflow-hidden">
            {/* Pure Video Viewport */}
            <div className="group relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-[#121110]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={activeChapter.id}
                  src={activeChapter.imageUrl}
                  alt={activeChapter.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: videoReady ? 0 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              <video
                ref={videoRef}
                src={activeChapter.videoUrl}
                poster={activeChapter.imageUrl}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="auto"
                onLoadedData={() => setVideoReady(true)}
                onCanPlay={() => setVideoReady(true)}
                onPlaying={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Subtle playback controls in lower corner */}
              <div className="absolute bottom-5 left-5 flex items-center gap-2 z-20 opacity-90 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'השהה ניגון' : 'הפעל ניגון'}
                  className="h-9 px-3.5 border border-[#FCFBF8]/40 bg-[#121110]/70 backdrop-blur-sm text-[#FCFBF8] hover:bg-[#5E4534] flex items-center gap-2 text-xs tracking-wide whitespace-nowrap transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlaying ? 'השהה' : 'נגן'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                  className="w-9 h-9 border border-[#FCFBF8]/40 bg-[#121110]/70 backdrop-blur-sm text-[#FCFBF8] hover:bg-[#5E4534] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Clean Active Film Metadata Row */}
            <div className="px-6 sm:px-8 py-5 border-t border-[#D9D2C6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#111110]">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A544C]">
                  {activeChapter.subtitle}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-[#5E4534] tabular-nums shrink-0" dir="ltr">
                {activeChapter.timecode}
              </span>
            </div>

            {/* Clean 3-Column Chapter Index */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#D9D2C6] divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#D9D2C6]">
              {SHOWREEL_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative px-6 py-5 text-right transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#ECE7DE] text-[#111110]'
                        : 'text-[#5A544C] hover:text-[#111110] hover:bg-[#F5F2EC]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        key={`prog-${ch.id}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                        transition={{
                          duration: isPlaying ? 8.5 : 0.3,
                          ease: 'linear',
                        }}
                        className="absolute top-0 inset-x-0 h-[2px] origin-right bg-[#5E4534]"
                      />
                    )}
                    <span className={`block font-mono text-[11px] mb-1 ${isActive ? 'text-[#5E4534] font-medium' : 'text-[#5A544C]'}`}>
                      {ch.label}
                    </span>
                    <span className="block font-serif-editorial text-lg font-normal truncate">
                      {ch.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
