import React from 'react';
import { Film, Calendar, Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0b0f19]/90 border-b border-white/10 transition-all duration-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {studioProfile.logoUrl ? (
            <img src={studioProfile.logoUrl} alt="Logo" className="w-10 h-10 rounded-xl object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-indigo-600 p-[1px] flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0b0f19] rounded-[11px] flex items-center justify-center">
                <Film className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
          )}
          <div>
            <span className="font-heading text-lg sm:text-xl font-bold tracking-wider text-white">
              {studioProfile.studioName}
            </span>
            <span className="block text-[10px] tracking-widest text-slate-400 uppercase font-medium">
              סטודיו להפקות וידאו קולנועיות
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#gallery" className="hover:text-amber-400 transition-colors">
            גלריית יצירות
          </a>
          <a href="#studio" className="hover:text-amber-400 transition-colors">
            הסטודיו שלנו
          </a>
          <a href="#services" className="hover:text-amber-400 transition-colors">
            שירותי הפקה
          </a>
          <a href="#manifesto" className="hover:text-amber-400 transition-colors">
            חזון ופרסים
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 text-sm"
          >
            <Calendar className="w-4 h-4" />
            <span>הזמן הפקה / פרויקט</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/5 text-white border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b0f19] border-b border-white/10 px-6 py-6 space-y-4 shadow-2xl">
          <nav className="flex flex-col space-y-3 text-base font-medium text-slate-300">
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400">גלריית יצירות</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400">הסטודיו שלנו</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400">שירותי הפקה</a>
            <a href="#manifesto" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400">חזון ופרסים</a>
          </nav>
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-3 bg-amber-500 text-slate-950 font-semibold rounded-xl text-center"
            >
              הזמן הפקה / פרויקט
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
