import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { StudioProfile } from '../types';
import { formatInlineStudioName } from './StudioWordmark';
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
    subtitle: 'צילום מעקב 35 מ״מ · גשם, פנסי שני ואור רחוב חם',
    imageUrl: realCarShoot,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    timecode: '00:00:14:08',
  },
  {
    id: 'ch-2',
    label: '02 · אופנה ויוקרה',
    title: 'מעיל השני בבטון חשוף',
    subtitle: 'אור בין ערביים טבעי · צילום פילם קולנועי',
    imageUrl: realFashionStudio,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    timecode: '00:00:42:19',
  },
  {
    id: 'ch-3',
    label: '03 · גימור וצבע',
    title: 'חדר הצבע והמאסטר',
    subtitle: 'פוסט-פרודקשן ודירוג צבע בסטנדרט קולנועי מלא',
    imageUrl: realColoristSuite,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const activeChapter = SHOWREEL_CHAPTERS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.42, 0.8, 1], [0.91, 1, 1, 0.95]);
  const stageRotateX = useTransform(scrollYProgress, [0, 0.42, 0.86], [11, 0, -4]);
  const stageY = useTransform(scrollYProgress, [0, 0.5, 1], [44, 0, -32]);

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (v) {
      v.load();
      if (isPlayingRef.current) {
        v.play().catch(() => {});
      }
    }
  }, [activeIndex]);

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
      ref={sectionRef}
      id="showreel"
      className="relative py-24 md:py-36 bg-transparent border-t border-white/10 overflow-hidden"
      dir="rtl"
    >
      <div className="cinema-container space-y-14">
        {/* Exact 12-Col Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF37]">
              חדר ההקרנה · {formatInlineStudioName(studioProfile.studioName)}
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] text-balance">
              שואוריל בפורמט רחב.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              וידאו קולנועי חי ותנועת מצלמה בזמן אמת — גלול כדי ליישר את המסך למצב הקרנה מלא.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37]/60 pb-2 whitespace-nowrap cursor-pointer"
            >
              <span>הפקת טריילר מותאם למותג שלך</span>
              <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>

        {/* Scroll-linked 3D Perspective CinemaScope Stage */}
        <div className="perspective-stage">
          <motion.div
            style={{
              scale: stageScale,
              rotateX: stageRotateX,
              y: stageY,
            }}
            className="relative rounded-[28px] lg-surface lg-sheen overflow-hidden will-change-transform"
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-black">
              <AnimatePresence mode="sync">
                <motion.img
                  key={activeChapter.id}
                  src={activeChapter.imageUrl}
                  alt={activeChapter.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: videoReady ? 0.25 : 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute inset-0 w-full h-full object-cover ${
                    isPlaying ? 'animate-ken-burns' : ''
                  }`}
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
                preload="metadata"
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  videoReady ? 'opacity-88' : 'opacity-0'
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/45 pointer-events-none" />
              <div className="absolute inset-0 cinema-grain-overlay pointer-events-none" />

              {/* Top thin gold/crimson CinemaScope edge accents */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/80 to-transparent pointer-events-none" />

              {/* Clean unboxed top playback line */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-xs text-neutral-200 pointer-events-none">
                <div className="flex items-center gap-2.5">
                  <span className={isPlaying ? 'text-[#D4AF37] font-semibold' : 'text-neutral-400 font-semibold'}>
                    {isPlaying ? 'מנגן עכשיו' : 'מושהה'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums" dir="ltr">
                    {activeChapter.timecode}
                  </span>
                </div>
                <span className="hidden sm:inline text-neutral-300">
                  {activeChapter.subtitle}
                </span>
              </div>

              {/* Bottom title & razor-sharp playback controls */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#D4AF37]">{activeChapter.label}</p>
                  <h3 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-white">
                    {activeChapter.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'השהה ניגון' : 'הפעל ניגון'}
                    className="h-11 px-5 rounded-full lg-btn-glass text-white hover:text-[#D4AF37] flex items-center gap-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlaying ? 'השהה' : 'נגן'}</span>
                  </button>

                  <button
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                    className="w-11 h-11 rounded-full lg-btn-glass text-white hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Frosted 3-Column Chapter Switcher Bar with Animated Progress Hairline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/12 bg-white/[0.02] divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/10">
              {SHOWREEL_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative px-6 py-5 text-right transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.07] text-white'
                        : 'text-neutral-400 hover:text-white hover:bg-white/[0.035]'
                    }`}
                  >
                    {isActive && (
                      <>
                        <div className="absolute top-0 inset-x-0 h-[2px] bg-white/10" aria-hidden="true" />
                        <motion.div
                          key={`prog-${ch.id}-${isPlaying}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                          transition={{
                            duration: isPlaying ? 8.5 : 0.3,
                            ease: 'linear',
                          }}
                          className="absolute top-0 inset-x-0 h-[2px] origin-right bg-gradient-to-l from-[#B22222] to-[#D4AF37]"
                        />
                      </>
                    )}
                    <span className="block font-mono text-[11px] text-[#D4AF37] mb-1">
                      {ch.label}
                    </span>
                    <span className="block font-heading text-sm font-bold truncate">
                      {ch.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
