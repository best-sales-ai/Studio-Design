import React from 'react';
import { Play, ArrowLeft, Sparkles, Award, Video, ShieldCheck } from 'lucide-react';
import { StudioProfile } from '../types';

interface HeroProps {
  studioProfile: StudioProfile;
  onExploreGallery: () => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ studioProfile, onExploreGallery, onOpenBooking }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8" dir="rtl">
      {/* Background cinematic atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f19]/40 via-[#0b0f19]/80 to-[#0b0f19] z-10" />
        <img
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000&auto=format&fit=crop"
          alt="רקע הפקה קולנועית"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none z-10" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[250px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-amber-400 text-xs sm:text-sm font-medium tracking-wide">
          <Sparkles className="w-4 h-4" />
          <span>{studioProfile.studioName} — סטודיו הפקות וידאו ואמנות קולנועית</span>
        </div>

        {/* Main Title / Slogan */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.12]">
          {studioProfile.slogan}
        </h1>

        {/* Subtitle / Bio */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed">
          {studioProfile.bio}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onExploreGallery}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-1 text-base group"
          >
            <Play className="w-5 h-5 fill-slate-950 group-hover:scale-110 transition-transform" />
            <span>צפה בגלריית יצירות</span>
          </button>

          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl border border-white/15 backdrop-blur-md transition-all transform hover:-translate-y-1 text-base"
          >
            <span>הזמן הפקת פרויקט</span>
            <ArrowLeft className="w-5 h-5 text-amber-400" />
          </button>
        </div>

        {/* Studio Highlights Bar */}
        <div className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 text-right">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-2xl sm:text-3xl tabular-nums">
              <Award className="w-6 h-6 text-amber-400" />
              <span>24+</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">פרסים בינלאומיים</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-heading font-bold text-2xl sm:text-3xl tabular-nums">
              <Video className="w-5 h-5 text-indigo-400" />
              <span>180+</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">סרטים מסחריים ואמנותיים</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-heading font-bold text-2xl sm:text-3xl tabular-nums">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>100%</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">דיוק אולפן וירטואלי</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-heading font-bold text-2xl sm:text-3xl tabular-nums">
              <span className="text-amber-400">4K/8K</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">תוצרי מאסטר עיליים</p>
          </div>
        </div>
      </div>
    </section>
  );
};
