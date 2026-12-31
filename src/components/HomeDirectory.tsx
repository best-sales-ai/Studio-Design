import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { GalleryItem, StudioProfile } from '../types';
import {
  ScrollReveal,
  StaggeredGroup,
  StaggeredItem,
  ParallaxMediaFrame,
} from './MotionPrimitives';
import {
  sanitizeUrl,
  resolveStudioVideoUrl,
  sanitizeBrandImageSrc,
  MAX_FOUNDER_PHOTO_DATA_URL_LENGTH,
} from '../utils/url';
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
  const safeVideo = resolveStudioVideoUrl(item.videoUrl, `${item.category} ${item.id}`);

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
      className="group editorial-depth-card p-4 sm:p-5 cursor-pointer flex flex-col space-y-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E4534]"
    >
      <div className={`relative w-full overflow-hidden bg-[#121110] editorial-depth-media ${aspectClass}`}>
        {safeThumb ? (
          <img
            src={safeThumb}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.025] ${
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
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-[#121110]/70 backdrop-blur-sm text-[#FCFBF8] opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs tracking-wider">
          <Play className="w-3 h-3 fill-[#FCFBF8]" />
          <span>הקרנה</span>
        </div>
      </div>

      {/* Balanced Monograph Credits */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#5A544C]">
            <span className="font-mono font-medium text-[#5E4534] tabular-nums" dir="ltr">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#34312D]">{item.client}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="type-display-card text-[#111110] group-hover:text-[#5E4534] transition-colors duration-200">
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#5A544C] font-mono tabular-nums shrink-0" dir="ltr">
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
    <div id="home-directory" className="bg-[#F5F2EC] text-[#111110]" dir="rtl">
      {/* Movement I: Selected Works — 12-Column Editorial Depth Grid */}
      <section className="py-16 md:py-24">
        <div className="cinema-container space-y-12 md:space-y-16">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#D9D2C6] pb-8">
              <div className="lg:col-span-7 space-y-3">
                <p className="type-kicker">יצירות נבחרות</p>
                <h2 className="font-serif-editorial type-display-section font-normal text-[#111110] text-balance">
                  קולנוע בתנועה שקטה.
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
                <p className="text-sm sm:text-base text-[#34312D] leading-relaxed max-w-sm lg:text-left">
                  קמפיינים, סרטי אופנה ויצירה קולנועית הנבנים מתוך תשומת לב לאור, חומר ונוכחות.
                </p>
                <Link
                  to="/gallery"
                  className="group editorial-link-action text-sm font-medium text-[#111110] whitespace-nowrap"
                >
                  <span>לארכיון היצירות</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <StaggeredGroup className="space-y-8 lg:space-y-10">
            {curatedWorks[0] && (
              <StaggeredItem>
                <VideoPreviewPlate
                  item={curatedWorks[0]}
                  index={0}
                  aspectClass="aspect-[16/9] lg:aspect-[21/9]"
                  onSelect={onSelectItem}
                />
              </StaggeredItem>
            )}

            {curatedWorks.length > 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                {curatedWorks[1] && (
                  <StaggeredItem className="lg:col-span-7 flex">
                    <div className="w-full">
                      <VideoPreviewPlate
                        item={curatedWorks[1]}
                        index={1}
                        aspectClass="aspect-[16/10]"
                        onSelect={onSelectItem}
                      />
                    </div>
                  </StaggeredItem>
                )}

                {curatedWorks[2] && (
                  <StaggeredItem className="lg:col-span-5 flex">
                    <div className="w-full">
                      <VideoPreviewPlate
                        item={curatedWorks[2]}
                        index={2}
                        aspectClass="aspect-[16/10] lg:aspect-[4/3]"
                        onSelect={onSelectItem}
                      />
                    </div>
                  </StaggeredItem>
                )}
              </div>
            )}
          </StaggeredGroup>
        </div>
      </section>

      {/* Movement II: Atelier Philosophy — 12-Column Monograph with Scroll Motion */}
      <section className="py-16 md:py-24 bg-[#ECE7DE] border-y border-[#D9D2C6]">
        <div className="cinema-container">
          <ScrollReveal>
            <div className="editorial-depth-card p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-3">
                <ParallaxMediaFrame className="aspect-[4/5] w-full bg-[#E2DBD0] editorial-depth-media" range={10}>
                  <img
                    src={safeFounderPhoto || realCinemaHero}
                    alt={studioProfile.founderName}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </ParallaxMediaFrame>
                <p className="font-serif-editorial italic text-xs text-[#5A544C]">
                  Fig. 01 — {studioProfile.founderName}, {studioProfile.founderTitle}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="type-kicker">החזון והבימוי</p>
                  <p className="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-normal text-[#111110] leading-[1.35] text-balance">
                    {studioProfile.bio}
                  </p>
                </div>

                <div className="pt-7 border-t border-[#D9D2C6] flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    to="/studio"
                    className="group editorial-link-action text-sm font-medium text-[#111110]"
                  >
                    <span>הסטודיו</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </Link>
                  <Link
                    to="/services"
                    className="editorial-link-action text-sm font-normal text-[#34312D]"
                  >
                    <span>גישת ההפקה</span>
                  </Link>
                  <Link
                    to="/showreel"
                    className="editorial-link-action text-sm font-normal text-[#34312D]"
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
      <section className="py-20 md:py-28 bg-[#F5F2EC]">
        <div className="cinema-container">
          <ScrollReveal>
            <div className="editorial-depth-card max-w-4xl mx-auto p-10 sm:p-14 text-center space-y-7">
              <p className="type-kicker">שיתופי פעולה והפקות</p>
              <h2 className="font-serif-editorial type-display-section font-normal text-[#111110] text-balance">
                ליצירה הבאה.
              </h2>
              <p className="text-sm sm:text-base text-[#34312D] leading-relaxed max-w-lg mx-auto">
                שיחה אישית עם צוות הבימוי לגיבוש שפה חזותית, תסריט והפקה מלאה המותאמת לבית המותג.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="editorial-btn-primary px-8 py-3.5 text-sm font-medium inline-flex items-center gap-3 cursor-pointer"
                >
                  <span>התחלת שיחה עם הסטודיו</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
