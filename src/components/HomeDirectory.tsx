import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { GalleryItem, StudioProfile } from '../types';
import { ScrollReveal } from './MotionPrimitives';
import { sanitizeUrl, sanitizeBrandImageSrc, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH } from '../utils/url';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';

interface HomeDirectoryProps {
  galleryItems: GalleryItem[];
  studioProfile: StudioProfile;
  onSelectItem: (item: GalleryItem) => void;
  onOpenBooking: () => void;
}

const VideoPreviewPlate: React.FC<{
  item: GalleryItem;
  index: number;
  aspectClass: string;
  onSelect: (item: GalleryItem) => void;
}> = ({ item, index, aspectClass, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const safeThumb = sanitizeUrl(item.thumbnailUrl);
  const safeVideo = sanitizeUrl(item.videoUrl);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setVideoReady(false);
      }}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      role="button"
      tabIndex={0}
      className="group cursor-pointer space-y-5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918]"
    >
      <div className={`relative w-full overflow-hidden bg-[#141312] ${aspectClass}`}>
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
              hovered && videoReady ? 'opacity-0' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="w-full h-full bg-[#1C1B19]" />
        )}

        {hovered && safeVideo && (
          <video
            src={safeVideo}
            poster={safeThumb}
            autoPlay
            loop
            muted
            playsInline
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 text-[#F7F5F0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs tracking-wider">
          <Play className="w-3 h-3 fill-[#F7F5F0]" />
          <span>הקרנה</span>
        </div>
      </div>

      {/* Unboxed Clean Monograph Credits */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1 border-b border-[#DED8CE] pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#7A736A]">
            <span className="font-mono tabular-nums" dir="ltr">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1A1918] group-hover:opacity-65 transition-opacity">
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#6B655E] font-mono tabular-nums shrink-0" dir="ltr">
          <span>{item.director}</span>
          <span aria-hidden="true">·</span>
          <span>{item.duration}</span>
        </div>
      </div>
    </article>
  );
};

export const HomeDirectory: React.FC<HomeDirectoryProps> = ({
  galleryItems,
  studioProfile,
  onSelectItem,
  onOpenBooking,
}) => {
  const curatedWorks = galleryItems.slice(0, 3);
  const safeFounderPhoto = sanitizeBrandImageSrc(
    studioProfile.founderPhotoUrl,
    realCinemaHero,
    MAX_FOUNDER_PHOTO_DATA_URL_LENGTH
  );

  return (
    <div id="home-directory" className="bg-[#F7F5F0] text-[#1A1918]" dir="rtl">
      {/* Movement I: Selected Works — Asymmetrical Cinema Editorial */}
      <section className="py-24 md:py-36">
        <div className="cinema-container space-y-20 md:space-y-28">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED8CE] pb-10">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                  יצירות נבחרות
                </p>
                <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1A1918] leading-[1.06] text-balance">
                  קולנוע בתנועה שקטה.
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-5">
                <p className="text-sm text-[#4A4641] leading-relaxed max-w-sm lg:text-left">
                  קמפיינים, סרטי אופנה ויצירה קולנועית הנבנים מתוך תשומת לב לאור, חומר ונוכחות.
                </p>
                <Link
                  to="/gallery"
                  className="editorial-link-action text-sm font-normal text-[#1A1918] whitespace-nowrap"
                >
                  <span>לארכיון היצירות</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-20 md:space-y-28">
            {curatedWorks[0] && (
              <ScrollReveal>
                <VideoPreviewPlate
                  item={curatedWorks[0]}
                  index={0}
                  aspectClass="aspect-[16/9] lg:aspect-[21/9]"
                  onSelect={onSelectItem}
                />
              </ScrollReveal>
            )}

            {curatedWorks.length > 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {curatedWorks[1] && (
                  <ScrollReveal className="lg:col-span-7">
                    <VideoPreviewPlate
                      item={curatedWorks[1]}
                      index={1}
                      aspectClass="aspect-[16/10]"
                      onSelect={onSelectItem}
                    />
                  </ScrollReveal>
                )}

                {curatedWorks[2] && (
                  <ScrollReveal delay={0.1} className="lg:col-span-5 lg:mt-20">
                    <VideoPreviewPlate
                      item={curatedWorks[2]}
                      index={2}
                      aspectClass="aspect-[4/5]"
                      onSelect={onSelectItem}
                    />
                  </ScrollReveal>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Movement II: Atelier Philosophy — Asymmetrical Editorial Monograph */}
      <section className="py-24 md:py-36 bg-[#EFECE6] border-y border-[#DED8CE]">
        <div className="cinema-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#E5DFD5]">
                  <img
                    src={safeFounderPhoto || realCinemaHero}
                    alt={studioProfile.founderName}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="font-serif-editorial italic text-xs text-[#6B655E]">
                  Fig. 01 — {studioProfile.founderName}, {studioProfile.founderTitle}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-4">
                  <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                    החזון והבימוי
                  </p>
                  <p className="font-serif-editorial text-2xl sm:text-4xl font-normal text-[#1A1918] leading-[1.32] text-balance">
                    {studioProfile.bio}
                  </p>
                </div>

                <div className="pt-8 border-t border-[#DED8CE] flex flex-wrap items-center gap-x-10 gap-y-5">
                  <Link
                    to="/studio"
                    className="editorial-link-action text-sm text-[#1A1918]"
                  >
                    <span>הסטודיו</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/services"
                    className="editorial-link-action text-sm text-[#6B655E] hover:text-[#1A1918]"
                  >
                    <span>גישת ההפקה</span>
                  </Link>
                  <Link
                    to="/showreel"
                    className="editorial-link-action text-sm text-[#6B655E] hover:text-[#1A1918]"
                  >
                    <span>שואוריל</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Movement III: Quiet Closing Invitation */}
      <section className="py-28 md:py-40 bg-[#F7F5F0]">
        <div className="cinema-container">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                שיתופי פעולה והפקות
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-6xl font-normal text-[#1A1918] leading-[1.08] text-balance">
                ליצירה הבאה.
              </h2>
              <p className="text-sm sm:text-base text-[#4A4641] leading-relaxed max-w-lg mx-auto">
                שיחה אישית עם צוות הבימוי לגיבוש שפה חזותית, תסריט והפקה מלאה המותאמת לבית המותג.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="editorial-link-action text-sm font-medium text-[#1A1918] cursor-pointer"
                >
                  <span>התחלת שיחה עם הסטודיו</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
