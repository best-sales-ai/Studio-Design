import React from 'react';
import { StudioProfile, Testimonial } from '../types';
import { ScrollReveal } from './MotionPrimitives';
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
      className="py-20 md:py-32 bg-[#F7F5F0] text-[#1A1918]"
      dir="rtl"
    >
      <div className="cinema-container space-y-24 md:space-y-36">
        {/* Movement I: Editorial Studio Thesis & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Right 7 Cols: Manifesto & Two Disciplines */}
          <ScrollReveal className="lg:col-span-7 flex flex-col justify-between space-y-14">
            <div className="space-y-6 border-b border-[#DED8CE] pb-12">
              <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                הפילוסופיה של {formatInlineStudioName(studioProfile.studioName)}
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1A1918] tracking-tight leading-[1.06] text-balance">
                בימוי קולנועי אנושי. שפה ויזואלית מדויקת.
              </h1>
              <p className="text-[#4A4641] text-base sm:text-lg leading-relaxed max-w-2xl">
                {studioProfile.bio}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-3">
                <span className="block font-mono text-xs text-[#7A736A] tabular-nums">01</span>
                <h2 className="font-serif-editorial font-normal text-[#1A1918] text-2xl sm:text-3xl">
                  עקביות חומר ותנועה
                </h2>
                <p className="text-[#6B655E] text-sm leading-relaxed">
                  שליטה מדויקת באור, מרקם, טקסטורות קולנועיות ותנועת מצלמה בכל פריים — בהתאמה מלאה לשפת המותג.
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-xs text-[#7A736A] tabular-nums">02</span>
                <h2 className="font-serif-editorial font-normal text-[#1A1918] text-2xl sm:text-3xl">
                  ארכיטקטורה של פילם
                </h2>
                <p className="text-[#6B655E] text-sm leading-relaxed">
                  קצב עריכה מאופק, קומפוזיציה אירופאית נקייה, צבע טבעי ועיצוב סאונד מרחבי.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Left 5 Cols: Founder Monograph Portrait */}
          <ScrollReveal delay={0.08} className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E5DFD5]">
              {safeFounderPhoto ? (
                <img
                  src={safeFounderPhoto}
                  alt={studioProfile.founderName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-[#EFECE6]" />
              )}
            </div>

            <div className="space-y-3 text-right border-b border-[#DED8CE] pb-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A736A]">
                {studioProfile.founderTitle}
              </p>
              <h3 className="font-serif-editorial text-3xl font-normal text-[#1A1918]">
                {studioProfile.founderName}
              </h3>
              <p className="text-[#4A4641] text-sm leading-relaxed">
                "{studioProfile.slogan}"
              </p>
              <div className="pt-2 text-xs text-[#6B655E] flex flex-wrap items-center gap-2">
                <span dir="ltr">{studioProfile.email}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr">{studioProfile.phone}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Movement II: Atelier Contact Sheet Triptych */}
        <ScrollReveal>
          <div className="space-y-10">
            <div className="flex items-end justify-between border-b border-[#DED8CE] pb-5">
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1A1918]">
                מתוך האטלייה והסט
              </h2>
              <span className="font-mono text-xs text-[#7A736A]" dir="ltr">
                TEL AVIV — PARIS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <figure className="md:col-span-5 space-y-3">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#141312]">
                  <img
                    src={realCinemaHero}
                    alt="במת צילום ראשית"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-serif-editorial italic text-xs text-[#6B655E]">
                  Fig. 01 — במה A, מצלמה אנמורפית ותאורה מבוקרת
                </figcaption>
              </figure>

              <figure className="md:col-span-3 md:mt-12 space-y-3">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#141312]">
                  <img
                    src={realFashionStudio}
                    alt="אור טבעי בסט"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-serif-editorial italic text-xs text-[#6B655E]">
                  Fig. 02 — מחקר אור וחומר
                </figcaption>
              </figure>

              <figure className="md:col-span-4 space-y-3">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#141312]">
                  <img
                    src={realColoristSuite}
                    alt="חדר הצבע"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="font-serif-editorial italic text-xs text-[#6B655E]">
                  Fig. 03 — חדר הצבע והגימור הסופי
                </figcaption>
              </figure>
            </div>
          </div>
        </ScrollReveal>

        {/* Movement III: Monumental Editorial Pull Quote */}
        {testimonials.length > 0 && (
          <ScrollReveal>
            <div className="border-y border-[#DED8CE] py-16 md:py-24 px-4">
              <div className="max-w-4xl mx-auto text-center space-y-8">
                <p className="font-serif-editorial text-2xl sm:text-4xl font-normal italic text-[#1A1918] leading-[1.35] text-balance">
                  "{testimonials[0].quote}"
                </p>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <img
                    src={testimonials[0].avatarUrl}
                    alt={testimonials[0].clientName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 object-cover border border-[#DED8CE]"
                  />
                  <div className="text-right">
                    <div className="font-medium text-[#1A1918]">
                      {testimonials[0].clientName}
                    </div>
                    <div className="text-xs text-[#7A736A]">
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
