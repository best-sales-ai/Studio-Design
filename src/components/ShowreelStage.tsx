import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { StudioProfile } from '../types';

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
    label: '01 · קמפיין מסחרי AI',
    title: 'אפקס אדום: אבולוציית התנועה',
    subtitle: 'וידאו גנרטיבי ב-8K · תאורת זהב ושיש רטוב ללא יום צילום פיזי',
    imageUrl: '/src/assets/images/maison_ai_prompt_after_1798717526319.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    timecode: '00:00:14:08',
  },
  {
    id: 'ch-2',
    label: '02 · אמנות קולנועית AI',
    title: 'זהב נוזלי ותודעה',
    subtitle: 'פיסול אובסידיאן, קרני אור ממוקדות ואופק שני בתנועה רציפה',
    imageUrl: '/src/assets/images/maison_ai_neural_cinema_1798717525980.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    timecode: '00:00:42:19',
  },
  {
    id: 'ch-3',
    label: '03 · אופנה ויוקרה AI',
    title: 'תמצית האודם',
    subtitle: 'סימולציית זכוכית שני בחוסר משקל סביב כדור זהב מוברש',
    imageUrl: '/src/assets/images/maison_ai_couture_film_1798717528064.jpg',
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

  // Scroll-linked 3D perspective stage animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.42, 0.78, 1], [0.88, 1, 1, 0.94]);
  const stageRotateX = useTransform(scrollYProgress, [0, 0.42, 0.85], [14, 0, -5]);
  const stageY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -40]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [32, -28]);

  // Reset video readiness on chapter change
  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (v) {
      v.load();
      if (isPlaying) {
        v.play().catch(() => {
          // Graceful fallback to animated Ken Burns photography still
        });
      }
    }
  }, [activeIndex]);

  // Sync play/pause
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isPlaying]);

  // Auto-advance chapters smoothly while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWREEL_CHAPTERS.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050505] overflow-hidden"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header with subtle parallax */}
        <motion.div
          style={{ y: textParallaxY }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF37]">
              שואוריל בינה מלאכותית · {studioProfile.studioName}
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight text-balance">
              קולנוע חי שנוצר <span className="text-[#D4AF37]">ממחשבה לתנועה</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              גלול כדי לפתוח את מסך ההקרנה — שילוב נדיר של בימוי אנושי, אופטיקה קולנועית ויצירת וידאו מתקדמת בבינה מלאכותית.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="self-start md:self-auto flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37]/50 pb-1.5 whitespace-nowrap shrink-0"
          >
            <span>הפקת שואוריל מותאם למותג שלך</span>
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </motion.div>

        {/* Scroll-linked 3D Perspective Footage Viewport */}
        <div className="perspective-stage">
          <motion.div
            style={{
              scale: stageScale,
              rotateX: stageRotateX,
              y: stageY,
            }}
            className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/30 bg-[#0b0b0b] shadow-2xl shadow-black/80 will-change-transform"
          >
            {/* Aspect-video footage canvas */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              {/* Guaranteed animated real-cinema Ken Burns footage layer */}
              <img
                key={activeChapter.id}
                src={activeChapter.imageUrl}
                alt={activeChapter.title}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  isPlaying ? 'animate-ken-burns' : ''
                } ${videoReady ? 'opacity-20' : 'opacity-100'}`}
              />

              {/* Real HTML5 Video Footage Layer */}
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
                  videoReady ? 'opacity-90' : 'opacity-0'
                }`}
              />

              {/* Contrast scrim for crisp readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none" />

              {/* Subtle golden anamorphic top & bottom film frame hairlines */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-l from-transparent via-[#B22222]/70 to-transparent pointer-events-none" />

              {/* Quiet top overlay metadata tied to actual playback state (zero pills) */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-xs text-neutral-200 pointer-events-none">
                <div className="flex items-center gap-2 text-white/90">
                  <span className={isPlaying ? 'text-[#D4AF37] font-semibold' : 'text-neutral-400 font-semibold'}>
                    {isPlaying ? 'מנגן עכשיו' : 'מושהה'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums" dir="ltr">{activeChapter.timecode}</span>
                </div>
                <span className="text-neutral-200 font-medium hidden sm:inline">
                  {activeChapter.subtitle}
                </span>
              </div>

              {/* Bottom caption + live playback controls */}
              <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#D4AF37]">{activeChapter.label}</p>
                  <h3 className="font-heading text-xl sm:text-3xl font-bold text-white">
                    {activeChapter.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'השהה ניגון' : 'הפעל ניגון'}
                    className="h-11 px-4 rounded-xl bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 transition-colors flex items-center gap-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlaying ? 'השהה' : 'נגן'}</span>
                  </button>

                  <button
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'הפעל שמע' : 'השתק שמע'}
                    className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive chapter switcher bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/10 bg-[#0b0b0b] divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/10">
              {SHOWREEL_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative px-6 py-4 text-right transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#141414] text-white'
                        : 'text-neutral-400 hover:text-white hover:bg-white/[0.03]'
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
                    <span className="block text-[11px] font-medium text-[#D4AF37] mb-0.5">
                      {ch.label}
                    </span>
                    <span className="block font-heading text-sm font-semibold truncate">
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
