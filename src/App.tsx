import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowreelStage } from './components/ShowreelStage';
import { AiTransformationLab } from './components/AiTransformationLab';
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

export default function App() {
  const [activeView, setActiveView] = useState<'website' | 'crm'>('website');
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('maison_m_admin_auth') === 'true';
  });

  // Persistent studio profile state (safely refreshes untouched legacy default text)
  const [studioProfile, setStudioProfile] = useState<StudioProfile>(() => {
    const saved = localStorage.getItem('maison_m_profile');
    if (!saved) return INITIAL_STUDIO_PROFILE;
    const parsed: StudioProfile = JSON.parse(saved);
    if (parsed.slogan === 'היכן שאור פוגש נשמה קולנועית.') {
      return {
        ...parsed,
        slogan: INITIAL_STUDIO_PROFILE.slogan,
        bio: INITIAL_STUDIO_PROFILE.bio,
      };
    }
    return parsed;
  });

  // Persistent team members / authorities state
  const [teamMembers, setTeamMembers] = useState<TeamMemberAuthority[]>(() => {
    const saved = localStorage.getItem('maison_m_team');
    return saved ? JSON.parse(saved) : INITIAL_TEAM_MEMBERS;
  });

  // Persistent gallery items state (safely refreshes untouched legacy default seeds)
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('maison_m_gallery');
    if (!saved) return INITIAL_GALLERY_ITEMS;
    const parsed: GalleryItem[] = JSON.parse(saved);
    const hasLegacySeed = parsed.some((item) => item.thumbnailUrl.includes('maison_art_genesis_'));
    return hasLegacySeed && parsed.length <= 4 ? INITIAL_GALLERY_ITEMS : parsed;
  });

  // Persistent leads state
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('maison_m_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem('maison_m_profile', JSON.stringify(studioProfile));
  }, [studioProfile]);

  useEffect(() => {
    localStorage.setItem('maison_m_team', JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem('maison_m_gallery', JSON.stringify(galleryItems));
  }, [galleryItems]);

  useEffect(() => {
    localStorage.setItem('maison_m_leads', JSON.stringify(leads));
  }, [leads]);

  const handleAdminLoginSuccess = () => {
    setAdminAuthenticated(true);
    sessionStorage.setItem('maison_m_admin_auth', 'true');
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
                'קולנוע בבינה מלאכותית',
                'בימוי ואופטיקה',
                'קמפיינים ב-8K',
                'יצירת עולמות AI',
              ]}
            />

            <ShowreelStage
              studioProfile={studioProfile}
              onOpenBooking={() => setBookingModalOpen(true)}
            />

            <AiTransformationLab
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
