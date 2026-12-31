import React from 'react';
import { Film, ArrowLeft, Instagram, Twitter, Youtube, Linkedin, Mail, Phone, Lock } from 'lucide-react';
import { StudioProfile } from '../types';

interface FooterProps {
  studioProfile: StudioProfile;
  onOpenPrivacy: (type: 'privacy' | 'terms') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ studioProfile, onOpenPrivacy, onOpenAdmin }) => {
  return (
    <footer className="bg-[#070a12] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10 text-right">
        {/* Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            {studioProfile.logoUrl ? (
              <img src={studioProfile.logoUrl} alt="Logo" className="w-9 h-9 rounded-xl object-cover" />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-indigo-600 p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#0b0f19] rounded-[11px] flex items-center justify-center">
                  <Film className="w-4 h-4 text-amber-400" />
                </div>
              </div>
            )}
            <span className="font-heading text-lg font-bold tracking-wider text-white">
              {studioProfile.studioName}
            </span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            {studioProfile.bio}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#instagram" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#twitter" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#youtube" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#linkedin" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">ניווט מהיר</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><a href="#gallery" className="hover:text-amber-400 transition-colors">גלריית יצירות</a></li>
            <li><a href="#studio" className="hover:text-amber-400 transition-colors">הסטודיו והבמות</a></li>
            <li><a href="#services" className="hover:text-amber-400 transition-colors">שירותי הפקה</a></li>
            <li><a href="#manifesto" className="hover:text-amber-400 transition-colors">חזון ופרסים</a></li>
          </ul>
        </div>

        {/* Contact Details from Studio Profile */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">פרטי התקשרות</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={`mailto:${studioProfile.email}`} className="hover:text-amber-400 transition-colors" dir="ltr">
                {studioProfile.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={`tel:${studioProfile.phone}`} className="hover:text-amber-400 transition-colors" dir="ltr">
                {studioProfile.phone}
              </a>
            </li>
            <li><strong>כתובת:</strong> רוטשילד 45, תל אביב / רייקיאוויק</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider">כתב העת של הסטודיו</h4>
          <p className="text-slate-400 text-xs">הירשם לקבלת הקרנות פרטיות, מקרי בוחן ומאמרים מקצועיים.</p>
          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder="הכנס כתובת אימייל..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-right"
            />
            <button className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© {new Date().getFullYear()} סטודיו {studioProfile.studioName}. כל הזכויות שמורות.</p>
        <div className="flex items-center gap-6 mt-4 sm:mt-0">
          <button onClick={() => onOpenPrivacy('privacy')} className="hover:text-slate-400 transition-colors">מדיניות פרטיות</button>
          <button onClick={() => onOpenPrivacy('terms')} className="hover:text-slate-400 transition-colors">תנאי שימוש</button>
          <span className="text-emerald-400 flex items-center gap-1 font-medium">נגיש בתקן WCAG 2.1</span>
          <button 
            onClick={onOpenAdmin}
            className="flex items-center gap-1 text-slate-400 hover:text-indigo-400 transition-colors mr-auto"
            title="כניסת מנהלים לפורטל CRM"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>CRM מנהלים</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
