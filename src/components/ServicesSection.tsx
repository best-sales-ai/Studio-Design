import React from 'react';
import { Video, Cpu, Wand2, Volume2, ArrowLeft } from 'lucide-react';
import { ScrollReveal, TiltCard3D } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const services = [
    {
      index: '01',
      icon: <Video className="w-5 h-5 text-[#D4AF37]" />,
      title: 'פרסומות וסרטי מותג ב-AI',
      description: 'קמפיינים קולנועיים מלאים שנוצרים בבינה מלאכותית — מהיר יותר, נועז יותר ובסטנדרט חזותי של קולנוע בינלאומי.',
      label: 'הפקת ליבה',
    },
    {
      index: '02',
      icon: <Cpu className="w-5 h-5 text-[#B22222]" />,
      title: 'עולמות דמיון ובמה וירטואלית',
      description: 'עיצוב סביבות אדריכליות ונופים בלתי אפשריים לצילום רגיל, עם שילוב מושלם מול מוצרים או שחקנים אמיתיים.',
      label: 'יצירת עולמות',
    },
    {
      index: '03',
      icon: <Wand2 className="w-5 h-5 text-white" />,
      title: 'סרטי אופנה, בושם ודמויות AI',
      description: 'סימולציות בד ונוזלים בחוסר משקל, דמויות עקביות ושפה ויזואלית ייחודית המאומנת בלעדית עבור המותג שלך.',
      label: 'מותאם למותג',
    },
    {
      index: '04',
      icon: <Volume2 className="w-5 h-5 text-[#D4AF37]" />,
      title: 'דירוג צבע, עריכה וסאונד מקורי',
      description: 'פוסט-פרודקשן מלא: קצב עריכה מדויק, פסקול ועיצוב סאונד מרחבי, והכנה לשידור ברזולוציית 4K ו-8K HDR.',
      label: 'מאסטר סופי',
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10 bg-[#050505]"
      dir="rtl"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF37]">
              יכולות הסטודיו
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight text-balance">
              שירותי הפקה מקיפים
            </h2>
            <p className="text-neutral-400 text-base max-w-xl leading-relaxed">
              מהתסריט והטרום-הדמיה ועד לסרט AI גמור, מדורג צבע ומוכן לשידור בכל מסך.
            </p>
          </div>
          <button
            onClick={onOpenBooking}
            className="self-start md:self-auto flex items-center gap-2 text-[#D4AF37] hover:text-white font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>בקש הצעת מחיר מותאמת</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <ScrollReveal key={service.index} delay={index * 0.07}>
            <TiltCard3D
              maxTilt={4}
              onClick={onOpenBooking}
              className="group bg-[#0e0e0e] border border-white/10 hover:border-[#D4AF37]/45 rounded-2xl p-8 space-y-6 transition-colors duration-300 flex flex-col justify-between h-full cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {service.index}.
                    </span>
                    <span className="text-xs text-[#D4AF37] font-medium">
                      {service.label}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {service.icon}
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-neutral-500">התאמה אישית לפרויקט</span>
                <span className="font-semibold text-white group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <span>לתיאום פגישה</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </TiltCard3D>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
