import React, { useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';
import realCinemaHero from '../assets/images/real_cinema_hero_1798718541823.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realCarShoot from '../assets/images/real_car_shoot_1798718543251.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

interface CraftChapter {
  index: string;
  discipline: string;
  title: string;
  narrative: string;
  craftNote: string;
  imageUrl: string;
  videoUrl: string;
  aspectClass: string;
  reverse?: boolean;
}

const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    index: '01',
    discipline: 'בימוי וקונספט',
    title: 'שפה קולנועית אחת, מהרעיון ועד הסט.',
    narrative:
      'כל הפקה מתחילה בקו מחשבה אמנותי צלול: תסריט מאופק, קצב נשימה מדויק וגיבוש זהות חזותית שנשארת נאמנה לאופיו של המותג לאורך כל הפריימים.',
    craftNote: 'Art Direction · Narrative Structure · Casting',
    imageUrl: realCinemaHero,
    videoUrl: '/videos/atelier_stage.mp4',
    aspectClass: 'aspect-[16/10]',
    reverse: false,
  },
  {
    index: '02',
    discipline: 'אופנה ותנועה',
    title: 'בד, פורטרט ונוכחות אנושית.',
    narrative:
      'העמדה תנועתית רכה ותשומת לב לפרטים הקטנים של טקסטיל, תנועה וקווי מתאר — בגישה המאפיינת צילומי אופנה ומגזינים אירופאיים עכשוויים.',
    craftNote: 'Fashion Films · Tactile Detail · Portraiture',
    imageUrl: realFashionStudio,
    videoUrl: '/videos/noir_fashion.mp4',
    aspectClass: 'aspect-[4/5]',
    reverse: true,
  },
  {
    index: '03',
    discipline: 'אדריכלות אור ולוקיישן',
    title: 'תאורה טבעית ועולמות בתנועה.',
    narrative:
      'שילוב מדויק בין צילומי חוץ אותנטיים להרחבות סביבה חכמות — כדי לברוא חללים, תנאי תאורה ואווירה מדויקת מבלי להתפשר על תחושת המציאות.',
    craftNote: '35mm Perspective · Set Extension · Location',
    imageUrl: realCarShoot,
    videoUrl: '/videos/paris_pursuit.mp4',
    aspectClass: 'aspect-[16/10]',
    reverse: false,
  },
  {
    index: '04',
    discipline: 'עריכה, צבע ופסקול',
    title: 'איפוק בגימור הסופי.',
    narrative:
      'בחדר העריכה נבנה הקצב השקט של הסרט: מעברים מדודים, פלטת צבעים ניטרלית ומאוזנת ועיצוב סאונד מרחבי המעניק עומק לכל הקרנה.',
    craftNote: 'Color Grading · Soundscapes · Master Delivery',
    imageUrl: realColoristSuite,
    videoUrl: '/videos/color_suite.mp4',
    aspectClass: 'aspect-[4/3]',
    reverse: true,
  },
];

const CraftPlate: React.FC<{ chapter: CraftChapter }> = ({ chapter }) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setVideoReady(false);
      }}
      className={`relative w-full overflow-hidden bg-[#121110] editorial-depth-media ${chapter.aspectClass}`}
    >
      <img
        src={chapter.imageUrl}
        alt={chapter.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          hovered ? 'scale-[1.025]' : 'scale-100'
        } ${hovered && videoReady ? 'opacity-0' : 'opacity-100'}`}
      />
      {hovered && (
        <video
          src={chapter.videoUrl}
          poster={chapter.imageUrl}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#121110]/70 backdrop-blur-sm text-[#FCFBF8] text-[11px] tracking-wider opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Play className="w-3 h-3 fill-[#FCFBF8]" />
        <span>תצוגה בתנועה</span>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-[#F5F2EC] text-[#111110]"
      dir="rtl"
    >
      <div className="cinema-container space-y-14 md:space-y-20">
        {/* Editorial Intro Thesis */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end border-b border-[#D9D2C6] pb-8">
            <div className="lg:col-span-7 space-y-3">
              <p className="type-kicker">תהליך היצירה והאמנות</p>
              <h1 className="font-serif-editorial type-display-hero font-normal text-[#111110] text-balance">
                מהקונספט ועד המאסטר.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#34312D] leading-relaxed">
                הטכנולוגיה היא שיטת העבודה שלנו — היצירה הקולנועית היא התוצאה. כל פרויקט נבנה כיחידה אמנותית שלמה, מהתסריט ועד לדירוג הצבע.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="group editorial-link-action text-sm font-medium text-[#111110] whitespace-nowrap cursor-pointer"
              >
                <span>שיחת ייעוץ להפקה</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetrical 12-Column Visual Storytelling Chapters */}
        <div className="space-y-10 md:space-y-14">
          {CRAFT_CHAPTERS.map((chapter) => (
            <ScrollReveal key={chapter.index}>
              <article className="group editorial-depth-card p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Media Plate */}
                <div
                  className={
                    chapter.reverse
                      ? 'lg:col-span-6 lg:order-2'
                      : 'lg:col-span-7'
                  }
                >
                  <CraftPlate chapter={chapter} />
                </div>

                {/* Editorial Story Column */}
                <div
                  className={`space-y-5 text-right ${
                    chapter.reverse
                      ? 'lg:col-span-6 lg:order-1'
                      : 'lg:col-span-5'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs text-[#5A544C]">
                    <span className="font-mono font-medium text-[#5E4534] tabular-nums" dir="ltr">
                      {chapter.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tracking-wide font-medium text-[#34312D]">{chapter.discipline}</span>
                  </div>

                  <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#111110] leading-[1.15] text-balance">
                    {chapter.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#34312D] leading-relaxed">
                    {chapter.narrative}
                  </p>

                  <p className="pt-4 border-t border-[#D9D2C6] font-mono text-xs text-[#5A544C]" dir="ltr">
                    {chapter.craftNote}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Quiet Editorial Closing Invitation */}
        <ScrollReveal>
          <div className="editorial-depth-card max-w-4xl mx-auto p-10 sm:p-14 text-center space-y-6">
            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#111110]">
              פרויקט בהתאמה אישית לבית המותג.
            </h3>
            <p className="text-sm sm:text-base text-[#34312D] leading-relaxed max-w-lg mx-auto">
              לתיאום שיחת היכרות והצגת תיק עבודות פרטי עם הבמאי והצוות.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-btn-primary px-8 py-3.5 text-sm font-medium inline-flex items-center gap-3 cursor-pointer"
              >
                <span>הזמנת הפקה</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

