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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    timecode: '00:00:14:08',
  },
  {
    id: 'ch-2',
    label: '02 · אופנה ויוקרה',
    title: 'סילואט בבטון חשוף',
    subtitle: 'אור בין ערביים טבעי · צילום פילם קולנועי',
    imageUrl: realFashionStudio,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    timecode: '00:00:42:19',
  },
  {
    id: 'ch-3',
    label: '03 · גימור וצבע',
    title: 'חדר הצבע והמאסטר',
    subtitle: 'פוסט-פרודקשן ודירוג צבע בקו קולנועי נקי',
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
      id="showreel"
      className="py-20 md:py-32 bg-[#F7F5F0] text-[#1A1918]"
      dir="rtl"
    >
      <div className="cinema-container space-y-12 md:space-y-16">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED8CE] pb-10">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7A736A]">
                חדר ההקרנה · {formatInlineStudioName(studioProfile.studioName)}
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1A1918] tracking-tight leading-[1.08] text-balance">
                שואוריל בפורמט רחב.
              </h1>
              <p className="text-sm sm:text-base text-[#4A4641] max-w-xl leading-relaxed">
                מקבץ עבודות נבחר בהקרנה רציפה — בחרו פרק למעבר בין סגנונות וגוונים.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action text-sm font-normal text-[#1A1918] whitespace-nowrap cursor-pointer"
              >
                <span>הפקת סרט מותאם</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Clean Architectural Video Stage */}
        <ScrollReveal>
          <div className="border border-[#DED8CE] bg-[#FBF9F6]">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-[#141312]">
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
                preload="metadata"
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div className="pointer-events-none absolute inset-0 bg-[#141312]/25" />

              {/* Top quiet timecode readout */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-xs text-[#F7F5F0]/85 pointer-events-none">
                <div className="flex items-center gap-2.5">
                  <span>{isPlaying ? 'מנגן' : 'מושהה'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums" dir="ltr">
                    {activeChapter.timecode}
                  </span>
                </div>
                <span className="hidden sm:inline text-[#F7F5F0]/75">
                  {activeChapter.subtitle}
                </span>
              </div>

              {/* Bottom title & understated text controls */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#F7F5F0]/75">{activeChapter.label}</p>
                  <h2 className="font-serif-editorial text-2xl sm:text-4xl font-medium text-[#F7F5F0]">
                    {activeChapter.title}
                  </h2>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'השהה ניגון' : 'הפעל ניגון'}
                    className="h-10 px-4 border border-[#F7F5F0]/40 bg-[#141312]/55 text-[#F7F5F0] hover:bg-[#141312]/80 flex items-center gap-2 text-xs tracking-wide whitespace-nowrap transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    <span>{isPlaying ? 'השהה' : 'נגן'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                    className="w-10 h-10 border border-[#F7F5F0]/40 bg-[#141312]/55 text-[#F7F5F0] hover:bg-[#141312]/80 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Clean 3-Column Chapter Index */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#DED8CE] divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#DED8CE]">
              {SHOWREEL_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative px-6 py-5 text-right transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EFECE6] text-[#1A1918]'
                        : 'text-[#7A736A] hover:text-[#1A1918] hover:bg-[#F7F5F0]'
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
                        className="absolute top-0 inset-x-0 h-[1.5px] origin-right bg-[#1A1918]"
                      />
                    )}
                    <span className="block font-mono text-[11px] text-[#7A736A] mb-1">
                      {ch.label}
                    </span>
                    <span className="block font-serif-editorial text-lg font-medium truncate">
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
