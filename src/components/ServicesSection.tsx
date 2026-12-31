import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

const SERVICES = [
  {
    index: '01',
    label: 'בימוי והפקה',
    title: 'סרטי מותג וקמפיינים בקולנוע עכשווי',
    description:
      'הפקות וידאו מלאות המשלבות בימוי מדויק ויצירת שפה ויזואלית עקבית — בקצב וגמישות מותאמים להשקות בינלאומיות.',
    deliverable: '4K · 8K HDR',
  },
  {
    index: '02',
    label: 'ארכיטקטורת אור',
    title: 'בניית עולמות וחללים ויזואליים',
    description:
      'סביבות מינימליסטיות, אדריכלות אירופאית ותנועת מצלמה מוקפדת המותאמת במדויק לאופי הקולקציה או המוצר.',
    deliverable: 'Pre-Vis + Master',
  },
  {
    index: '03',
    label: 'אופנה ויוקרה',
    title: 'טקסטיל, תנועה ודיוק חומרי',
    description:
      'תנועת בד רכה, השתקפויות זכוכית וצילום פורטרטים בשפה המזוהה עם בתי אופנה ובשמים בינלאומיים.',
    deliverable: 'Brand Consistency',
  },
  {
    index: '04',
    label: 'פוסט וגימור',
    title: 'עריכה, צבע ועיצוב פסקול',
    description:
      'קצב עריכה מאופק, דירוג צבע ניטרלי וחם ועיצוב סאונד מרחבי להקרנות, תערוכות ופלטפורמות דיגיטליות.',
    deliverable: 'Campaign Ready',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-[#F7F5F0] text-[#1A1918]"
      dir="rtl"
    >
      <div className="cinema-container space-y-16">
        {/* 12-Col Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DED8CE] pb-10">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7A736A]">
                יכולות הפקה ויצירה
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1A1918] tracking-tight leading-[1.08] text-balance">
                מהקונספט ועד המאסטר.
              </h1>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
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

        {/* Crisp Architectural Services Index */}
        <div className="divide-y divide-[#DED8CE] border-b border-[#DED8CE]">
          {SERVICES.map((service, idx) => (
            <ScrollReveal key={service.index} delay={idx * 0.05}>
              <button
                type="button"
                onClick={onOpenBooking}
                className="group w-full text-right py-9 md:py-11 px-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center transition-colors duration-200 hover:bg-[#EFECE6]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918]"
              >
                <div className="lg:col-span-1 flex items-center justify-between lg:block">
                  <span className="font-mono text-xs text-[#7A736A] tabular-nums">
                    {service.index}
                  </span>
                  <span className="lg:hidden text-xs text-[#7A736A]">
                    {service.label}
                  </span>
                </div>

                <div className="lg:col-span-4 space-y-1.5">
                  <span className="hidden lg:block text-xs text-[#7A736A]">
                    {service.label}
                  </span>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1A1918] group-hover:opacity-70 transition-opacity">
                    {service.title}
                  </h2>
                </div>

                <p className="lg:col-span-5 text-sm sm:text-base text-[#4A4641] leading-relaxed">
                  {service.description}
                </p>

                <div className="lg:col-span-2 flex items-center justify-between lg:flex-col lg:items-end gap-2">
                  <span className="text-xs text-[#7A736A] font-mono" dir="ltr">
                    {service.deliverable}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#1A1918]">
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
