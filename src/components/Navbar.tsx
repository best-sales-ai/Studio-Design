import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { StudioProfile } from '../types';
import { StudioWordmark, formatInlineStudioName } from './StudioWordmark';
import { sanitizeBrandImageSrc, MAX_LOGO_DATA_URL_LENGTH } from '../utils/url';

interface NavbarProps {
  studioProfile: StudioProfile;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { to: '/scenes', label: 'סצנות' },
  { to: '/showreel', label: 'שואוריל' },
  { to: '/gallery', label: 'ארכיון' },
  { to: '/studio', label: 'הסטודיו' },
  { to: '/services', label: 'יכולות' },
];

export const Navbar: React.FC<NavbarProps> = ({
  studioProfile,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const safeLogoUrl = sanitizeBrandImageSrc(studioProfile.logoUrl, '', MAX_LOGO_DATA_URL_LENGTH);

  return (
    <header
      className="sticky top-0 z-40 h-[72px] px-3 sm:px-6 flex items-center"
      dir="rtl"
    >
      <div className="relative w-full max-w-[1400px] mx-auto h-[56px] px-4 sm:px-6 lg:px-7 rounded-full lg-surface-strong lg-sheen flex items-center justify-between gap-6">
        {/* Zone 1: Centered Two-Line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="relative z-10 flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded-full"
        >
          {safeLogoUrl && (
            <img
              src={safeLogoUrl}
              alt={formatInlineStudioName(studioProfile.studioName)}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]/55 shadow-[0_0_12px_rgba(212,175,55,0.28)]"
            />
          )}
          <StudioWordmark name={studioProfile.studioName} size="navbar" />
        </Link>

        {/* Zone 2: Clean single-line multi-page navigation */}
        <nav className="relative z-10 hidden md:flex items-center gap-1 text-[13px] font-medium">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white/15 text-[#D4AF37] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                    : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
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
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-3 transition-colors ${isActive ? 'text-[#D4AF37] font-bold' : 'hover:text-[#D4AF37]'}`
              }
            >
              עמוד הבית
            </NavLink>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3 transition-colors ${isActive ? 'text-[#D4AF37] font-bold' : 'hover:text-[#D4AF37]'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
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
