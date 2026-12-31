import React from 'react';
import { Cpu, Video, Quote } from 'lucide-react';
import { StudioProfile, Testimonial } from '../types';
import { ScrollReveal, TiltCard3D } from './MotionPrimitives';

interface StudioSectionProps {
  studioProfile: StudioProfile;
  testimonials: Testimonial[];
}

export const StudioSection: React.FC<StudioSectionProps> = ({ studioProfile, testimonials }) => {
  return (
    <section
      id="studio"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10 bg-[#050505]"
      dir="rtl"
    >
      {/* Studio Introduction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-24">
        <ScrollReveal className="flex flex-col justify-center space-y-6">
          <p className="text-xs font-semibold tracking-wider text-[#D4AF37]">
            הפילוסופיה של הסטודיו
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
            {studioProfile.studioName} — בימוי אנושי פוגש בינה מלאכותית.
          </h2>
          <p className="text-neutral-300 text-base leading-relaxed max-w-xl">
            {studioProfile.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-2">
              <Cpu className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-heading font-bold text-white text-lg">מנועי וידאו AI ייעודיים</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                תהליכי אימון ויצירת וידאו מותאמים למותג, עם שליטה מלאה בעקביות דמויות, תאורה ותנועת מצלמה.
              </p>
            </div>
            <div className="space-y-2">
              <Video className="w-5 h-5 text-[#B22222]" />
              <h3 className="font-heading font-bold text-white text-lg">שפה קולנועית אנמורפית</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                הקפדה של בית קולנוע קלאסי — קומפוזיציה, עדשות, עומק שדה, צבע ואווירה בכל פריים ופריים.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Founder / Personal Profile 3D Tilt Card */}
        <ScrollReveal delay={0.12} className="flex">
          <TiltCard3D
            maxTilt={4.5}
            className="w-full rounded-2xl overflow-hidden border border-[#D4AF37]/25 bg-[#0e0e0e] flex flex-col justify-between p-8 sm:p-10 text-center"
          >
            <div className="flex flex-col items-center justify-center flex-grow">
              <div className="relative w-44 h-44 rounded-full overflow-hidden mb-7 border-2 border-[#D4AF37]/50 shadow-2xl">
                <img
                  src={studioProfile.founderPhotoUrl}
                  alt={studioProfile.founderName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-1.5">
                {studioProfile.founderName}
              </h3>
              <p className="text-sm font-medium text-[#D4AF37] mb-5">
                {studioProfile.founderTitle}
              </p>
              <p className="text-neutral-300 text-sm sm:text-base max-w-md leading-relaxed">
                "{studioProfile.slogan}"
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/10 text-xs text-neutral-400">
              {studioProfile.email} · {studioProfile.phone}
            </div>
          </TiltCard3D>
        </ScrollReveal>
      </div>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <ScrollReveal>
          <div
            id="manifesto"
            className="bg-[#0e0e0e] p-8 sm:p-14 rounded-2xl border border-white/10"
          >
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Quote className="w-10 h-10 text-[#B22222] mx-auto" />
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-white leading-snug text-balance">
                "{testimonials[0].quote}"
              </h2>
              <div className="flex items-center justify-center gap-4 pt-2">
                <img
                  src={testimonials[0].avatarUrl}
                  alt={testimonials[0].clientName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/40"
                />
                <div className="text-right">
                  <h4 className="font-heading font-bold text-white text-sm">
                    {testimonials[0].clientName}
                  </h4>
                  <p className="text-xs text-neutral-400">
                    {testimonials[0].clientTitle}, {testimonials[0].company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      )}
    </section>
  );
};
