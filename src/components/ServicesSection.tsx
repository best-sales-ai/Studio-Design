import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

const SERVICES = [
  {
    index: '01',
    label: 'הפקת ליבה',
    title: 'סרטי אקשן ומותג ב-AI',
    description:
      'קמפיינים וטריילרים קולנועיים מלאים שנוצרים בבינה מלאכותית — בקנה מידה של שובר קופות ובקצב הפקה מהיר פי עשרה מסט צילום פיזי.',
    deliverable: 'מאסטר 4K · 8K HDR',
  },
  {
    index: '02',
    label: 'יצירת עולמות',
    title: 'סביבות דמיון וארכיטקטורה',
    description:
      'היכלות ענק, מנהרות גשם, נופים עתידניים והפקות LED וירטואליות המותאמות במדויק למוצר או לסיפור של המותג שלך.',
    deliverable: 'Pre-Vis + רנדר מלא',
  },
  {
    index: '03',
    label: 'אופנה ויוקרה',
    title: 'הילוך איטי וסימולציית חומר',
    description:
      'צילומי משי, זכוכית, זהב נוזלי, בושם ודמויות עקביות המאומנות בשפה החזותית הבלעדית של בית האופנה או המותג.',
    deliverable: 'עקביות מותג מלאה',
  },
  {
    index: '04',
    label: 'פוסט וגימור',
    title: 'עריכה, צבע וסאונד דרמטי',
    description:
      'חיתוך קצב קולנועי, דירוג צבע בסטנדרט שחור-זהב-שני, פסקול ועיצוב סאונד מרחבי להכנה מיידית לשידור בכל פלטפורמה.',
    deliverable: 'מוכן למסך וקמפיין',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="services"
      className="py-24 md:py-36 bg-transparent border-t border-white/10"
      dir="rtl"
    >
      <div className="cinema-container space-y-16">
        {/* Exact 12-Col Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#D4AF37]">
                יכולות ומעטפת הפקה
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06] text-balance">
                מהתסריט ועד ההקרנה.
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={onOpenBooking}
                className="flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#D4AF37] transition-colors border-b border-[#D4AF37]/60 pb-2 whitespace-nowrap cursor-pointer"
              >
                <span>בקש הצעת מחיר מותאמת</span>
                <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Unified Liquid Glass Services Index */}
        <div className="relative rounded-[28px] lg-surface lg-sheen divide-y divide-white/10 overflow-hidden">
          {SERVICES.map((service, idx) => (
            <ScrollReveal key={service.index} delay={idx * 0.05}>
              <button
                onClick={onOpenBooking}
                className="group relative w-full text-right py-9 md:py-11 px-6 sm:px-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center transition-colors duration-200 hover:bg-white/[0.06] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
              >
                {/* Hover top crimson-gold hairline sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-[1px] w-0 group-hover:w-full bg-gradient-to-l from-[#D4AF37] via-[#fafafa]/60 to-[#B22222] transition-all duration-500 ease-out"
                />

                {/* Index */}
                <div className="lg:col-span-1 flex items-center justify-between lg:block">
                  <span className="font-mono text-sm font-bold text-[#D4AF37] tabular-nums">
                    {service.index}
                  </span>
                  <span className="lg:hidden text-xs text-neutral-500">
                    {service.label}
                  </span>
                </div>

                {/* Title & Label */}
                <div className="lg:col-span-4 space-y-1.5">
                  <span className="hidden lg:block text-xs text-neutral-500">
                    {service.label}
                  </span>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="lg:col-span-5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverable & Action */}
                <div className="lg:col-span-2 flex items-center justify-between lg:flex-col lg:items-end gap-2">
                  <span className="text-xs text-neutral-400 font-mono" dir="ltr">
                    {service.deliverable}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                    <span>תיאום הפקה</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
