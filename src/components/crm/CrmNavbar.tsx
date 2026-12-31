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
} from 'lucide-react';
import { AdminRole, StudioProfile } from '../../types';
import { StudioWordmark } from '../StudioWordmark';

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
      className="sticky top-0 z-40 w-full bg-[#FCFBF8]/95 backdrop-blur-md border-b border-[#D9D2C6] editorial-depth-bar"
      dir="rtl"
    >
      <div className="w-full max-w-[1380px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Zone 1: Minimal Console Wordmark */}
        <div className="flex items-center gap-4 shrink-0">
          <Link
            to={canManageLeads ? '/crm/leads' : '/crm/gallery'}
            className="flex items-center gap-3 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5E4534]"
          >
            <div className="flex flex-col items-start leading-none">
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#5E4534] uppercase" dir="ltr">
                CRM CONSOLE
              </span>
              <StudioWordmark name={studioProfile.studioName} size="crm" tone="dark" className="mt-0.5" />
            </div>
          </Link>

          <span className="hidden sm:block h-6 w-px bg-[#D9D2C6]" aria-hidden="true" />

          {/* Zone 2: Sub-page Navigation */}
          <nav
            aria-label="ניווט מערכת ניהול"
            className="hidden lg:flex items-center gap-1 text-[13px] font-normal"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3.5 py-2 whitespace-nowrap shrink-0 border-b-2 transition-all duration-150 ${
                      isActive
                        ? 'border-[#5E4534] text-[#111110] font-medium'
                        : 'border-transparent text-[#5A544C] hover:text-[#111110] hover:border-[#D9D2C6]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#5E4534]' : ''}`} />
                      <span>{item.label}</span>
                      {item.badge !== undefined && (
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 tabular-nums leading-none border ${
                            isActive
                              ? 'bg-[#5E4534] text-[#FCFBF8] border-[#5E4534]'
                              : 'bg-[#ECE7DE] text-[#111110] border-[#D9D2C6]'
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
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <div className="hidden xl:flex flex-col items-end leading-tight pl-4 border-l border-[#D9D2C6]">
            <span className="text-[11px] font-mono text-[#111110]" dir="ltr">
              {userEmail}
            </span>
            <span className="text-[10px] text-[#5A544C]">{currentRole}</span>
          </div>

          <Link
            to="/"
            className="editorial-link-action flex items-center gap-1.5 text-xs font-medium text-[#111110] whitespace-nowrap"
          >
            <span>חזרה לאתר</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={onSignOut}
            className="editorial-btn-secondary flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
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
            className="w-9 h-9 border border-[#D9D2C6] bg-[#FCFBF8] flex items-center justify-center text-[#111110] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Tablet Compact Navigation Strip */}
      <div className="hidden md:flex lg:hidden border-t border-[#D9D2C6] px-4 py-2 items-center gap-1.5 overflow-x-auto scrollbar-none bg-[#ECE7DE]/60">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3.5 py-1.5 text-xs whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#5E4534] text-[#FCFBF8] font-medium'
                    : 'text-[#5A544C] hover:text-[#111110] hover:bg-[#ECE7DE]'
                }`
              }
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[#ECE7DE] text-[#111110] border border-[#D9D2C6] tabular-nums leading-none">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Mobile CRM Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D9D2C6] bg-[#FCFBF8] editorial-depth-modal p-4 space-y-4">
          <div className="pb-3 border-b border-[#D9D2C6] text-right space-y-0.5">
            <p className="text-xs font-mono text-[#111110]" dir="ltr">
              {userEmail}
            </p>
            <p className="text-[11px] text-[#5A544C]">{currentRole}</p>
          </div>

          <nav className="flex flex-col divide-y divide-[#D9D2C6]">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-2 py-3 text-sm transition-all ${
                      isActive
                        ? 'text-[#5E4534] font-medium'
                        : 'text-[#5A544C] hover:text-[#111110]'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-[#ECE7DE] text-[#111110] border border-[#D9D2C6] tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#D9D2C6]">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="editorial-btn-secondary flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium"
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
              className="editorial-btn-primary flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium cursor-pointer"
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
