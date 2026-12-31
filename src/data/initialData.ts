import { GalleryItem, Lead, StudioProfile, TeamMemberAuthority, Testimonial } from '../types';

export const INITIAL_STUDIO_PROFILE: StudioProfile = {
  studioName: 'Maison M',
  logoUrl: '',
  founderName: 'שי דיין',
  founderTitle: 'מייסד ובמאי ראשי (Super Admin)',
  founderPhotoUrl: '/src/assets/images/maison_founder_portrait_1798717184232.jpg',
  slogan: 'דמיון אנושי. קולנוע שנוצר בבינה מלאכותית.',
  bio: 'Maison M הוא בית הפקה קולנועי ומעבדת וידאו בבינה מלאכותית היוצרת סרטי מותג, קמפייני יוקרה ועולמות ויזואליים בלתי אפשריים — מדיוק אמנותי של בימוי אנושי ועד למאסטר ב-8K.',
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
    title: 'אפקס אדום: אבולוציית התנועה',
    client: 'אפקס מוטורס העולמית',
    category: 'Commercial',
    thumbnailUrl: '/src/assets/images/maison_ai_prompt_after_1798717526319.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '01:45',
    year: '2026',
    description: 'סרט השקה שנוצר במלואו בבינה מלאכותית גנרטיבית בהובלת בימוי קולנועי קפדני: משטחי שיש רטובים, קרני שמש זהובות ומתכת שני מבריקה ללא יום צילום פיזי אחד.',
    awards: ['קאן ליאונז - זהב בחדשנות AI', 'פרס קליו הגדול 2026'],
    featured: true,
    director: 'שי דיין',
    tags: ['וידאו AI', 'רכב', '8K']
  },
  {
    id: 'art-2',
    title: 'זהב נוזלי ותודעה',
    client: 'Maison M Originals',
    category: 'Experimental',
    thumbnailUrl: '/src/assets/images/maison_ai_neural_cinema_1798717525980.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: '02:18',
    year: '2026',
    description: 'מסה חזותית על המפגש בין פיסול אובסידיאן, גלי זהב ובינה מלאכותית — חקר של אור, תנועה וקצב אנושי בתוך חלל ארכיטקטוני מונומנטלי.',
    awards: ['פסטיבל הקולנוע העתידני - יצירה מצטיינת'],
    featured: true,
    director: 'אלנה רוסטובה',
    tags: ['אמנות AI', 'אדריכלות', 'אוונגרד']
  },
  {
    id: 'art-3',
    title: 'תמצית האודם: מסע בושם',
    client: 'בית האופנה נואר פריז',
    category: 'Fashion',
    thumbnailUrl: '/src/assets/images/maison_ai_couture_film_1798717528064.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: '01:20',
    year: '2026',
    description: 'סימולציית זכוכית שני נוזלית בחוסר משקל סביב כדור זהב מוברש. נוצר בצינור וידאו גנרטיבי מותאם אישית בשמירה מוחלטת על עקביות החומר והמותג.',
    awards: ['פסטיבל סרטי האופנה פריז - בחירת השופטים'],
    featured: true,
    director: 'אריה צ׳ן',
    tags: ['אופנה', 'יוקרה', 'סימולציית AI']
  },
  {
    id: 'art-4',
    title: 'מטמורפוזה במשי שני',
    client: 'אטלייה מילאנו',
    category: 'Fashion',
    thumbnailUrl: '/src/assets/images/maison_art_silk_1798717182548.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: '02:10',
    year: '2026',
    description: 'קולקציית עילית בתנועה רכה ורציפה בחלל כהה — שילוב של דגימות בד אמיתיות ואימון סגנון ייעודי למותג.',
    awards: ['פסטיבל ברלין - הבימוי הטוב ביותר'],
    featured: false,
    director: 'אריה צ׳ן',
    tags: ['אופנה', 'בד', 'AI']
  },
  {
    id: 'art-5',
    title: 'במה וירטואלית: אור ומסך',
    client: 'Maison M Labs',
    category: 'VFX & CGI',
    thumbnailUrl: '/src/assets/images/maison_art_stage_1798717183682.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '03:20',
    year: '2025',
    description: 'שילוב היברידי של שחקנים אמיתיים על במת LED עם סביבות שנוצרו בזמן אמת באמצעות מנועי וידאו ובינה מלאכותית.',
    awards: ['פרס VES 2026 - קומפוזיטינג מצטיין'],
    featured: false,
    director: 'מרקוס ואנס',
    tags: ['אולפן LED', 'VFX', 'היברידי']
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
    message: 'אנו משיקים את הרכב החשמלי החדש שלנו ברבעון 3 וזקוקים לקמפיין קולנועי עתיר אפקטים והפקת אולפן וירטואלי.',
    status: 'Proposal Sent',
    createdAt: '2026-12-28T10:30:00Z',
    notes: [
      { id: 'n-1', text: 'שיחת היכרות ראשונית מצוינת. נשלחה הצעת מחיר מלאה.', date: '2026-12-29 14:15', author: 'שי דיין (Super Admin)' }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: 'Maison M לא רק הפיקו עבורנו פרסומת; הם הגדירו מחדש את כל היקום הוויזואלי של המותג שלנו.',
    clientName: 'ארתור פנדלטון',
    clientTitle: 'סמנכ״ל שיווק ראשי',
    company: 'אפקס מוטורס העולמית',
    avatarUrl: '/src/assets/images/maison_founder_portrait_1798717184232.jpg'
  }
];
