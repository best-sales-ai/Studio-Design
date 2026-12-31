import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import cinemaActionHero from '../assets/images/cinema_action_hero_1798718038971.jpg';
import realColoristSuite from '../assets/images/real_colorist_suite_1798718542727.jpg';
import realFashionStudio from '../assets/images/real_fashion_studio_1798718543204.jpg';
import realFounderPortrait from '../assets/images/real_founder_portrait_1798718544334.jpg';
import maisonArtStage from '../assets/images/maison_art_stage_1798717183682.jpg';

interface HomeDirectoryProps {
  onOpenBooking: () => void;
}

const PAGES = [
  {
    to: '/scenes',
    label: '01 · עלילה קולנועית',
    title: 'סצנות אקשן',
    description: 'מסע חזותי של שלוש מערכות קולנועיות בהובלת תנועת מצלמה חיה ובימוי מקורי.',
    image: cinemaActionHero,
    span: 'lg:col-span-7',
  },
  {
    to: '/showreel',
    label: '02 · פיצול זמן אמת',
    title: 'שואוריל',
    description: 'השוואה חיה בין צילום סט גולמי לעולם הסופי לאחר עיצוב צבע, אור ו-AI.',
    image: realColoristSuite,
    span: 'lg:col-span-5',
  },
  {
    to: '/gallery',
    label: '03 · ארכיון נבחר',
    title: 'גלריה',
    description: 'אוסף ההפקות, הפרסומות והסרטים המובילים של הבית עם סינון לפי קטגוריה.',
    image: realFashionStudio,
    span: 'lg:col-span-4',
  },
  {
    to: '/studio',
    label: '04 · מאחורי המצלמה',
    title: 'הסטודיו',
    description: 'החזון האמנותי, הבמאים והפילוסופיה שמחברת קולנוע קלאסי לבינה מלאכותית.',
    image: realFounderPortrait,
    span: 'lg:col-span-4',
  },
  {
    to: '/services',
    label: '05 · שיתופי פעולה',
    title: 'שירותים',
    description: 'חבילות הפקה למותגי יוקרה, קמפיינים בינלאומיים והשקות קולנועיות בהתאמה אישית.',
    image: maisonArtStage,
    span: 'lg:col-span-4',
  },
];

export const HomeDirectory: React.FC<HomeDirectoryProps> = ({ onOpenBooking }) => {
  return (
    <section id="home-directory" className="relative py-20 md:py-28 bg-transparent" dir="rtl">
      <div className="cinema-container space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-2.5 max-w-xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#D4AF37]">
              סיור בבית ההפקה
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-white leading-tight">
              בחרו חדר וצאו למסע.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="lg-btn-gold self-start md:self-auto flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>תיאום שיחת הפקה</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {PAGES.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className={`${page.span} group relative rounded-[26px] lg-surface lg-sheen p-2 overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]`}
            >
              <div className="relative aspect-[16/10] w-full rounded-[19px] overflow-hidden bg-black">
                <img
                  src={page.image}
                  alt={page.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-[#050507]/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col gap-2 text-right">
                  <span className="font-mono text-[11px] text-[#D4AF37] tracking-[0.08em]">
                    {page.label}
                  </span>
                  <div className="flex items-end justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                        {page.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-md">
                        {page.description}
                      </p>
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-[#050505] group-hover:border-[#D4AF37] transition-all">
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
