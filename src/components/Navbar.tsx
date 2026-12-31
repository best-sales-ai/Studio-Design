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
      className="sticky top-0 z-40 h-[72px] px-3 sm:px-6 flex items-center"
      dir="rtl"
    >
      <div className="relative w-full max-w-[1400px] mx-auto h-[56px] px-4 sm:px-6 lg:px-7 rounded-full lg-surface-strong lg-sheen flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="relative z-10 flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded-full"
        >
          {studioProfile.logoUrl && (
            <img
              src={studioProfile.logoUrl}
              alt={studioProfile.studioName}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-[#D4AF37]/55 shadow-[0_0_12px_rgba(212,175,55,0.28)]"
            />
          )}
          <span className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.06em] text-white group-hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            {studioProfile.studioName}
          </span>
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav className="relative z-10 hidden md:flex items-center gap-1 text-[13px] font-medium text-neutral-200">
          {[
            { href: '#acts', label: 'רצף סצנות' },
            { href: '#showreel', label: 'שואוריל' },
            { href: '#gallery', label: 'ארכיון סרטים' },
            { href: '#services', label: 'יכולות' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single liquid gold glass primary action */}
        <div className="relative z-10 hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenBooking}
            className="lg-btn-gold flex items-center gap-2 rounded-full font-bold px-5 py-2 text-[13px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
          >
            <span>הזמן הפקה</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="relative z-10 flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="תפריט ניווט"
            className="w-10 h-10 rounded-full lg-btn-glass flex items-center justify-center text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[74px] inset-x-3 rounded-3xl lg-surface-strong lg-sheen p-5 space-y-4 z-50">
          <nav className="relative z-10 flex flex-col divide-y divide-white/10 text-base font-medium text-neutral-100">
            <a href="#acts" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37] transition-colors">רצף סצנות</a>
            <a href="#showreel" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37] transition-colors">שואוריל</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37] transition-colors">ארכיון סרטים</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37] transition-colors">הסטודיו</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-[#D4AF37] transition-colors">יכולות</a>
          </nav>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="relative z-10 w-full py-3.5 rounded-full lg-btn-gold font-bold text-center text-sm cursor-pointer"
          >
            הזמן הפקה
          </button>
        </div>
      )}
    </header>
  );
};
