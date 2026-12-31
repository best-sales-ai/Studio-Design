import React from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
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
      className="sticky top-0 z-40 bg-[#050505]/95 border-b border-white/10"
      dir="rtl"
    >
      <div className="cinema-container h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
        >
          {studioProfile.logoUrl && (
            <img
              src={studioProfile.logoUrl}
              alt={studioProfile.studioName}
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-cover border border-[#D4AF37]/50"
            />
          )}
          <span className="font-serif-editorial text-2xl font-bold tracking-[0.06em] text-white group-hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            {studioProfile.studioName}
          </span>
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav className="hidden md:flex items-center gap-10 text-[13px] font-medium text-neutral-300">
          <a
            href="#acts"
            className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
          >
            רצף סצנות
          </a>
          <a
            href="#showreel"
            className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
          >
            שואוריל
          </a>
          <a
            href="#gallery"
            className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
          >
            ארכיון סרטים
          </a>
          <a
            href="#services"
            className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
          >
            יכולות
          </a>
        </nav>

        {/* Zone 3: Single sharp architectural primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2.5 bg-[#D4AF37] hover:bg-[#e5c455] text-[#050505] font-bold px-6 py-2.5 transition-colors duration-150 text-[13px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <span>הזמן הפקה</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="תפריט ניווט"
            className="w-11 h-11 flex items-center justify-center text-white border border-white/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#050505] border-t border-white/10 px-6 py-6 space-y-5">
          <nav className="flex flex-col divide-y divide-white/10 text-base font-medium text-neutral-200">
            <a href="#acts" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37]">רצף סצנות</a>
            <a href="#showreel" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37]">שואוריל</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37]">ארכיון סרטים</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37]">הסטודיו</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37]">יכולות</a>
          </nav>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3.5 bg-[#D4AF37] text-[#050505] font-bold text-center text-sm"
          >
            הזמן הפקה
          </button>
        </div>
      )}
    </header>
  );
};
