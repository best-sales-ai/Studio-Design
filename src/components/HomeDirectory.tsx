import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { GalleryItem, StudioProfile } from '../types';
import { ScrollReveal } from './MotionPrimitives';
import { sanitizeUrl } from '../utils/url';

interface HomeDirectoryProps {
  galleryItems: GalleryItem[];
  studioProfile: StudioProfile;
  onSelectItem: (item: GalleryItem) => void;
  onOpenBooking: () => void;
}

const CHAPTER_LINKS = [
  { to: '/scenes', index: '01', title: 'רצף סצנות', note: 'תנועה קולנועית וארכיטקטורת אור' },
  { to: '/showreel', index: '02', title: 'שואוריל', note: 'הקרנה מלאה בפורמט רחב' },
  { to: '/gallery', index: '03', title: 'ארכיון סרטים', note: 'כל עבודות הסטודיו הנבחרות' },
  { to: '/studio', index: '04', title: 'הסטודיו', note: 'הבמאי, השפה והפילוסופיה' },
  { to: '/services', index: '05', title: 'יכולות הפקה', note: 'מעטפת יצירה למותגים ובתי אופנה' },
];

const VideoPreviewTile: React.FC<{
  item: GalleryItem;
  index: number;
  wide?: boolean;
  onSelect: (item: GalleryItem) => void;
}> = ({ item, index, wide = false, onSelect }) => {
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
      <div
        className={`relative w-full overflow-hidden bg-[#141312] ${
          wide ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[16/10]'
        }`}
      >
        {safeThumb && (
          <img
            src={safeThumb}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
              hovered && videoReady ? 'opacity-0' : 'opacity-100'
            }`}
          />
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

        {/* Quiet discrete watch icon on hover */}
        <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 text-[#F7F5F0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#141312]/65 px-3 py-1.5 text-[11px] tracking-wider">
          <Play className="w-3 h-3 fill-[#F7F5F0]" />
          <span>הקרנה</span>
        </div>
      </div>

      {/* Unboxed Clean Editorial Credits */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1 border-b border-[#DED8CE] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#7A736A]">
            <span className="font-mono tabular-nums" dir="ltr">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1A1918] group-hover:opacity-70 transition-opacity">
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

  return (
    <div id="home-directory" className="bg-[#F7F5F0] text-[#1A1918]" dir="rtl">
      {/* 1. Selected Works — Video-First Architectural Showcase */}
      <section className="py-24 md:py-36">
        <div className="cinema-container space-y-16 md:space-y-24">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DED8CE] pb-8">
              <div className="space-y-3 max-w-xl">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7A736A]">
                  יצירות נבחרות
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#1A1918] leading-[1.12] text-balance">
                  קולנוע עכשווי בתנועה שקטה.
                </h2>
              </div>

              <Link
                to="/gallery"
                className="editorial-link-action text-sm font-normal text-[#1A1918] self-start md:self-auto whitespace-nowrap"
              >
                <span>לכל הארכיון</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="space-y-16 md:space-y-24">
            {curatedWorks[0] && (
              <ScrollReveal>
                <VideoPreviewTile
                  item={curatedWorks[0]}
                  index={0}
                  wide
                  onSelect={onSelectItem}
                />
              </ScrollReveal>
            )}

            {curatedWorks.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {curatedWorks.slice(1).map((item, idx) => (
                  <ScrollReveal key={item.id} delay={idx * 0.08}>
                    <VideoPreviewTile
                      item={item}
                      index={idx + 1}
                      onSelect={onSelectItem}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Quiet Editorial Statement Band */}
      <section className="py-24 md:py-32 bg-[#EFECE6] border-y border-[#DED8CE]">
        <div className="cinema-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7A736A]">
                  על הגישה האמנותית
                </p>
                <p className="font-serif-editorial text-xl text-[#1A1918]">
                  {studioProfile.founderName} · {studioProfile.founderTitle}
                </p>
              </div>
              <div className="lg:col-span-8 space-y-8">
                <p className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1A1918] leading-[1.35] text-balance">
                  {studioProfile.bio}
                </p>
                <div className="flex flex-wrap items-center gap-8">
                  <Link
                    to="/studio"
                    className="editorial-link-action text-sm text-[#1A1918]"
                  >
                    <span>אודות הסטודיו</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="editorial-link-action text-sm text-[#6B655E] hover:text-[#1A1918] cursor-pointer"
                  >
                    <span>תיאום פגישה</span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Architectural Table of Contents */}
      <section className="py-24 md:py-32 bg-[#F7F5F0]">
        <div className="cinema-container space-y-12">
          <ScrollReveal>
            <div className="flex items-end justify-between border-b border-[#DED8CE] pb-6">
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-medium text-[#1A1918]">
                מדורי הבית
              </h2>
              <span className="text-xs font-mono text-[#7A736A]" dir="ltr">
                INDEX 01—05
              </span>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[#DED8CE] border-b border-[#DED8CE]">
            {CHAPTER_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center transition-colors hover:bg-[#EFECE6]/60 px-2"
              >
                <span className="md:col-span-1 font-mono text-xs text-[#7A736A] tabular-nums">
                  {item.index}
                </span>
                <span className="md:col-span-5 font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1A1918] group-hover:opacity-70 transition-opacity">
                  {item.title}
                </span>
                <span className="md:col-span-5 text-sm text-[#6B655E]">
                  {item.note}
                </span>
                <span className="md:col-span-1 flex justify-end text-[#1A1918] opacity-40 group-hover:opacity-100 transition-opacity">
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
