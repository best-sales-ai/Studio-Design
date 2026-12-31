import React, { useState, useMemo } from 'react';
import {
  Users,
  Film,
  DollarSign,
  TrendingUp,
  UserCheck,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import {
  Lead,
  GalleryItem,
  StudioProfile,
  TeamMemberAuthority,
  AdminRole,
} from '../../types';
import { LeadsTable } from './LeadsTable';
import { GalleryManager } from './GalleryManager';
import { StudioProfileManager } from './StudioProfileManager';
import { RolesManager } from './RolesManager';
import { LeadDetailModal } from './LeadDetailModal';
import { AddEditGalleryModal } from './AddEditGalleryModal';

interface CrmDashboardProps {
  leads: Lead[];
  galleryItems: GalleryItem[];
  studioProfile: StudioProfile;
  teamMembers: TeamMemberAuthority[];
  currentRole: AdminRole;
  onSelectLead: (lead: Lead) => void;
  onOpenLeadNotes?: (leadId: string) => void;
  onDeleteLead: (leadId: string) => void;
  onUpdateLeadStatus: (leadId: string, status: Lead['status']) => void;
  onAddNoteToLead: (leadId: string, noteText: string) => void;
  onSaveGalleryItem: (item: Omit<GalleryItem, 'id'> | GalleryItem) => void;
  onDeleteGalleryItem: (itemId: string) => void;
  onToggleGalleryFeatured: (itemId: string) => void;
  onSaveStudioProfile: (profile: StudioProfile) => void;
  onAddTeamMember: (member: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>) => void;
  onUpdateTeamRole: (memberId: string, role: AdminRole) => void;
  onDeleteTeamMember: (memberId: string) => void;
}

function parseBudgetMidpoint(budget: string): number {
  const nums = budget.match(/[\d,]+/g);
  if (!nums || nums.length === 0) return 0;
  const parsed = nums.map((n) => Number(n.replace(/,/g, ''))).filter((n) => Number.isFinite(n));
  if (parsed.length === 0) return 0;
  if (parsed.length === 1) return parsed[0];
  return (parsed[0] + parsed[1]) / 2;
}

export const CrmDashboard: React.FC<CrmDashboardProps> = ({
  leads,
  galleryItems,
  studioProfile,
  teamMembers,
  currentRole,
  onSelectLead,
  onOpenLeadNotes,
  onDeleteLead,
  onUpdateLeadStatus,
  onAddNoteToLead,
  onSaveGalleryItem,
  onDeleteGalleryItem,
  onToggleGalleryFeatured,
  onSaveStudioProfile,
  onAddTeamMember,
  onUpdateTeamRole,
  onDeleteTeamMember,
}) => {
  const canManageLeads = currentRole === 'Super Admin' || currentRole === 'Studio Producer';
  const isSuperAdmin = currentRole === 'Super Admin';
  const [activeTab, setActiveTab] = useState<'leads' | 'cms' | 'profile' | 'roles'>(
    canManageLeads ? 'leads' : 'cms'
  );
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const selectedLeadForModal = leads.find((l) => l.id === selectedLeadId) ?? null;

  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);

  const metrics = useMemo(() => {
    const totalLeads = leads.length;
    const newLeadsCount = leads.filter((l) => l.status === 'New').length;
    const bookedLeadsCount = leads.filter((l) => l.status === 'Booked').length;
    const activePipelineValue = leads
      .filter((l) => l.status !== 'Archived')
      .reduce((sum, l) => sum + parseBudgetMidpoint(l.budget), 0);
    const featuredCount = galleryItems.filter((g) => g.featured).length;
    const conversionRate =
      totalLeads > 0 ? Math.round((bookedLeadsCount / totalLeads) * 100) : 0;
    return {
      totalLeads,
      newLeadsCount,
      bookedLeadsCount,
      activePipelineValue,
      featuredCount,
      conversionRate,
    };
  }, [leads, galleryItems]);

  const navItems: Array<{
    id: 'leads' | 'cms' | 'profile' | 'roles';
    label: string;
    icon: React.ReactNode;
    badge?: number;
    visible: boolean;
  }> = [
    {
      id: 'leads',
      label: 'פניות ופייפליין',
      icon: <Users className="w-4 h-4" />,
      badge: metrics.newLeadsCount > 0 ? metrics.newLeadsCount : undefined,
      visible: canManageLeads,
    },
    {
      id: 'cms',
      label: 'גלריית יצירות',
      icon: <Film className="w-4 h-4" />,
      visible: true,
    },
    {
      id: 'profile',
      label: 'פרופיל ומותג',
      icon: <UserCheck className="w-4 h-4" />,
      visible: isSuperAdmin,
    },
    {
      id: 'roles',
      label: 'הרשאות וצוות',
      icon: <Shield className="w-4 h-4" />,
      visible: isSuperAdmin,
    },
  ];

  return (
    <div className="flex-grow bg-transparent text-neutral-100 flex flex-col lg:flex-row gap-4 lg:gap-6 p-3 sm:p-5 lg:p-6" dir="rtl">
      {/* Persistent Right-Anchored Liquid Glass Sidebar */}
      <aside className="lg:w-64 shrink-0 rounded-[26px] lg-surface-strong lg-sheen flex flex-col justify-between overflow-hidden lg:self-start lg:sticky lg:top-[88px]">
        <div>
          <div className="px-6 py-6 border-b border-white/10 space-y-1.5">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase" dir="ltr">
              CRM WORKSPACE
            </p>
            <h1 className="font-serif-editorial text-2xl font-bold text-white leading-none">
              {studioProfile.studioName}
            </h1>
            <p className="text-[11px] text-neutral-400">{currentRole}</p>
          </div>

          <nav className="flex lg:flex-col overflow-x-auto scrollbar-none p-2.5 gap-1.5">
            {navItems
              .filter((item) => item.visible)
              .map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-full lg:rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'lg-btn-gold'
                        : 'text-neutral-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold tabular-nums ${
                          isActive
                            ? 'bg-[#050505]/20 text-[#050505]'
                            : 'bg-[#D4AF37] text-[#050505]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="hidden lg:block px-6 py-5 border-t border-white/10 space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] text-neutral-200 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Google Auth פעיל</span>
          </div>
          <p className="text-[10px] text-neutral-400 leading-relaxed">
            גישה מוגבלת לחשבונות מורשים מאומתים בלבד עם חוקי Firestore.
          </p>
        </div>
      </aside>

      {/* Main Executive Glass Canvas */}
      <main className="flex-grow min-w-0 space-y-6">
        {/* Liquid Glass KPI Strip */}
        <div className="relative grid grid-cols-2 xl:grid-cols-4 rounded-[26px] lg-surface lg-sheen divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/10 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span>סה״כ פניות</span>
              <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
            </div>
            <div className="font-serif-editorial text-3xl font-bold text-white tabular-nums">
              {metrics.totalLeads}
            </div>
            <p className="text-[11px] text-[#D4AF37]">
              {metrics.newLeadsCount} ממתינות לטיפול
            </p>
          </div>

          <div className="p-5 sm:p-6 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span>שווי צנרת משוער</span>
              <DollarSign className="w-3.5 h-3.5 text-[#D4AF37]" />
            </div>
            <div className="font-serif-editorial text-3xl font-bold text-white tabular-nums" dir="ltr">
              ${Math.round(metrics.activePipelineValue).toLocaleString('en-US')}
            </div>
            <p className="text-[11px] text-neutral-500">פניות פעילות לא בארכיון</p>
          </div>

          <div className="p-5 sm:p-6 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span>סגירות ואחוז המרה</span>
              <TrendingUp className="w-3.5 h-3.5 text-[#e05252]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif-editorial text-3xl font-bold text-white tabular-nums">
                {metrics.bookedLeadsCount}
              </span>
              <span className="font-mono text-xs text-[#e05252] tabular-nums">
                {metrics.conversionRate}%
              </span>
            </div>
            <p className="text-[11px] text-neutral-500">מיחס פנייה לסגירה</p>
          </div>

          <div className="p-5 sm:p-6 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-neutral-500">
              <span>יצירות בגלריה</span>
              <Film className="w-3.5 h-3.5 text-neutral-300" />
            </div>
            <div className="font-serif-editorial text-3xl font-bold text-white tabular-nums">
              {galleryItems.length}
            </div>
            <p className="text-[11px] text-neutral-500">
              {metrics.featuredCount} מסומנות כמומלצות
            </p>
          </div>
        </div>

        {/* Active Workspace View */}
        {activeTab === 'leads' && canManageLeads && (
          <LeadsTable
            leads={leads}
            onSelectLead={(lead) => {
              setSelectedLeadId(lead.id);
              onSelectLead(lead);
              onOpenLeadNotes?.(lead.id);
            }}
            onDeleteLead={onDeleteLead}
            onUpdateStatus={onUpdateLeadStatus}
          />
        )}

        {activeTab === 'cms' && (
          <GalleryManager
            items={galleryItems}
            onAddNew={() => {
              setEditingGalleryItem(null);
              setGalleryModalOpen(true);
            }}
            onEditItem={(item) => {
              setEditingGalleryItem(item);
              setGalleryModalOpen(true);
            }}
            onDeleteItem={onDeleteGalleryItem}
            onToggleFeatured={onToggleGalleryFeatured}
          />
        )}

        {activeTab === 'profile' && isSuperAdmin && (
          <StudioProfileManager
            profile={studioProfile}
            onSaveProfile={onSaveStudioProfile}
          />
        )}

        {activeTab === 'roles' && isSuperAdmin && (
          <RolesManager
            teamMembers={teamMembers}
            onAddMember={onAddTeamMember}
            onUpdateRole={onUpdateTeamRole}
            onDeleteMember={onDeleteTeamMember}
          />
        )}
      </main>

      {/* Executive Lead Detail Slide-Over Drawer */}
      <LeadDetailModal
        lead={selectedLeadForModal}
        onClose={() => setSelectedLeadId(null)}
        onUpdateStatus={onUpdateLeadStatus}
        onAddNote={onAddNoteToLead}
      />

      {/* Add/Edit Gallery Item Modal */}
      <AddEditGalleryModal
        isOpen={galleryModalOpen}
        item={editingGalleryItem}
        onClose={() => setGalleryModalOpen(false)}
        onSave={onSaveGalleryItem}
      />
    </div>
  );
};
