import React, { useState, useEffect, useCallback } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';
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
import { CrmNavbar } from './components/crm/CrmNavbar';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { ErrorBoundary } from './components/crm/ErrorBoundary';
import { HomeDirectory } from './components/HomeDirectory';
import { BrandIntroSplash } from './components/BrandIntroSplash';
import { formatInlineStudioName } from './components/StudioWordmark';
import { ScrollProgressRail, EditorialMarquee } from './components/MotionPrimitives';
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
import {
  isSafeUrl,
  isSafeBrandImageSrc,
  isValidEmailAddress,
  MAX_LOGO_DATA_URL_LENGTH,
  MAX_FOUNDER_PHOTO_DATA_URL_LENGTH,
} from './utils/url';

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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

interface PublicLayoutProps {
  studioProfile: StudioProfile;
  onOpenBooking: () => void;
  onOpenPrivacy: (type: 'privacy' | 'terms') => void;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({
  studioProfile,
  onOpenBooking,
  onOpenPrivacy,
}) => {
  const { pathname } = useLocation();
  const isHomeRoute = pathname === '/';

  return (
    <>
      <ScrollProgressRail />
      <Navbar
        studioProfile={studioProfile}
        onOpenBooking={onOpenBooking}
        overlayHero={isHomeRoute}
      />
      <main className="flex-grow flex flex-col">
        <Outlet />
        <Footer studioProfile={studioProfile} onOpenPrivacy={onOpenPrivacy} />
      </main>
      <CookieBanner onOpenPrivacy={() => onOpenPrivacy('privacy')} />
    </>
  );
};

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const isCrmRoute = location.pathname.startsWith('/crm');

