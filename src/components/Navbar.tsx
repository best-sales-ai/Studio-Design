import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { StudioProfile } from '../types';
import { StudioWordmark } from './StudioWordmark';

interface NavbarProps {
  studioProfile: StudioProfile;
  onOpenBooking: () => void;
  overlayHero?: boolean;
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
  overlayHero = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightOverVideo = overlayHero && !scrolled && !mobileMenuOpen;

  return (
    <header
      className={`${
        overlayHero ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 h-20 transition-all duration-300 ${
        isLightOverVideo
          ? 'bg-gradient-to-b from-[#121110]/80 via-[#121110]/40 to-transparent border-b border-[#FCFBF8]/20'
          : 'bg-[#F5F2EC]/94 backdrop-blur-md border-b border-[#D9D2C6] editorial-depth-bar'
      }`}
      dir="rtl"
    >
      <div className="cinema-container h-full flex items-center justify-between gap-8">
        {/* Zone 1: Minimal Two-Line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="shrink-0 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
        >
          <StudioWordmark
            name={studioProfile.studioName}
            size="navbar"
            tone={isLightOverVideo ? 'light' : 'dark'}
          />
        </Link>

        {/* Zone 2: Discreet Single-Line Editorial Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-wide">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `py-1 border-b-2 transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isLightOverVideo
                    ? isActive
                      ? 'border-[#FCFBF8] text-[#FCFBF8] font-semibold drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]'
                      : 'border-transparent text-[#FCFBF8]/85 hover:text-[#FCFBF8] hover:border-[#FCFBF8]/60 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]'
                    : isActive
                      ? 'border-[#5E4534] text-[#111110]'
                      : 'border-transparent text-[#5A544C] hover:text-[#111110] hover:border-[#5E4534]/50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Discreet Text-Based Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className={`group text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current ${
              isLightOverVideo
                ? 'editorial-link-action-light text-[#FCFBF8] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]'
                : 'editorial-link-action text-[#111110]'
            }`}
          >
            <span>הזמן הפקה</span>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="תפריט ניווט"
            className={`w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
              isLightOverVideo
                ? 'border-[#FCFBF8]/35 text-[#FCFBF8] hover:bg-[#FCFBF8]/10'
                : 'border-[#D9D2C6] bg-[#FCFBF8] text-[#111110] hover:bg-[#ECE7DE]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Editorial Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 inset-x-0 bg-[#F5F2EC] border-b border-[#D9D2C6] editorial-depth-modal px-6 py-8 space-y-6 z-50">
          <nav className="flex flex-col divide-y divide-[#D9D2C6] text-base font-medium text-[#111110]">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-3.5 transition-colors ${isActive ? 'text-[#5E4534]' : 'text-[#34312D] hover:text-[#111110]'}`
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
                  `py-3.5 transition-colors ${isActive ? 'text-[#5E4534]' : 'text-[#34312D] hover:text-[#111110]'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3.5 editorial-btn-primary text-xs font-medium tracking-wider cursor-pointer"
          >
            הזמן הפקה
          </button>
        </div>
      )}
    </header>
  );
};
