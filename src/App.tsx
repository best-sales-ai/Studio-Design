import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { LogOut } from 'lucide-react';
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
import { ErrorBoundary } from './components/crm/ErrorBoundary';
import { ScrollProgressRail, EditorialMarquee, LiquidGlassBackdrop } from './components/MotionPrimitives';
import {
  GalleryItem,
  Lead,
  StudioProfile,
  TeamMemberAuthority,
  AdminRole,
} from './types';
import {
  INITIAL_GALLERY_ITEMS,
  INITIAL_STUDIO_PROFILE,
  TESTIMONIALS,
} from './data/initialData';
import {
  auth,
  db,
  OWNER_EMAIL,
  OperationType,
  handleFirestoreError,
} from './lib/firebase';
import { isSafeUrl } from './utils/url';

function formatTimestamp(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toLocaleString('he-IL');
  }
  if (typeof value === 'string') return value;
  return new Date().toLocaleString('he-IL');
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${rand}`;
}

export default function App() {
  const [activeView, setActiveView] = useState<'website' | 'crm'>('website');

  // Firebase Auth & verified RBAC state (never trusted from sessionStorage/localStorage)
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<AdminRole | null>(null);
  const [checkingAccess, setCheckingAccess] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Public content (loaded from Firestore, falling back gracefully to bundled studio defaults)
  const [studioProfile, setStudioProfile] = useState<StudioProfile>(INITIAL_STUDIO_PROFILE);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);

  // Private CRM data (loaded strictly for verified authorized staff only, never cached in localStorage)
  const [leads, setLeads] = useState<Lead[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMemberAuthority[]>([]);

  // Modals state
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [privacyModalState, setPrivacyModalState] = useState<{
    isOpen: boolean;
    type: 'privacy' | 'terms';
  }>({
    isOpen: false,
    type: 'privacy',
  });

  // 1. Subscribe to Firebase Google Auth state and verify RBAC membership
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setAuthError(null);

      if (!user) {
        setCurrentRole(null);
        setLeads([]);
        setTeamMembers([]);
        setCheckingAccess(false);
        setAuthReady(true);
        return;
      }

      const emailLower = (user.email || '').toLowerCase();
      const isGoogleProvider = user.providerData.some((p) => p.providerId === 'google.com');

      if (!user.emailVerified || !isGoogleProvider || !emailLower) {
        await signOut(auth);
        setCurrentRole(null);
        setAuthError('הגישה מותרת אך ורק באמצעות חשבון Google מאומת.');
        setCheckingAccess(false);
        setAuthReady(true);
        return;
      }

      setCheckingAccess(true);
      try {
        if (emailLower === OWNER_EMAIL) {
          setCurrentRole('Super Admin');
          // Ensure owner record exists in teamMembers for visibility in RolesManager
          const ownerRef = doc(db, 'teamMembers', OWNER_EMAIL);
          const ownerSnap = await getDoc(ownerRef);
          const nowLabel = new Date().toLocaleString('he-IL');
          if (!ownerSnap.exists()) {
            await setDoc(ownerRef, {
              email: OWNER_EMAIL,
              name: user.displayName || 'שי דיין',
              role: 'Super Admin',
              status: 'Active',
              lastLogin: nowLabel,
              updatedAt: serverTimestamp(),
            });
          } else {
            await updateDoc(ownerRef, {
              lastLogin: nowLabel,
              updatedAt: serverTimestamp(),
            });
          }
        } else {
          const memberRef = doc(db, 'teamMembers', emailLower);
          const memberSnap = await getDoc(memberRef);
          if (!memberSnap.exists()) {
            await signOut(auth);
            setCurrentRole(null);
            setAuthError(`החשבון ${user.email} אינו מורשה לגשת למערכת הניהול של Maison M.`);
          } else {
            const data = memberSnap.data() as { role: AdminRole; status: 'Active' | 'Pending' };
            if (data.status !== 'Active') {
              await signOut(auth);
              setCurrentRole(null);
              setAuthError('החשבון ממתין לאישור מנהל ראשי.');
            } else {
              setCurrentRole(data.role);
              await updateDoc(memberRef, {
                lastLogin: new Date().toLocaleString('he-IL'),
                updatedAt: serverTimestamp(),
              });
            }
          }
        }
      } catch (error) {
        console.error('RBAC verification failed:', error);
        await signOut(auth);
        setCurrentRole(null);
        setAuthError('אימות ההרשאות מול השרת נכשל. אנא נסה שוב.');
      } finally {
        setCheckingAccess(false);
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // 2. Load public studioProfile and galleryItems from Firestore (one-time bounded reads)
  useEffect(() => {
    let active = true;

    async function loadPublicContent() {
      try {
        const profileSnap = await getDoc(doc(db, 'studioProfile', 'main'));
        if (active && profileSnap.exists()) {
          const data = profileSnap.data() as Partial<StudioProfile>;
          setStudioProfile((prev) => ({
            studioName: data.studioName || prev.studioName,
            logoUrl: data.logoUrl && isSafeUrl(data.logoUrl, true) ? data.logoUrl : prev.logoUrl,
            founderName: data.founderName || prev.founderName,
            founderTitle: data.founderTitle || prev.founderTitle,
            founderPhotoUrl:
              data.founderPhotoUrl && isSafeUrl(data.founderPhotoUrl, false)
                ? data.founderPhotoUrl
                : prev.founderPhotoUrl,
            slogan: data.slogan || prev.slogan,
            bio: data.bio || prev.bio,
            email: data.email || prev.email,
            phone: data.phone || prev.phone,
          }));
        }
      } catch (error) {
        console.warn('Public studio profile fetch skipped:', error);
      }

      try {
        const gallerySnap = await getDocs(query(collection(db, 'galleryItems'), limit(50)));
        if (active && !gallerySnap.empty) {
          const items: GalleryItem[] = gallerySnap.docs.map((d) => {
            const raw = d.data() as Omit<GalleryItem, 'id'>;
            return {
              id: d.id,
              title: raw.title,
              client: raw.client,
              category: raw.category,
              thumbnailUrl: raw.thumbnailUrl,
              videoUrl: raw.videoUrl || '',
              duration: raw.duration,
              year: raw.year,
              description: raw.description,
              awards: Array.isArray(raw.awards) ? raw.awards : [],
              featured: Boolean(raw.featured),
              director: raw.director,
              tags: Array.isArray(raw.tags) ? raw.tags : [],
            };
          });
          setGalleryItems(items);
        }
      } catch (error) {
        console.warn('Public gallery fetch skipped:', error);
      }
    }

    void loadPublicContent();
    return () => {
      active = false;
    };
  }, []);

  // 3. Live-sync leads strictly for authenticated Super Admin & Studio Producer
  const canManageLeads = currentRole === 'Super Admin' || currentRole === 'Studio Producer';
  useEffect(() => {
    if (!authReady || !currentUser || !canManageLeads || activeView !== 'crm') {
      return;
    }
    const path = 'leads';
    const leadsQuery = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubscribe = onSnapshot(
      leadsQuery,
      (snapshot) => {
        setLeads((prev) => {
          const existingNotesById = new Map(prev.map((l) => [l.id, l.notes]));
          return snapshot.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: String(data.name || ''),
              email: String(data.email || ''),
              company: String(data.company || ''),
              phone: String(data.phone || ''),
              projectType: String(data.projectType || ''),
              budget: String(data.budget || ''),
              message: String(data.message || ''),
              status: (data.status as Lead['status']) || 'New',
              createdAt:
                data.createdAt instanceof Timestamp
                  ? data.createdAt.toDate().toISOString()
                  : new Date().toISOString(),
              notes: existingNotesById.get(d.id) || [],
            };
          });
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return unsubscribe;
  }, [authReady, currentUser, canManageLeads, activeView]);

  // 4. Live-sync teamMembers strictly for authenticated Super Admin
  const isSuperAdmin = currentRole === 'Super Admin';
  useEffect(() => {
    if (!authReady || !currentUser || !isSuperAdmin || activeView !== 'crm') {
      return;
    }
    const path = 'teamMembers';
    const teamQuery = query(collection(db, path), limit(50));
    const unsubscribe = onSnapshot(
      teamQuery,
      (snapshot) => {
        const members: TeamMemberAuthority[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            email: String(data.email || d.id),
            name: String(data.name || ''),
            role: (data.role as AdminRole) || 'Content Curator',
            status: (data.status as 'Active' | 'Pending') || 'Pending',
            lastLogin: String(data.lastLogin || 'טרם התחבר'),
          };
        });
        setTeamMembers(members);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return unsubscribe;
  }, [authReady, currentUser, isSuperAdmin, activeView]);

  // Load notes subcollection on demand when opening a lead
  const handleOpenLeadNotes = useCallback(async (leadId: string) => {
    if (!auth.currentUser || !canManageLeads) return;
    const notesPath = `leads/${leadId}/notes`;
    try {
      const snap = await getDocs(
        query(collection(db, 'leads', leadId, 'notes'), orderBy('createdAt', 'desc'), limit(50))
      );
      const notes = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          text: String(data.text || ''),
          date: formatTimestamp(data.createdAt),
          author: String(data.author || 'מנהל'),
        };
      });
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, notes } : l)));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, notesPath);
    }
  }, [canManageLeads]);

  // Public Booking Form submission -> Firestore /leads
  const handleAddLead = async (
    newLeadData: Omit<Lead, 'id' | 'createdAt' | 'status' | 'notes'>
  ) => {
    const leadId = makeDocId('lead');
    const path = `leads/${leadId}`;
    try {
      await setDoc(doc(db, 'leads', leadId), {
        name: newLeadData.name.trim().slice(0, 120),
        email: newLeadData.email.trim().slice(0, 160),
        company: (newLeadData.company || '').trim().slice(0, 140),
        phone: (newLeadData.phone || '').trim().slice(0, 40),
        projectType: newLeadData.projectType.trim().slice(0, 100),
        budget: newLeadData.budget.trim().slice(0, 80),
        message: newLeadData.message.trim().slice(0, 3000),
        status: 'New',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  // CRM Lead mutations
  const handleDeleteLead = async (leadId: string) => {
    if (!canManageLeads) return;
    const path = `leads/${leadId}`;
    try {
      await deleteDoc(doc(db, 'leads', leadId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleUpdateLeadStatus = async (leadId: string, status: Lead['status']) => {
    if (!canManageLeads) return;
    const path = `leads/${leadId}`;
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handleAddNoteToLead = async (leadId: string, noteText: string) => {
    if (!canManageLeads || !auth.currentUser) return;
    const trimmed = noteText.trim().slice(0, 2000);
    if (!trimmed) return;
    const noteId = makeDocId('note');
    const path = `leads/${leadId}/notes/${noteId}`;
    const authorName = (auth.currentUser.displayName || auth.currentUser.email || 'מנהל').slice(0, 120);
    try {
      await setDoc(doc(db, 'leads', leadId, 'notes', noteId), {
        text: trimmed,
        author: authorName,
        authorUid: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });
      setLeads((prev) =>
        prev.map((l) =>
          l.id === leadId
            ? {
                ...l,
                notes: [
                  {
                    id: noteId,
                    text: trimmed,
                    date: new Date().toLocaleString('he-IL'),
                    author: authorName,
                  },
                  ...l.notes,
                ],
              }
            : l
        )
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  // CMS Gallery mutations
  const handleSaveGalleryItem = async (itemData: Omit<GalleryItem, 'id'> | GalleryItem) => {
    if (!currentRole) return;
    const isEdit = 'id' in itemData;
    const itemId = isEdit ? itemData.id : makeDocId('art');
    const path = `galleryItems/${itemId}`;
    if (!isSafeUrl(itemData.thumbnailUrl, false) || !isSafeUrl(itemData.videoUrl, true)) {
      return;
    }
    const payload = {
      title: itemData.title.trim().slice(0, 160),
      client: itemData.client.trim().slice(0, 140),
      category: itemData.category,
      thumbnailUrl: itemData.thumbnailUrl.trim().slice(0, 800),
      videoUrl: (itemData.videoUrl || '').trim().slice(0, 800),
      duration: itemData.duration.trim().slice(0, 20),
      year: itemData.year.trim().slice(0, 10),
      description: itemData.description.trim().slice(0, 2000),
      awards: (itemData.awards || []).slice(0, 15),
      featured: Boolean(itemData.featured),
      director: itemData.director.trim().slice(0, 120),
      tags: (itemData.tags || []).slice(0, 15),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'galleryItems', itemId), payload, { merge: isEdit });
      setGalleryItems((prev) => {
        const saved: GalleryItem = {
          id: itemId,
          title: payload.title,
          client: payload.client,
          category: payload.category,
          thumbnailUrl: payload.thumbnailUrl,
          videoUrl: payload.videoUrl,
          duration: payload.duration,
          year: payload.year,
          description: payload.description,
          awards: payload.awards,
          featured: payload.featured,
          director: payload.director,
          tags: payload.tags,
        };
        if (isEdit) return prev.map((i) => (i.id === itemId ? saved : i));
        return [saved, ...prev];
      });
    } catch (error) {
      handleFirestoreError(error, isEdit ? OperationType.UPDATE : OperationType.CREATE, path);
    }
  };

  const handleDeleteGalleryItem = async (itemId: string) => {
    if (!currentRole) return;
    const path = `galleryItems/${itemId}`;
    try {
      await deleteDoc(doc(db, 'galleryItems', itemId));
      setGalleryItems((prev) => prev.filter((item) => item.id !== itemId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleToggleGalleryFeatured = async (itemId: string) => {
    if (!currentRole) return;
    const target = galleryItems.find((i) => i.id === itemId);
    if (!target) return;
    const path = `galleryItems/${itemId}`;
    try {
      await updateDoc(doc(db, 'galleryItems', itemId), {
        featured: !target.featured,
        updatedAt: serverTimestamp(),
      });
      setGalleryItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, featured: !item.featured } : item))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  // Studio Profile mutation (Super Admin only)
  const handleSaveStudioProfile = async (updated: StudioProfile) => {
    if (!isSuperAdmin) return;
    const path = 'studioProfile/main';
    if (!isSafeUrl(updated.logoUrl, true) || !isSafeUrl(updated.founderPhotoUrl, true)) {
      return;
    }
    try {
      await setDoc(doc(db, 'studioProfile', 'main'), {
        studioName: updated.studioName.trim().slice(0, 100),
        logoUrl: updated.logoUrl.trim().slice(0, 600),
        founderName: updated.founderName.trim().slice(0, 100),
        founderTitle: updated.founderTitle.trim().slice(0, 120),
        founderPhotoUrl: updated.founderPhotoUrl.trim().slice(0, 600),
        slogan: updated.slogan.trim().slice(0, 240),
        bio: updated.bio.trim().slice(0, 2000),
        email: updated.email.trim().slice(0, 160),
        phone: updated.phone.trim().slice(0, 40),
        updatedAt: serverTimestamp(),
      });
      setStudioProfile(updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  // Team Authorities mutations (Super Admin only, keyed by lowercased Google email)
  const handleAddTeamMember = async (
    memberData: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>
  ) => {
    if (!isSuperAdmin) return;
    const emailId = memberData.email.trim().toLowerCase();
    if (!emailId) return;
    const path = `teamMembers/${emailId}`;
    try {
      await setDoc(doc(db, 'teamMembers', emailId), {
        email: emailId,
        name: memberData.name.trim().slice(0, 120),
        role: memberData.role,
        status: memberData.status,
        lastLogin: 'טרם התחבר',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleUpdateTeamRole = async (memberId: string, role: AdminRole) => {
    if (!isSuperAdmin || memberId === OWNER_EMAIL) return;
    const path = `teamMembers/${memberId}`;
    try {
      await updateDoc(doc(db, 'teamMembers', memberId), {
        role,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handleDeleteTeamMember = async (memberId: string) => {
    if (!isSuperAdmin || memberId === OWNER_EMAIL) return;
    const path = `teamMembers/${memberId}`;
    try {
      await deleteDoc(doc(db, 'teamMembers', memberId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setActiveView('website');
  };

  const isAuthorized = Boolean(authReady && currentUser && currentRole);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative min-h-screen bg-[#050507] text-neutral-100 flex flex-col selection:bg-[#D4AF37] selection:text-black font-sans"
        dir="rtl"
      >
        <LiquidGlassBackdrop />
        <div className="relative z-10 flex flex-col flex-grow min-h-screen">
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

            <ActionScrollStory onOpenBooking={() => setBookingModalOpen(true)} />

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

            <StudioSection studioProfile={studioProfile} testimonials={TESTIMONIALS} />

            <ServicesSection onOpenBooking={() => setBookingModalOpen(true)} />

            <Footer
              studioProfile={studioProfile}
              onOpenPrivacy={(type) => setPrivacyModalState({ isOpen: true, type })}
              onOpenAdmin={() => setActiveView('crm')}
            />
          </main>
        ) : (
          <ErrorBoundary>
            {!isAuthorized ? (
              <AdminLogin
                authError={authError}
                checkingAccess={checkingAccess || !authReady}
                onClearError={() => setAuthError(null)}
                onBackToWebsite={() => setActiveView('website')}
              />
            ) : (
              <div className="flex-grow flex flex-col">
                <div className="lg-surface-strong border-x-0 border-t-0 px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-[#D4AF37] font-mono" dir="ltr">
                      {currentUser?.email}
                    </span>
                    <span className="text-neutral-500">·</span>
                    <span className="text-neutral-200 font-medium">{currentRole}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveView('website')}
                      className="lg-btn-glass px-4 py-1.5 rounded-full text-white hover:text-[#D4AF37] font-medium cursor-pointer"
                    >
                      חזרה לאתר הראשי
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="lg-btn-crimson flex items-center gap-1.5 px-4 py-1.5 rounded-full font-medium cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>התנתק</span>
                    </button>
                  </div>
                </div>
                <CrmDashboard
                  leads={leads}
                  galleryItems={galleryItems}
                  studioProfile={studioProfile}
                  teamMembers={teamMembers}
                  currentRole={currentRole!}
                  onSelectLead={() => {}}
                  onOpenLeadNotes={handleOpenLeadNotes}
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
            )}
          </ErrorBoundary>
        )}

        <AccessibilityWidget />
        <CookieBanner
          onOpenPrivacy={() => setPrivacyModalState({ isOpen: true, type: 'privacy' })}
        />
        <GalleryModal
          item={selectedGalleryItem}
          onClose={() => setSelectedGalleryItem(null)}
        />
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          onAddLead={handleAddLead}
        />
        <PrivacyModal
          isOpen={privacyModalState.isOpen}
          type={privacyModalState.type}
          onClose={() => setPrivacyModalState({ ...privacyModalState, isOpen: false })}
        />
        </div>
      </div>
    </MotionConfig>
  );
}
