import React from 'react';
import { StudioProfile, Testimonial } from '../types';
import {
  ScrollReveal,
  StaggeredGroup,
  StaggeredItem,
  ParallaxMediaFrame,
} from './MotionPrimitives';
import { formatInlineStudioName } from './StudioWordmark';
import { sanitizeBrandImageSrc, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH } from '../utils/url';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';

interface StudioSectionProps {
  studioProfile: StudioProfile;
  testimonials: Testimonial[];
}

export const StudioSection: React.FC<StudioSectionProps> = ({ studioProfile, testimonials }) => {
  const safeFounderPhoto = sanitizeBrandImageSrc(
    studioProfile.founderPhotoUrl,
    '',
    MAX_FOUNDER_PHOTO_DATA_URL_LENGTH
  );

  return (
    <section
      id="studio"
      className="py-16 md:py-24 bg-[#F5F2EC] text-[#111110]"
      dir="rtl"
    >
      <div className="cinema-container space-y-16 md:space-y-24">
        {/* Movement I: 12-Column Editorial Studio Thesis & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Right 7 Cols: Manifesto & Two Disciplines */}
          <ScrollReveal className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-5 border-b border-[#D9D2C6] pb-10">
              <p className="type-kicker">
                הפילוסופיה של {formatInlineStudioName(studioProfile.studioName)}
              </p>
              <h1 className="font-serif-editorial type-display-hero font-normal text-[#111110] text-balance">
                בימוי קולנועי אנושי. שפה ויזואלית מדויקת.
              </h1>
              <p className="text-[#34312D] text-base sm:text-lg leading-relaxed max-w-2xl">
                {studioProfile.bio}
              </p>
            </div>

            <StaggeredGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              <StaggeredItem>
                <div className="editorial-depth-card p-6 space-y-3 h-full">
                  <span className="block font-mono text-xs font-medium text-[#5E4534] tabular-nums">01</span>
                  <h2 className="font-serif-editorial font-normal text-[#111110] text-2xl">
                    עקביות חומר ותנועה
                  </h2>
                  <p className="text-[#34312D] text-sm leading-relaxed">
                    שליטה מדויקת באור, מרקם, טקסטורות קולנועיות ותנועת מצלמה בכל פריים — בהתאמה מלאה לשפת המותג.
                  </p>
                </div>
              </StaggeredItem>

              <StaggeredItem>
                <div className="editorial-depth-card p-6 space-y-3 h-full">
                  <span className="block font-mono text-xs font-medium text-[#5E4534] tabular-nums">02</span>
                  <h2 className="font-serif-editorial font-normal text-[#111110] text-2xl">
                    ארכיטקטורה של פילם
                  </h2>
                  <p className="text-[#34312D] text-sm leading-relaxed">
                    קצב עריכה מאופק, קומפוזיציה אירופאית נקייה, צבע טבעי ועיצוב סאונד מרחבי.
                  </p>
                </div>
              </StaggeredItem>
            </StaggeredGroup>
          </ScrollReveal>

          {/* Left 5 Cols: Founder Monograph Portrait */}
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <div className="editorial-depth-card p-5 sm:p-6 space-y-5">
              <ParallaxMediaFrame className="relative aspect-[4/5] w-full bg-[#E2DBD0] editorial-depth-media" range={10}>
                {safeFounderPhoto ? (
                  <img
                    src={safeFounderPhoto}
                    alt={studioProfile.founderName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-[#ECE7DE]" />
                )}
              </ParallaxMediaFrame>

              <div className="space-y-2.5 text-right pt-1">
                <p className="type-kicker">{studioProfile.founderTitle}</p>
                <h3 className="font-serif-editorial text-3xl font-normal text-[#111110]">
                  {studioProfile.founderName}
                </h3>
                <p className="text-[#34312D] text-sm leading-relaxed">
                  "{studioProfile.slogan}"
                </p>
                <div className="pt-3 border-t border-[#D9D2C6] text-xs text-[#5A544C] flex flex-wrap items-center gap-2">
                  <span dir="ltr">{studioProfile.email}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr">{studioProfile.phone}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Movement II: Atelier Contact Sheet Triptych */}
        <ScrollReveal>
          <div className="space-y-8">
            <div className="flex items-end justify-between border-b border-[#D9D2C6] pb-5">
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#111110]">
                מתוך האטלייה והסט
              </h2>
              <span className="font-mono text-xs font-medium text-[#5E4534]" dir="ltr">
                TEL AVIV — PARIS
              </span>
            </div>

            <StaggeredGroup className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              <StaggeredItem className="md:col-span-5">
                <figure className="editorial-depth-card p-4 space-y-3">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#121110] editorial-depth-media">
                    <img
                      src={realCinemaHero}
                      alt="במת צילום ראשית"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="font-serif-editorial italic text-xs text-[#5A544C]">
                    Fig. 01 — במה A, מצלמה אנמורפית ותאורה מבוקרת
                  </figcaption>
                </figure>
              </StaggeredItem>

              <StaggeredItem className="md:col-span-3 md:mt-6">
                <figure className="editorial-depth-card p-4 space-y-3">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#121110] editorial-depth-media">
                    <img
                      src={realFashionStudio}
                      alt="אור טבעי בסט"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="font-serif-editorial italic text-xs text-[#5A544C]">
                    Fig. 02 — מחקר אור וחומר
                  </figcaption>
                </figure>
              </StaggeredItem>

              <StaggeredItem className="md:col-span-4">
                <figure className="editorial-depth-card p-4 space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#121110] editorial-depth-media">
                    <img
                      src={realColoristSuite}
                      alt="חדר הצבע"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="font-serif-editorial italic text-xs text-[#5A544C]">
                    Fig. 03 — חדר הצבע והגימור הסופי
                  </figcaption>
                </figure>
              </StaggeredItem>
            </StaggeredGroup>
          </div>
        </ScrollReveal>

        {/* Movement III: Monumental Editorial Pull Quote */}
        {testimonials.length > 0 && (
          <ScrollReveal>
            <div className="editorial-depth-card py-12 md:py-16 px-6 sm:px-12">
              <div className="max-w-4xl mx-auto text-center space-y-7">
                <p className="font-serif-editorial text-2xl sm:text-4xl font-normal italic text-[#111110] leading-[1.35] text-balance">
                  "{testimonials[0].quote}"
                </p>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <img
                    src={testimonials[0].avatarUrl}
                    alt={testimonials[0].clientName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 object-cover border border-[#D9D2C6]"
                  />
                  <div className="text-right">
                    <div className="font-medium text-[#111110]">
                      {testimonials[0].clientName}
                    </div>
                    <div className="text-xs text-[#5A544C]">
                      {testimonials[0].clientTitle} · {testimonials[0].company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
