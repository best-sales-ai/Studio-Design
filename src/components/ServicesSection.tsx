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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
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
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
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
      className={`relative w-full overflow-hidden bg-[#141312] ${chapter.aspectClass}`}
    >
      <img
        src={chapter.imageUrl}
        alt={chapter.title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          hovered ? 'scale-[1.02]' : 'scale-100'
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
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 text-[#F7F5F0] text-[11px] tracking-wider opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Play className="w-3 h-3 fill-[#F7F5F0]" />
        <span>תצוגה בתנועה</span>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-[#F7F5F0] text-[#1A1918]"
      dir="rtl"
    >
      <div className="cinema-container space-y-20 md:space-y-28">
        {/* Editorial Intro Thesis */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED8CE] pb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#7A736A]">
                תהליך היצירה והאמנות
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1A1918] tracking-tight leading-[1.06] text-balance">
                מהקונספט ועד המאסטר.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-base text-[#4A4641] leading-relaxed">
                הטכנולוגיה היא שיטת העבודה שלנו — היצירה הקולנועית היא התוצאה. כל פרויקט נבנה כיחידה אמנותית שלמה, מהתסריט ועד לדירוג הצבע.
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action text-sm font-normal text-[#1A1918] whitespace-nowrap cursor-pointer"
              >
                <span>שיחת ייעוץ להפקה</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetrical Visual Storytelling Chapters */}
        <div className="divide-y divide-[#DED8CE] border-b border-[#DED8CE]">
          {CRAFT_CHAPTERS.map((chapter) => (
            <ScrollReveal key={chapter.index}>
              <article className="group py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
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
                  className={`space-y-6 text-right ${
                    chapter.reverse
                      ? 'lg:col-span-6 lg:order-1'
                      : 'lg:col-span-5'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs text-[#7A736A]">
                    <span className="font-mono tabular-nums" dir="ltr">
                      {chapter.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tracking-wide">{chapter.discipline}</span>
                  </div>

                  <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A1918] leading-[1.15] text-balance">
                    {chapter.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#4A4641] leading-relaxed">
                    {chapter.narrative}
                  </p>

                  <p className="pt-4 border-t border-[#DED8CE] font-mono text-xs text-[#7A736A]" dir="ltr">
                    {chapter.craftNote}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Quiet Editorial Closing Invitation */}
        <ScrollReveal>
          <div className="py-12 md:py-20 text-center max-w-2xl mx-auto space-y-6">
            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A1918]">
              פרויקט בהתאמה אישית לבית המותג.
            </h3>
            <p className="text-sm text-[#6B655E] leading-relaxed">
              לתיאום שיחת היכרות והצגת תיק עבודות פרטי עם הבמאי והצוות.
            </p>
            <div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="editorial-link-action text-sm font-medium text-[#1A1918] cursor-pointer"
              >
                <span>הזמנת הפקה</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
