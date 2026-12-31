import React from 'react';
import { StudioProfile, Testimonial } from '../types';
import { ScrollReveal, TiltCard3D } from './MotionPrimitives';
import { formatInlineStudioName } from './StudioWordmark';
import { sanitizeBrandImageSrc, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH } from '../utils/url';

interface StudioSectionProps {
  studioProfile: StudioProfile;
  testimonials: Testimonial[];
}

export const StudioSection: React.FC<StudioSectionProps> = ({ studioProfile, testimonials }) => {
  return (
    <section
      id="studio"
      className="py-24 md:py-36 bg-transparent border-t border-white/10"
      dir="rtl"
    >
      <div className="cinema-container space-y-24">
        {/* Strict 12-Column Director's Cut Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Right 7 Cols: Studio Manifesto & Two Disciplines */}
          <ScrollReveal className="lg:col-span-7 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF37]">
                הפילוסופיה של {formatInlineStudioName(studioProfile.studioName)}
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] text-balance">
                בימוי קולנועי אנושי. כוח בלתי מוגבל של בינה מלאכותית.
              </h2>
              <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {studioProfile.bio}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 border-t border-white/10">
              <div className="space-y-3">
                <span className="block font-mono text-xs text-[#D4AF37] tabular-nums">01</span>
                <h3 className="font-heading font-bold text-white text-xl">
                  מנועי וידאו AI ייעודיים
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  שליטה מדויקת בעקביות דמויות, טקסטורות, פיזיקת אור ותנועת מצלמה בכל שוט — ללא התפשרות של כלים גנריים.
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-xs text-[#e05252] tabular-nums">02</span>
                <h3 className="font-heading font-bold text-white text-xl">
                  חוקי קולנוע IMAX
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  עקרונות הבימוי הקלאסיים — קצב עריכה, עומק שדה, קומפוזיציה, צבע וסאונד דרמטי — מוטמעים בכל פריים ופריים.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Left 5 Cols: Full-Bleed Architectural Founder Portrait */}
          <ScrollReveal delay={0.1} className="lg:col-span-5 flex">
            <TiltCard3D
              maxTilt={3.5}
              className="w-full p-2.5 rounded-[28px] lg-surface lg-sheen flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-black">
                {sanitizeBrandImageSrc(studioProfile.founderPhotoUrl, '', MAX_FOUNDER_PHOTO_DATA_URL_LENGTH) ? (
                  <img
                    src={sanitizeBrandImageSrc(studioProfile.founderPhotoUrl, '', MAX_FOUNDER_PHOTO_DATA_URL_LENGTH)}
                    alt={studioProfile.founderName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#16141a] via-[#0b0b10] to-[#1a1111]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>

              <div className="p-6 space-y-3 text-right -mt-12 relative z-10">
                <p className="text-xs font-semibold text-[#D4AF37]">
                  {studioProfile.founderTitle}
                </p>
                <h3 className="font-serif-editorial text-3xl font-bold text-white">
                  {studioProfile.founderName}
                </h3>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  "{studioProfile.slogan}"
                </p>
                <div className="pt-4 border-t border-white/10 text-xs text-neutral-400 flex flex-wrap items-center gap-2">
                  <span dir="ltr">{studioProfile.email}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr">{studioProfile.phone}</span>
                </div>
              </div>
            </TiltCard3D>
          </ScrollReveal>
        </div>

        {/* Monumental Full-Width Hairline Quote Band */}
        {testimonials.length > 0 && (
          <ScrollReveal>
            <div className="relative rounded-[32px] lg-surface lg-sheen px-8 py-16 md:px-14 md:py-24 overflow-hidden">
              <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
                <p className="font-serif-editorial text-2xl sm:text-4xl lg:text-[2.75rem] font-medium text-white leading-[1.28] text-balance">
                  "{testimonials[0].quote}"
                </p>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <img
                    src={testimonials[0].avatarUrl}
                    alt={testimonials[0].clientName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/55"
                  />
                  <div className="text-right">
                    <div className="font-heading font-bold text-white">
                      {testimonials[0].clientName}
                    </div>
                    <div className="text-xs text-neutral-400">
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
