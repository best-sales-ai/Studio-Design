import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Users,
  Film,
  UserCheck,
  Shield,
  LogOut,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { AdminRole, StudioProfile } from '../../types';

interface CrmNavbarProps {
  studioProfile: StudioProfile;
  userEmail: string;
  currentRole: AdminRole;
  newLeadsCount: number;
  onSignOut: () => void;
}

export const CrmNavbar: React.FC<CrmNavbarProps> = ({
  studioProfile,
  userEmail,
  currentRole,
  newLeadsCount,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const canManageLeads = currentRole === 'Super Admin' || currentRole === 'Studio Producer';
  const isSuperAdmin = currentRole === 'Super Admin';

  const navItems = [
    {
      to: '/crm/leads',
      label: 'פניות ופייפליין',
      icon: Users,
      badge: newLeadsCount > 0 ? newLeadsCount : undefined,
      visible: canManageLeads,
    },
    {
      to: '/crm/gallery',
      label: 'גלריה',
      icon: Film,
      visible: true,
    },
    {
      to: '/crm/profile',
      label: 'פרופיל הסטודיו',
      icon: UserCheck,
      visible: isSuperAdmin,
    },
    {
      to: '/crm/roles',
      label: 'הרשאות וצוות',
      icon: Shield,
      visible: isSuperAdmin,
    },
  ].filter((item) => item.visible);

  return (
    <header
      className="sticky top-0 z-40 h-[72px] px-3 sm:px-6 flex items-center"
      dir="rtl"
    >
      <div className="relative w-full max-w-[1440px] mx-auto h-[58px] px-4 sm:px-6 rounded-full lg-surface-strong lg-sheen flex items-center justify-between gap-4">
        {/* Zone 1: CRM Workspace Brand */}
        <Link
          to={canManageLeads ? '/crm/leads' : '/crm/gallery'}
          className="relative z-10 flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded-full"
        >
          <div className="w-7 h-7 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif-editorial text-lg sm:text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
              {studioProfile.studioName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#D4AF37] uppercase">
              CRM
            </span>
          </div>
        </Link>

        {/* Zone 2: Dedicated CRM Route Navigation */}
        <nav className="relative z-10 hidden lg:flex items-center gap-1 text-[13px] font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isActive
                      ? 'lg-btn-gold font-bold'
                      : 'text-neutral-200 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full font-bold tabular-nums leading-none ${
                          isActive
                            ? 'bg-[#050505]/20 text-[#050505]'
                            : 'bg-[#D4AF37] text-[#050505]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Staff identity & Exit / Sign Out */}
        <div className="relative z-10 hidden md:flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex flex-col items-end leading-tight pl-2 border-l border-white/12">
            <span className="text-[11px] font-mono text-[#D4AF37]" dir="ltr">
              {userEmail}
            </span>
            <span className="text-[10px] text-neutral-400">{currentRole}</span>
          </div>

          <Link
            to="/"
            className="lg-btn-glass flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium text-neutral-100 hover:text-[#D4AF37] whitespace-nowrap"
          >
            <span>חזרה לאתר</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={onSignOut}
            className="lg-btn-crimson flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>התנתק</span>
          </button>
        </div>

        {/* Mobile CRM Menu Button */}
        <div className="relative z-10 flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="תפריט ניהול"
            className="w-10 h-10 rounded-full lg-btn-glass flex items-center justify-center text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile CRM Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[76px] inset-x-3 rounded-3xl lg-surface-strong lg-sheen p-5 space-y-4 z-50">
          <div className="pb-3 border-b border-white/10 text-right space-y-0.5">
            <p className="text-xs font-mono text-[#D4AF37]" dir="ltr">
              {userEmail}
            </p>
            <p className="text-[11px] text-neutral-400">{currentRole}</p>
          </div>

          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                      isActive
                        ? 'lg-btn-gold font-bold'
                        : 'text-neutral-200 hover:bg-white/10'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#050505]/20 font-bold tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="lg-btn-glass flex items-center justify-center gap-1.5 py-3 rounded-full text-xs font-medium text-neutral-100"
            >
              <span>חזרה לאתר</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSignOut();
              }}
              className="lg-btn-crimson flex items-center justify-center gap-1.5 py-3 rounded-full text-xs font-medium cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>התנתק</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
