import { GalleryItem, Lead, StudioProfile, TeamMemberAuthority, Testimonial } from '../types';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';
import realCarShoot from '../assets/images/real_car_shoot_1798718543251.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';
import realFounderPortrait from '../assets/images/real_founder_portrait_1798718544334.jpg';

export const INITIAL_STUDIO_PROFILE: StudioProfile = {
  studioName: 'Maison M.\nCreative Studio',
  logoUrl: '',
  founderName: 'שי דיין',
  founderTitle: 'מייסד ובמאי ראשי',
  founderPhotoUrl: realFounderPortrait,
  slogan: 'דמיון אנושי. קולנוע שנוצר בבינה מלאכותית.',
  bio: 'Maison M הוא בית הפקה קולנועי ומעבדת וידאו בבינה מלאכותית המשלבת בימוי אנושי, צילום פילם אותנטי והפקה מתקדמת לקמפיינים מסחריים, אופנה וסרטי מותג.',
  email: 'contact@maisonm.studio',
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
    email: 'elena@maisonm.studio',
    name: 'אלנה רוסטובה',
    role: 'Studio Producer',
    status: 'Active',
    lastLogin: 'אתמול, 18:40'
  },
  {
    id: 'tm-3',
    email: 'aria@maisonm.studio',
    name: 'אריה צ׳ן',
    role: 'Content Curator',
    status: 'Active',
    lastLogin: 'לפני יומיים'
  }
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'art-1',
    title: 'לילה על השדרה: מרדף פריזאי',
    client: 'אפקס מוטורס אירופה',
    category: 'Commercial',
    thumbnailUrl: realCarShoot,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '01:45',
    year: '2026',
    description: 'סרט השקה שצולם והורחב בבינה מלאכותית ברחובות פריז הגשומים: אבני מרצפת רטובות, השתקפות פנסי שני אמיתית ותאורת רחוב חמה ממצלמת מעקב 35 מ״מ.',
    awards: ['קאן ליאונז - זהב בצילום', 'פרס קליו 2026'],
    featured: true,
    director: 'שי דיין',
    tags: ['רכב', 'קולנוע', 'פריז']
  },
  {
    id: 'art-2',
    title: 'מעיל השני: קולקציית חורף',
    client: 'בית האופנה נואר פריז',
    category: 'Fashion',
    thumbnailUrl: realFashionStudio,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: '02:05',
    year: '2026',
    description: 'קמפיין אופנה עילית באור שמש טבעי של שעת בין ערביים בין עמודי בטון חשופים — צילום פילם אותנטי ושזירת סצנות המשך בבינה מלאכותית.',
    awards: ['פסטיבל סרטי האופנה פריז - הבימוי הטוב ביותר'],
    featured: true,
    director: 'אריה צ׳ן',
    tags: ['אופנה', 'פילם 35 מ״מ', 'אור טבעי']
  },
  {
    id: 'art-3',
    title: 'מאחורי העדשה: במה A',
    client: 'Maison M Originals',
    category: 'Narrative',
    thumbnailUrl: realCinemaHero,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: '02:40',
    year: '2026',
    description: 'סרט דוקו-מותג מתוך סט הצילום של הסטודיו: מצלמת ARRI על מסילת דולי, וילון קטיפה שני ושילוב מדויק בין צוות אנושי למנועי וידאו מתקדמים.',
    awards: ['פסטיבל ברלין - צילום תיעודי'],
    featured: true,
    director: 'שי דיין',
    tags: ['מאחורי הקלעים', 'אנמורפי', 'סטודיו']
  },
  {
    id: 'art-4',
    title: 'חדר הצבע: חתימה ויזואלית',
    client: 'Maison M Labs',
    category: 'VFX & CGI',
    thumbnailUrl: realColoristSuite,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: '01:55',
    year: '2026',
    description: 'תהליך דירוג הצבע והגימור הסופי בחדר העריכה שלנו — מראה פילם חם, שחורים עמוקים ושפה צבעונית עקבית לכל אורך הקמפיין.',
    awards: ['פרס איגוד העורכים 2026'],
    featured: false,
    director: 'אלנה רוסטובה',
    tags: ['דירוג צבע', 'פוסט-פרודקשן', 'HDR']
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'ויקטוריה סטרלינג',
    email: 'v.sterling@apexmotors.com',
    company: 'אפקס מוטורס אירופה',
    phone: '+1 (555) 382-9102',
    projectType: 'קמפיין מסחרי',
    budget: '$150,000 - $300,000',
    message: 'אנו משיקים את דגם הקופה החדש שלנו ברבעון 3 ומחפשים הפקת וידאו קולנועית המשלבת צילומי חוץ ו-AI.',
    status: 'Proposal Sent',
    createdAt: '2026-12-28T10:30:00Z',
    notes: [
      { id: 'n-1', text: 'שיחת היכרות מצוינת. נשלחה הצעת מחיר מלאה.', date: '2026-12-29 14:15', author: 'שי דיין (Super Admin)' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: 'Maison M הביאו איתם עין של במאי קולנוע אמיתי ויכולות הפקה מודרניות שהפכו את הקמפיין שלנו לבלתי נשכח.',
    clientName: 'ארתור פנדלטון',
    clientTitle: 'סמנכ״ל שיווק ראשי',
    company: 'אפקס מוטורס אירופה',
    avatarUrl: realFounderPortrait
  }
];
