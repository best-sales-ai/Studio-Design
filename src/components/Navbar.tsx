import React from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { StudioProfile } from '../types';

interface NavbarProps {
  studioProfile: StudioProfile;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  studioProfile,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header
      className="sticky top-0 z-40 bg-[#050505]/95 border-b border-white/10 transition-colors duration-200"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          {studioProfile.logoUrl && (
            <img
              src={studioProfile.logoUrl}
              alt={studioProfile.studioName}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/40"
            />
          )}
          <span className="font-heading text-xl font-bold tracking-wider text-white whitespace-nowrap shrink-0">
            {studioProfile.studioName}
          </span>
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
          <a href="#showreel" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            שואוריל
          </a>
          <a href="#ai-lab" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            מעבדת AI
          </a>
          <a href="#gallery" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            גלריה
          </a>
          <a href="#studio" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            הסטודיו
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#e1c158] text-black font-bold px-5 py-2.5 rounded-xl transition-colors text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>הזמן הפקה</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="תפריט ניווט"
            className="p-2.5 rounded-xl bg-white/5 text-white border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#050505] border-b border-white/10 px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3 text-base font-medium text-neutral-300">
            <a href="#showreel" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#D4AF37]">שואוריל</a>
            <a href="#ai-lab" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#D4AF37]">מעבדת AI</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#D4AF37]">גלריה</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#D4AF37]">הסטודיו</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#D4AF37]">שירותים</a>
          </nav>
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#D4AF37] text-black font-bold rounded-xl text-center"
            >
              הזמן הפקה
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
