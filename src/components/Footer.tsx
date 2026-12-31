import React from 'react';
import { ArrowLeft, Instagram, Twitter, Youtube, Linkedin, Mail, Phone, Lock } from 'lucide-react';
import { StudioProfile } from '../types';

interface FooterProps {
  studioProfile: StudioProfile;
  onOpenPrivacy: (type: 'privacy' | 'terms') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ studioProfile, onOpenPrivacy, onOpenAdmin }) => {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10 text-right">
        {/* Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5">
            {studioProfile.logoUrl && (
              <img
                src={studioProfile.logoUrl}
                alt={studioProfile.studioName}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-lg object-cover border border-[#D4AF37]/40"
              />
            )}
            <span className="font-heading text-lg font-bold tracking-wider text-white">
              {studioProfile.studioName}
            </span>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed">
            {studioProfile.bio}
          </p>
          <div className="flex items-center gap-2.5 pt-2">
            <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-neutral-300 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#twitter" aria-label="Twitter" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-neutral-300 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#youtube" aria-label="YouTube" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#B22222] hover:text-white flex items-center justify-center text-neutral-300 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-neutral-300 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm">ניווט מהיר</h4>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li><a href="#showreel" className="hover:text-[#D4AF37] transition-colors">שואוריל תנועה</a></li>
            <li><a href="#ai-lab" className="hover:text-[#D4AF37] transition-colors">מעבדת AI</a></li>
            <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">גלריית יצירות</a></li>
            <li><a href="#studio" className="hover:text-[#D4AF37] transition-colors">הסטודיו</a></li>
            <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">שירותי הפקה</a></li>
          </ul>
        </div>

        {/* Contact Details from Studio Profile */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm">פרטי התקשרות</h4>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`mailto:${studioProfile.email}`} className="hover:text-[#D4AF37] transition-colors" dir="ltr">
                {studioProfile.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`tel:${studioProfile.phone}`} className="hover:text-[#D4AF37] transition-colors" dir="ltr">
                {studioProfile.phone}
              </a>
            </li>
            <li>תל אביב · פריז · רייקיאוויק</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="font-heading font-semibold text-white text-sm">עדכוני סטודיו</h4>
          <p className="text-neutral-400 text-xs leading-relaxed">
            הירשם לקבלת הקרנות פרטיות ועבודות AI חדשות.
          </p>
          {subscribed ? (
            <p className="text-xs font-medium text-[#D4AF37] py-2">
              נרשמת בהצלחה לרשימת ההקרנות הפרטיות.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="הכנס כתובת אימייל..."
                className="w-full bg-[#0e0e0e] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37] text-right"
              />
              <button
                type="submit"
                aria-label="הרשמה לעדכונים"
                className="bg-[#D4AF37] hover:bg-[#e1c158] text-black font-bold px-4 py-2.5 rounded-xl transition-colors shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} {studioProfile.studioName}. כל הזכויות שמורות.</p>
        <div className="flex items-center gap-6">
          <button onClick={() => onOpenPrivacy('privacy')} className="hover:text-white transition-colors cursor-pointer">
            מדיניות פרטיות
          </button>
          <button onClick={() => onOpenPrivacy('terms')} className="hover:text-white transition-colors cursor-pointer">
            תנאי שימוש
          </button>
          <span className="text-[#D4AF37] font-medium">WCAG 2.1</span>
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1 text-neutral-500 hover:text-[#D4AF37] transition-colors cursor-pointer"
            title="כניסת מנהלים"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>כניסת מנהלים</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
