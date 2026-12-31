import React, { useState, useMemo } from 'react';
import {
  Users,
  Film,
  DollarSign,
  TrendingUp,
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
  activeTab: 'leads' | 'cms' | 'profile' | 'roles';
  leads: Lead[];
  galleryItems: GalleryItem[];
  studioProfile: StudioProfile;
  teamMembers: TeamMemberAuthority[];
  currentRole: AdminRole;
  onSelectLead: (lead: Lead) => void;
  onOpenLeadNotes?: (leadId: string) => void;
  onDeleteLead: (leadId: string) => void;
  onUpdateLeadStatus: (leadId: string, status: Lead['status']) => void;
  onAddNoteToLead: (leadId: string, noteText: string) => Promise<void> | void;
  onSaveGalleryItem: (item: Omit<GalleryItem, 'id'> | GalleryItem) => Promise<void> | void;
  onDeleteGalleryItem: (itemId: string) => void;
  onToggleGalleryFeatured: (itemId: string) => void;
  onSaveStudioProfile: (profile: StudioProfile) => Promise<void> | void;
  onAddTeamMember: (member: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>) => Promise<void> | void;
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
  activeTab,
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

  return (
    <div
      className="flex-grow bg-transparent text-neutral-100 w-full max-w-[1440px] mx-auto px-3 sm:px-6 py-5 sm:py-6"
      dir="rtl"
    >
      {/* Main Full-Width Executive Glass Canvas */}
      <main className="w-full min-w-0 space-y-6">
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
