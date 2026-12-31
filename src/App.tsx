import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowreelStage } from './components/ShowreelStage';
import { ActionScrollStory } from './components/ActionScrollStory';
import { GallerySection } from './components/GallerySection';
import { GalleryModal } from './components/GalleryModal';
import { StudioSection } from './components/StudioSection';
import { ServicesSection } from './components/ServicesSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { CookieBanner } from './components/CookieBanner';
import { PrivacyModal } from './components/PrivacyModal';
import { AdminLogin } from './components/crm/AdminLogin';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { ScrollProgressRail, EditorialMarquee } from './components/MotionPrimitives';
import { GalleryItem, Lead, StudioProfile, TeamMemberAuthority, AdminRole } from './types';
import { INITIAL_GALLERY_ITEMS, INITIAL_LEADS, INITIAL_STUDIO_PROFILE, INITIAL_TEAM_MEMBERS, TESTIMONIALS } from './data/initialData';

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    return JSON.parse(saved) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or restricted mode errors
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<'website' | 'crm'>('website');
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('maison_m_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  // Persistent studio profile state (safely refreshes legacy default text & photo)
  const [studioProfile, setStudioProfile] = useState<StudioProfile>(() => {
    const parsed = safeReadJson<StudioProfile>('maison_m_profile', INITIAL_STUDIO_PROFILE);
    const needsPhotoRefresh =
      parsed.founderPhotoUrl?.includes('maison_founder_portrait_') ||
      parsed.founderPhotoUrl?.startsWith('/src/assets/images/');
    const needsCopyRefresh = parsed.slogan === 'היכן שאור פוגש נשמה קולנועית.';
    if (needsPhotoRefresh || needsCopyRefresh) {
      return {
        ...parsed,
        founderPhotoUrl: needsPhotoRefresh
          ? INITIAL_STUDIO_PROFILE.founderPhotoUrl
          : parsed.founderPhotoUrl,
        slogan: needsCopyRefresh ? INITIAL_STUDIO_PROFILE.slogan : parsed.slogan,
        bio: needsCopyRefresh ? INITIAL_STUDIO_PROFILE.bio : parsed.bio,
      };
    }
    return parsed;
  });

  // Persistent team members / authorities state
  const [teamMembers, setTeamMembers] = useState<TeamMemberAuthority[]>(() => {
    const parsed = safeReadJson<TeamMemberAuthority[]>('maison_m_team', INITIAL_TEAM_MEMBERS);
    return Array.isArray(parsed) ? parsed : INITIAL_TEAM_MEMBERS;
  });

  // Persistent gallery items state (safely refreshes legacy or unbundled root-relative seeds)
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    const parsed = safeReadJson<GalleryItem[]>('maison_m_gallery', INITIAL_GALLERY_ITEMS);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_GALLERY_ITEMS;
    const hasOldSeed = parsed.some(
      (item) =>
        item.thumbnailUrl.includes('maison_art_') ||
        item.thumbnailUrl.includes('maison_ai_') ||
        item.thumbnailUrl.includes('cinema_action_') ||
        item.thumbnailUrl.startsWith('/src/assets/images/')
    );
    return hasOldSeed ? INITIAL_GALLERY_ITEMS : parsed;
  });

  // Persistent leads state
  const [leads, setLeads] = useState<Lead[]>(() => {
    const parsed = safeReadJson<Lead[]>('maison_m_leads', INITIAL_LEADS);
    return Array.isArray(parsed) ? parsed : INITIAL_LEADS;
  });

  useEffect(() => {
    safeWriteJson('maison_m_profile', studioProfile);
  }, [studioProfile]);

  useEffect(() => {
    safeWriteJson('maison_m_team', teamMembers);
  }, [teamMembers]);

  useEffect(() => {
    safeWriteJson('maison_m_gallery', galleryItems);
  }, [galleryItems]);

  useEffect(() => {
    safeWriteJson('maison_m_leads', leads);
  }, [leads]);

  const handleAdminLoginSuccess = () => {
    setAdminAuthenticated(true);
    try {
      sessionStorage.setItem('maison_m_admin_auth', 'true');
    } catch {
      // Ignore storage errors
    }
    setActiveView('crm');
  };

  // Modals state
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [privacyModalState, setPrivacyModalState] = useState<{ isOpen: boolean; type: 'privacy' | 'terms' }>({
    isOpen: false,
    type: 'privacy'
  });

  // CRM Lead handlers
  const handleAddLead = (newLeadData: Omit<Lead, 'id' | 'createdAt' | 'status' | 'notes'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'New',
      notes: [
        {
          id: `note-${Date.now()}`,
          text: 'פנייה התקבלה מטופס יצירת קשר באתר.',
          date: new Date().toLocaleString(),
          author: 'מערכת CRM אוטומטית'
        }
      ]
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const handleDeleteLead = (leadId: string) => {
    setLeads(prev => prev.filter(l => l.id !== leadId));
  };

  const handleUpdateLeadStatus = (leadId: string, status: Lead['status']) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const handleAddNoteToLead = (leadId: string, noteText: string) => {
    const newNote = {
      id: `note-${Date.now()}`,
      text: noteText,
      date: new Date().toLocaleString(),
      author: 'מנהל הסטודיו'
    };
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        return { ...l, notes: [newNote, ...l.notes] };
      }
      return l;
    }));
  };

  // CMS Gallery handlers
  const handleSaveGalleryItem = (itemData: Omit<GalleryItem, 'id'> | GalleryItem) => {
    if ('id' in itemData) {
      setGalleryItems(prev => prev.map(item => item.id === itemData.id ? (itemData as GalleryItem) : item));
    } else {
      const newItem: GalleryItem = {
        ...itemData,
        id: `art-${Date.now()}`
      };
      setGalleryItems(prev => [newItem, ...prev]);
    }
  };

  const handleDeleteGalleryItem = (itemId: string) => {
    setGalleryItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleToggleGalleryFeatured = (itemId: string) => {
    setGalleryItems(prev => prev.map(item => item.id === itemId ? { ...item, featured: !item.featured } : item));
  };

  const handleSaveStudioProfile = (updated: StudioProfile) => {
    setStudioProfile(updated);
  };

  // Team Authorities handlers
  const handleAddTeamMember = (memberData: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>) => {
    const newMember: TeamMemberAuthority = {
      ...memberData,
      id: `tm-${Date.now()}`,
      lastLogin: 'טרם התחבר'
    };
    setTeamMembers(prev => [...prev, newMember]);
  };

  const handleUpdateTeamRole = (memberId: string, role: AdminRole) => {
    setTeamMembers(prev => prev.map(m => m.id === memberId ? { ...m, role } : m));
  };

  const handleDeleteTeamMember = (memberId: string) => {
    setTeamMembers(prev => prev.filter(m => m.id !== memberId));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-[#050505] text-neutral-100 flex flex-col selection:bg-[#D4AF37] selection:text-black font-sans"
        dir="rtl"
      >
        {/* Scroll progress bar */}
        {activeView === 'website' && <ScrollProgressRail />}

        <Navbar
          studioProfile={studioProfile}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        {activeView === 'website' ? (
          <main className="flex-grow">
            <Hero
              studioProfile={studioProfile}
              onExploreGallery={() => {
                const el = document.getElementById('gallery');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenBooking={() => setBookingModalOpen(true)}
            />

            <EditorialMarquee
              items={[
                studioProfile.studioName,
                'קולנוע אקשן ב-AI',
                'רזולוציית IMAX 8K',
                'בימוי קולנועי',
                'עולמות בלתי אפשריים',
              ]}
            />

            <ActionScrollStory
              onOpenBooking={() => setBookingModalOpen(true)}
            />

            <ShowreelStage
              studioProfile={studioProfile}
              onOpenBooking={() => setBookingModalOpen(true)}
            />

            <GallerySection
              items={galleryItems}
              onSelectItem={(item) => setSelectedGalleryItem(item)}
            />

            <EditorialMarquee
              reverse
              items={[
                'דמיון אנושי',
                'וידאו גנרטיבי 8K',
                'סימולציית אור וחומר',
                'עיצוב סאונד מרחבי',
              ]}
            />

            <StudioSection
              studioProfile={studioProfile}
              testimonials={TESTIMONIALS}
            />

            <ServicesSection
              onOpenBooking={() => setBookingModalOpen(true)}
            />

            <Footer
              studioProfile={studioProfile}
              onOpenPrivacy={(type) => setPrivacyModalState({ isOpen: true, type })}
              onOpenAdmin={() => {
                setActiveView('crm');
              }}
            />
          </main>
        ) : (
          !adminAuthenticated ? (
            <AdminLogin
              onLoginSuccess={handleAdminLoginSuccess}
              onBackToWebsite={() => setActiveView('website')}
            />
          ) : (
            <div className="flex-grow flex flex-col">
              {/* CRM Header Bar with Return button */}
              <div className="bg-[#080808] border-b border-white/10 px-6 py-3 flex items-center justify-between text-xs">
                <span className="text-[#D4AF37] font-mono">https://crm.maisonm.studio</span>
                <button
                  onClick={() => setActiveView('website')}
                  className="px-4 py-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black text-white font-medium rounded-xl transition-colors cursor-pointer"
                >
                  חזרה לאתר הראשי (maisonm.studio)
                </button>
              </div>
              <CrmDashboard
                leads={leads}
                galleryItems={galleryItems}
                studioProfile={studioProfile}
                teamMembers={teamMembers}
                onSelectLead={() => {}}
                onDeleteLead={handleDeleteLead}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onAddNoteToLead={handleAddNoteToLead}
                onSaveGalleryItem={handleSaveGalleryItem}
                onDeleteGalleryItem={handleDeleteGalleryItem}
                onToggleGalleryFeatured={handleToggleGalleryFeatured}
                onSaveStudioProfile={handleSaveStudioProfile}
                onAddTeamMember={handleAddTeamMember}
                onUpdateTeamRole={handleUpdateTeamRole}
                onDeleteTeamMember={handleDeleteTeamMember}
              />
            </div>
          )
        )}

        {/* Accessibility Floating Widget */}
        <AccessibilityWidget />

        {/* Cookie Consent Banner */}
        <CookieBanner
          onOpenPrivacy={() => setPrivacyModalState({ isOpen: true, type: 'privacy' })}
        />

        {/* Gallery Item Modal */}
        <GalleryModal
          item={selectedGalleryItem}
          onClose={() => setSelectedGalleryItem(null)}
        />

        {/* Booking / Contact Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          onAddLead={handleAddLead}
        />

        {/* Legal Privacy / Terms Modal */}
        <PrivacyModal
          isOpen={privacyModalState.isOpen}
          type={privacyModalState.type}
          onClose={() => setPrivacyModalState({ ...privacyModalState, isOpen: false })}
        />
      </div>
    </MotionConfig>
  );
}
