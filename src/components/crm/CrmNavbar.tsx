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
      className="sticky top-0 z-40 w-full lg-surface-strong border-x-0 border-t-0 border-b border-white/12"
      dir="rtl"
    >
      <div className="w-full max-w-[1440px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Zone 1: Dedicated CRM Console Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={canManageLeads ? '/crm/leads' : '/crm/gallery'}
            className="flex items-center gap-2.5 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded-lg"
          >
            <div className="w-8 h-8 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#D4AF37] uppercase" dir="ltr">
                CRM CONSOLE
              </span>
              <span className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors mt-0.5">
                {studioProfile.studioName}
              </span>
            </div>
          </Link>

          <span className="hidden sm:block h-6 w-px bg-white/12" aria-hidden="true" />

          {/* Zone 2: CRM Sub-page Navigation */}
          <nav
            aria-label="ניווט מערכת ניהול"
            className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-[13px] font-medium"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#050505] font-bold shadow-sm'
                        : 'text-neutral-300 hover:text-white hover:bg-white/[0.08]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                      {item.badge !== undefined && (
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded font-bold tabular-nums leading-none ${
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
        </div>

        {/* Zone 3: Staff identity & Exit / Sign Out */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div className="hidden xl:flex flex-col items-end leading-tight pl-3 border-l border-white/12">
            <span className="text-[11px] font-mono text-[#D4AF37]" dir="ltr">
              {userEmail}
            </span>
            <span className="text-[10px] text-neutral-400">{currentRole}</span>
          </div>

          <Link
            to="/"
            className="lg-btn-glass flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-neutral-100 hover:text-[#D4AF37] whitespace-nowrap"
          >
            <span>חזרה לאתר</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={onSignOut}
            className="lg-btn-crimson flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>התנתק</span>
          </button>
        </div>

        {/* Mobile CRM Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="תפריט ניהול"
            className="w-9 h-9 rounded-lg lg-btn-glass flex items-center justify-center text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Tablet Compact Navigation Strip */}
      <div className="hidden md:flex lg:hidden border-t border-white/10 px-4 py-2 items-center gap-1.5 overflow-x-auto scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#050505] font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/[0.08]'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#050505]/20 font-bold tabular-nums leading-none">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Mobile CRM Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#07070b]/95 backdrop-blur-2xl p-4 space-y-4">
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
                    `flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#050505] font-bold'
                        : 'text-neutral-200 hover:bg-white/10'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#050505]/20 font-bold tabular-nums">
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
              className="lg-btn-glass flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium text-neutral-100"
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
              className="lg-btn-crimson flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium cursor-pointer"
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
