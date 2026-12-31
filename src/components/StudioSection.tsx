import React from 'react';
import { Sparkles, Cpu, Video, Quote } from 'lucide-react';
import { StudioProfile, Testimonial } from '../types';

interface StudioSectionProps {
  studioProfile: StudioProfile;
  testimonials: Testimonial[];
}

export const StudioSection: React.FC<StudioSectionProps> = ({ studioProfile, testimonials }) => {
  return (
    <section id="studio" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10" dir="rtl">
      {/* Studio Introduction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>הפילוסופיה של הסטודיו</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            {studioProfile.studioName} — יוצרים יצירות מופת ויזואליות.
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            {studioProfile.bio}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <Cpu className="w-6 h-6 text-amber-400" />
              <h3 className="font-heading font-bold text-white text-lg">במת מסכי LED</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                סביבות Unreal Engine בזמן אמת המאפשרות אפקטים מיוחדים במצלמה ותאורה ללא השהיה.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <Video className="w-6 h-6 text-indigo-400" />
              <h3 className="font-heading font-bold text-white text-lg">חבילת ARRI Anamorphic</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                זכוכית אופטית מותאמת וחיישני פורמט גדול הלוכדים חמימות אורגנית מושלמת.
              </p>
            </div>
          </div>
        </div>

        {/* Founder / Personal Profile Card */}
        <div className="relative">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl group bg-[#111827] flex flex-col items-center justify-center p-8 text-center">
            <div className="relative w-36 h-36 rounded-full overflow-hidden mb-6 border-4 border-amber-500/30 shadow-2xl group-hover:scale-105 transition-transform">
              <img
                src={studioProfile.founderPhotoUrl}
                alt={studioProfile.founderName}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white mb-1">
              {studioProfile.founderName}
            </h3>
            <p className="text-sm font-semibold text-amber-400 mb-3">
              {studioProfile.founderTitle}
            </p>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              "{studioProfile.slogan}"
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <div id="manifesto" className="bg-gradient-to-r from-amber-500/10 via-indigo-600/10 to-transparent p-8 sm:p-12 rounded-3xl border border-white/10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Quote className="w-12 h-12 text-amber-400 mx-auto opacity-80" />
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
              "{testimonials[0].quote}"
            </h2>
            <div className="flex items-center justify-center gap-4 pt-2">
              <img
                src={testimonials[0].avatarUrl}
                alt={testimonials[0].clientName}
                className="w-12 h-12 rounded-full object-cover border border-amber-500/30"
              />
              <div className="text-right">
                <h4 className="font-heading font-bold text-white text-sm">{testimonials[0].clientName}</h4>
                <p className="text-xs text-slate-400">{testimonials[0].clientTitle}, {testimonials[0].company}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
