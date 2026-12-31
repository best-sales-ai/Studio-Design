import { GalleryItem, Lead, StudioProfile, TeamMemberAuthority, Testimonial } from '../types';

export const INITIAL_STUDIO_PROFILE: StudioProfile = {
  studioName: 'LUMEN & MOTION',
  logoUrl: '',
  founderName: 'שי דיין',
  founderTitle: 'מייסד ובעלים (Super Admin)',
  founderPhotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  slogan: 'היכן שאור פוגש נשמה קולנועית.',
  bio: 'סטודיו מוביל להפקות וידאו ומעבדת אמנות חזותית המשלבת קמפיינים מסחריים, טכנולוגיית אולפן וירטואלי ובימוי קולנועי ללא פשרות.',
  email: 'shay.etl.dayan@gmail.com',
  phone: '+972-3-5550192'
};

export const INITIAL_TEAM_MEMBERS: TeamMemberAuthority[] = [
  {
    id: 'tm-1',
    email: 'shay.etl.dayan@gmail.com',
    name: 'שי דיין',
    role: 'Super Admin',
    status: 'Active',
    lastLogin: 'היום, 03:30'
  },
  {
    id: 'tm-2',
    email: 'elena@lumenmotion.studio',
    name: 'אלנה רוסטובה',
    role: 'Studio Producer',
    status: 'Active',
    lastLogin: 'אתמול, 18:40'
  },
  {
    id: 'tm-3',
    email: 'aria@lumenmotion.studio',
    name: 'אריה צ׳ן',
    role: 'Content Curator',
    status: 'Active',
    lastLogin: 'לפני יומיים'
  }
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'art-1',
    title: 'אופקים אתריים: בראשית',
    client: 'אפקס מוטורס העולמית',
    category: 'Commercial',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: '01:45',
    year: '2026',
    description: 'מסע ויזואלי היפנוטי על תחבורה חשמלית אוטונומית על רקע ארכיטקטורה ברוטליסטית ברייקיאוויק.',
    awards: ['קאן ליאונז - זהב בצילום', 'פרס קליו הגדול 2025'],
    featured: true,
    director: 'אלנה רוסטובה',
    tags: ['רכב', 'אפקטים מיוחדים', 'קולנועי', 'ברוטליזם']
  },
  {
    id: 'art-2',
    title: 'כרוניקות היער העמוק',
    client: 'נטפליקס מקור',
    category: 'Narrative',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: '03:20',
    year: '2026',
    description: 'רצף פתיחה ויצירת עולם אטמוספרי לסדרת המותחן הפסיכולוגי.',
    awards: ['פרס VES 2026 - הלחנה מצטיינת'],
    featured: true,
    director: 'מרקוס ואנס',
    tags: ['מדע בדיוני', 'עיצוב כותרת', 'אטמוספרי', 'VFX']
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'ויקטוריה סטרלינג',
    email: 'v.sterling@apexmotors.com',
    company: 'אפקס מוטורס העולמית',
    phone: '+1 (555) 382-9102',
    projectType: 'קמפיין מסחרי',
    budget: '$150,000 - $300,000',
    message: 'אנו משיקים את הרכב החשמלי החדש שלנו ברבעון 3 וזקוקים לקומריאל קולנועי עתיר אפקטים והפקת אולפן וירטואלי.',
    status: 'Proposal Sent',
    createdAt: '2026-12-28T10:30:00Z',
    notes: [
      { id: 'n-1', text: 'שיחת היכרות ראשונית מצוינת. נשלחה הצעת מחיר מלאה.', date: '2026-12-29 14:15', author: 'אלנה (מנהלת סטודיו)' }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote: 'LUMEN & MOTION לא רק הפיקו עבורנו פרסומת; הם הגדירו מחדש את כל היקום הויזואלי של המותג שלנו.',
    clientName: 'ארתור פנדלטון',
    clientTitle: 'סמנכ״ל שיווק ראשי',
    company: 'אפקס מוטורס העולמית',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop'
  }
];
