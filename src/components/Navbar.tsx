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
      } z-40 h-20 transition-colors duration-300 ${
        isLightOverVideo
          ? 'bg-transparent border-b border-[#F7F5F0]/15'
          : 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DED8CE]'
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
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-normal tracking-wide">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `py-1 border-b transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isLightOverVideo
                    ? isActive
                      ? 'border-[#F7F5F0] text-[#F7F5F0] font-medium'
                      : 'border-transparent text-[#F7F5F0]/80 hover:text-[#F7F5F0] hover:border-[#F7F5F0]/50'
                    : isActive
                      ? 'border-[#1A1918] text-[#1A1918] font-medium'
                      : 'border-transparent text-[#6B655E] hover:text-[#1A1918] hover:border-[#1A1918]/40'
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
            className={`editorial-link-action text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current ${
              isLightOverVideo ? 'text-[#F7F5F0]' : 'text-[#1A1918]'
            }`}
          >
            <span>הזמן הפקה</span>
            <ArrowLeft className="w-3.5 h-3.5" />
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
                ? 'border-[#F7F5F0]/35 text-[#F7F5F0] hover:bg-[#F7F5F0]/10'
                : 'border-[#DED8CE] text-[#1A1918] hover:bg-[#EFECE6]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Editorial Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 inset-x-0 bg-[#F7F5F0] border-b border-[#DED8CE] px-6 py-8 space-y-6 z-50">
          <nav className="flex flex-col divide-y divide-[#DED8CE] text-base font-normal text-[#1A1918]">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-3.5 transition-opacity ${isActive ? 'font-medium' : 'text-[#6B655E] hover:text-[#1A1918]'}`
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
                  `py-3.5 transition-opacity ${isActive ? 'font-medium' : 'text-[#6B655E] hover:text-[#1A1918]'}`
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
