import React, { useState } from 'react';
import { Users, Film, DollarSign, TrendingUp, Sparkles, UserCheck, Shield } from 'lucide-react';
import { Lead, GalleryItem, StudioProfile, TeamMemberAuthority, AdminRole } from '../../types';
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
  
  // Gallery CMS Modal state
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);

  // Compute metrics
  const totalLeads = leads.length;
  const newLeadsCount = leads.filter(l => l.status === 'New').length;
  const bookedLeadsCount = leads.filter(l => l.status === 'Booked').length;
  const totalGalleryCount = galleryItems.length;

  return (
    <div className="min-h-screen bg-[#070a12] py-10 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* CRM Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#0b0f19] border border-white/10 p-8 rounded-3xl shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ניהול הסטודיו ו-CRM</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
              לוח בקרה ניהולי
            </h1>
            <p className="text-slate-400 text-sm">
              ניהול פניות לקוחות, גלריית יצירות, פרופיל המותג, והרשאות Google וגישת צוות.
            </p>
          </div>

          {/* Navigation tabs */}
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 shrink-0 overflow-x-auto">
            {canManageLeads && (
              <button
                onClick={() => setActiveTab('leads')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'leads'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>פניות לידים ({totalLeads})</span>
                {newLeadsCount > 0 && (
                  <span className="w-5 h-5 bg-slate-950 text-amber-400 text-xs rounded-full flex items-center justify-center font-bold">
                    {newLeadsCount}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setActiveTab('cms')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === 'cms'
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>גלריית יצירות ({totalGalleryCount})</span>
            </button>
            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'profile'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>פרופיל ומותג</span>
              </button>
            )}
            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('roles')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'roles'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>הרשאות ו-Google</span>
              </button>
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">סה״כ פניות</span>
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-white tabular-nums">{totalLeads}</div>
            <p className="text-xs text-amber-400 font-medium">+{newLeadsCount} ממתינות למענה</p>
          </div>

          <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">פרויקטים שנסגרו</span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-white tabular-nums">{bookedLeadsCount}</div>
            <p className="text-xs text-emerald-400 font-medium">בצנרת הפקה פעילה</p>
          </div>

          <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">יצירות בגלריה</span>
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Film className="w-5 h-5" />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-white tabular-nums">{totalGalleryCount}</div>
            <p className="text-xs text-indigo-400 font-medium">מוצגות באתר הראשי</p>
          </div>

          <div className="bg-[#111827] border border-white/10 rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">אחוז המרה</span>
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="font-heading text-3xl font-bold text-white tabular-nums">
              {totalLeads > 0 ? Math.round((bookedLeadsCount / totalLeads) * 100) : 0}%
            </div>
            <p className="text-xs text-purple-400 font-medium">מיחס פנייה לסגירה</p>
          </div>
        </div>

        {/* Tab Content */}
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

        {/* Lead Detail Modal */}
        <LeadDetailModal
          lead={selectedLeadForModal}
          onClose={() => setSelectedLeadId(null)}
          onUpdateStatus={onUpdateLeadStatus}
          onAddNote={onAddNoteToLead}
        />

        {/* Add/Edit Gallery Modal */}
        <AddEditGalleryModal
          isOpen={galleryModalOpen}
          item={editingGalleryItem}
          onClose={() => setGalleryModalOpen(false)}
          onSave={onSaveGalleryItem}
        />
      </div>
    </div>
  );
};
