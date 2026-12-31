import React from 'react';
import { Video, Cpu, Wand2, Volume2, ArrowLeft } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const services = [
    {
      icon: <Video className="w-6 h-6 text-amber-400" />,
      title: 'סרטי פרסום ומותג',
      description: 'סרטוני קอนספט מסחריים ברמה הגבוהה ביותר שנועדו לכבוש קהלים גלובליים ולהעלות את קרנו של המותג בטלוויזיה ובדיגיטל.',
      tag: 'הפקת ליבה'
    },
    {
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      title: 'הפקות וירטואליות ואולפני LED',
      description: 'אפקטים חזותיים בזמן אמת המופעלים באמצעות Unreal Engine 5.4, המעבירים את השחקנים לעולמות וירטואליים מרהיבים.',
      tag: 'במה 01'
    },
    {
      icon: <Wand2 className="w-6 h-6 text-purple-400" />,
      title: 'אפקטים ויזואליים ו-CGI מתקדם',
      description: 'סימולציות תלת-ממד ריאליסטיות, דמויות דיגיטליות, דינמיקת נוזלים וקומפוזיציה קפדנית לקולנוע ופרסום יוקרתי.',
      tag: 'פוסט-פרודקשן'
    },
    {
      icon: <Volume2 className="w-6 h-6 text-emerald-400" />,
      title: 'סאונד מרחבי ומיתוג קולי',
      description: 'מרחבי שמע סוחפים בטכנולוגיית Dolby Atmos, פסקולים תזמורתיים מקוריים ועיצוב סאונד מותאם אישית.',
      tag: 'אודיו'
    }
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10" dir="rtl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">יכולות הסטודיו</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
            שירותי הפקה מקיפים
          </h2>
          <p className="text-slate-400 text-base max-w-xl">
            מהטיפול הקריאייטיבי הראשוני ועד לעריכת הצבע הסופית ומיקס הסאונד המרחבי, אנו מספקים מעטפת ביצוע מלאה.
          </p>
        </div>
        <button
          onClick={onOpenBooking}
          className="flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors group"
        >
          <span>בקש תיק שירותים מלא</span>
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-[#111827] border border-white/10 hover:border-amber-500/40 rounded-3xl p-8 space-y-6 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className="px-3 py-1 bg-white/5 text-slate-300 text-xs rounded-full border border-white/10 font-medium">
                  {service.tag}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">התאמה אישית לפרויקט</span>
              <button
                onClick={onOpenBooking}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <span>לפרטים והצעת מחיר</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