  // Firebase Auth & verified RBAC state (never trusted from sessionStorage/localStorage)
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<AdminRole | null>(null);
  const [checkingAccess, setCheckingAccess] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Public content (loaded from Firestore, falling back gracefully to bundled studio defaults)
  const [studioProfile, setStudioProfile] = useState<StudioProfile>(INITIAL_STUDIO_PROFILE);
  const [showIntro, setShowIntro] = useState(() => !window.location.hash.startsWith('#/crm'));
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
          setStudioProfile((prev) => {
            const rawName = (data.studioName || '').trim();
            const normalizedOneLine = rawName.replace(/\s+/g, ' ').toLowerCase();
            const isLegacyDefault =
              !rawName ||
              normalizedOneLine === 'maison m' ||
              normalizedOneLine === 'maison m.' ||
              normalizedOneLine === 'maison m. creative studio' ||
              normalizedOneLine === 'maison m creative studio' ||
              normalizedOneLine === 'maison m. creation studio.' ||
              normalizedOneLine === 'maison m. creation studio';
            return {
              studioName: isLegacyDefault ? prev.studioName : data.studioName!,
            logoUrl:
              data.logoUrl && isSafeBrandImageSrc(data.logoUrl, true, MAX_LOGO_DATA_URL_LENGTH)
                ? data.logoUrl
                : prev.logoUrl,
            founderName: data.founderName || prev.founderName,
            founderTitle: data.founderTitle || prev.founderTitle,
            founderPhotoUrl:
              data.founderPhotoUrl &&
              isSafeBrandImageSrc(data.founderPhotoUrl, false, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH)
                ? data.founderPhotoUrl
                : prev.founderPhotoUrl,
            slogan: data.slogan || prev.slogan,
            bio: data.bio || prev.bio,
              email: data.email || prev.email,
              phone: data.phone || prev.phone,
            };
          });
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
    if (!authReady || !currentUser || !canManageLeads || !isCrmRoute) {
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
  }, [authReady, currentUser, canManageLeads, isCrmRoute]);

  // 4. Live-sync teamMembers strictly for authenticated Super Admin
  const isSuperAdmin = currentRole === 'Super Admin';
  useEffect(() => {
    if (!authReady || !currentUser || !isSuperAdmin || !isCrmRoute) {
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
  }, [authReady, currentUser, isSuperAdmin, isCrmRoute]);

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
      throw new Error('Invalid media URL.');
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
    const nextLogo = updated.logoUrl.trim();
    const nextFounderPhoto = updated.founderPhotoUrl.trim();
    if (
      !isSafeBrandImageSrc(nextLogo, true, MAX_LOGO_DATA_URL_LENGTH) ||
      !isSafeBrandImageSrc(nextFounderPhoto, true, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH)
    ) {
      throw new Error('Invalid brand image source.');
    }
    try {
      const cleaned: StudioProfile = {
        studioName: updated.studioName.trim().slice(0, 100),
        logoUrl: nextLogo,
        founderName: updated.founderName.trim().slice(0, 100),
        founderTitle: updated.founderTitle.trim().slice(0, 120),
        founderPhotoUrl: nextFounderPhoto,
        slogan: updated.slogan.trim().slice(0, 240),
        bio: updated.bio.trim().slice(0, 2000),
        email: updated.email.trim().slice(0, 160),
        phone: updated.phone.trim().slice(0, 40),
      };
      await setDoc(doc(db, 'studioProfile', 'main'), {
        ...cleaned,
        updatedAt: serverTimestamp(),
      });
      setStudioProfile(cleaned);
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
    if (!isValidEmailAddress(emailId) || emailId === OWNER_EMAIL) {
      throw new Error('Invalid team member email.');
    }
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
    navigate('/');
  };

  const isAuthorized = Boolean(authReady && currentUser && currentRole);
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const defaultCrmTabPath = canManageLeads ? '/crm/leads' : '/crm/gallery';

  const renderCrmView = (tab: 'leads' | 'cms' | 'profile' | 'roles') => (
    <ErrorBoundary>
      {!isAuthorized ? (
        <AdminLogin
          authError={authError}
          checkingAccess={checkingAccess || !authReady}
          onClearError={() => setAuthError(null)}
          onBackToWebsite={() => navigate('/')}
        />
      ) : (
        <div className="flex-grow flex flex-col min-h-screen">
          <CrmNavbar
            studioProfile={studioProfile}
            userEmail={currentUser?.email || ''}
            currentRole={currentRole!}
            newLeadsCount={newLeadsCount}
            onSignOut={handleSignOut}
          />
          <CrmDashboard
            activeTab={tab}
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
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative min-h-screen bg-[#F7F5F0] text-[#1A1918] flex flex-col selection:bg-[#1A1918] selection:text-[#F7F5F0] font-sans"
        dir="rtl"
      >
        <ScrollToTop />

        {showIntro && !isCrmRoute && (
          <BrandIntroSplash
            studioProfile={studioProfile}
            onComplete={() => setShowIntro(false)}
          />
        )}

        <div className="relative z-10 flex flex-col flex-grow min-h-screen">
          <Routes>
            {/* Public Website Multi-Page Routes (with public Navbar, Footer, CookieBanner) */}
            <Route
              element={
                <PublicLayout
                  studioProfile={studioProfile}
                  onOpenBooking={() => setBookingModalOpen(true)}
                  onOpenPrivacy={(type) => setPrivacyModalState({ isOpen: true, type })}
                />
              }
            >
              <Route
                path="/"
                element={
                  <>
                    <Hero
                      studioProfile={studioProfile}
                      featuredItems={galleryItems}
                      onExploreGallery={() => navigate('/gallery')}
                      onOpenBooking={() => setBookingModalOpen(true)}
                    />
                    <EditorialMarquee
                      items={[
                        formatInlineStudioName(studioProfile.studioName),
                        'קולנוע אקשן',
                        'בימוי קולנועי',
                        'דיוקן ותנועה',
                        'שפה חזותית',
                      ]}
                    />
                    <HomeDirectory
                      galleryItems={galleryItems}
                      studioProfile={studioProfile}
                      onSelectItem={(item) => setSelectedGalleryItem(item)}
                      onOpenBooking={() => setBookingModalOpen(true)}
                    />
                  </>
                }
              />
              <Route
                path="/scenes"
                element={<ActionScrollStory onOpenBooking={() => setBookingModalOpen(true)} />}
              />
              <Route
                path="/showreel"
                element={
                  <ShowreelStage
                    studioProfile={studioProfile}
                    onOpenBooking={() => setBookingModalOpen(true)}
                  />
                }
              />
              <Route
                path="/gallery"
                element={
                  <GallerySection
                    items={galleryItems}
                    onSelectItem={(item) => setSelectedGalleryItem(item)}
                  />
                }
              />
              <Route
                path="/studio"
                element={
                  <>
                    <StudioSection studioProfile={studioProfile} testimonials={TESTIMONIALS} />
                    <EditorialMarquee
                      reverse
                      items={[
                        'דמיון אנושי',
                        'וידאו גנרטיבי 8K',
                        'סימולציית אור וחומר',
                        'עיצוב סאונד מרחבי',
                      ]}
                    />
                  </>
                }
              />
              <Route
                path="/services"
                element={<ServicesSection onOpenBooking={() => setBookingModalOpen(true)} />}
              />
            </Route>

            {/* Standalone CRM Multi-Page Routes (NO public website Navbar, Footer, or CookieBanner) */}
            <Route
              path="/crm"
              element={
                isAuthorized ? (
                  <Navigate to={defaultCrmTabPath} replace />
                ) : (
                  renderCrmView('leads')
                )
              }
            />
            <Route
              path="/crm/leads"
              element={
                isAuthorized && !canManageLeads ? (
                  <Navigate to="/crm/gallery" replace />
                ) : (
                  renderCrmView('leads')
                )
              }
            />
            <Route path="/crm/gallery" element={renderCrmView('cms')} />
            <Route
              path="/crm/profile"
              element={
                isAuthorized && !isSuperAdmin ? (
                  <Navigate to={defaultCrmTabPath} replace />
                ) : (
                  renderCrmView('profile')
                )
              }
            />
            <Route
              path="/crm/roles"
              element={
                isAuthorized && !isSuperAdmin ? (
                  <Navigate to={defaultCrmTabPath} replace />
                ) : (
                  renderCrmView('roles')
                )
              }
            />
            <Route path="/crm/*" element={<Navigate to="/crm" replace />} />

            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <AccessibilityWidget />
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
            studioName={studioProfile.studioName}
            onClose={() => setPrivacyModalState({ ...privacyModalState, isOpen: false })}
          />
        </div>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </ErrorBoundary>
  );
}
