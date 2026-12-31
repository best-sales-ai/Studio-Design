import React from 'react';
import { ArrowLeft, Instagram, Twitter, Youtube, Linkedin, Lock } from 'lucide-react';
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
    <footer className="bg-[#050505] border-t border-white/15 pt-20 pb-12" dir="rtl">
      <div className="cinema-container space-y-16">
        {/* 12-Column End-Credits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-right">
          {/* Brand Column (4 cols) */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              {studioProfile.logoUrl && (
                <img
                  src={studioProfile.logoUrl}
                  alt={studioProfile.studioName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 object-cover border border-[#D4AF37]/40"
                />
              )}
              <span className="font-serif-editorial text-2xl font-bold tracking-[0.06em] text-white">
                {studioProfile.studioName}
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              {studioProfile.bio}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 border border-white/15 hover:border-[#B22222] hover:text-[#e05252] flex items-center justify-center text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center text-neutral-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-white text-xs tracking-wider">ניווט</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="#acts" className="hover:text-[#D4AF37] transition-colors">רצף סצנות</a></li>
              <li><a href="#showreel" className="hover:text-[#D4AF37] transition-colors">שואוריל</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">ארכיון סרטים</a></li>
              <li><a href="#studio" className="hover:text-[#D4AF37] transition-colors">הסטודיו</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">יכולות</a></li>
            </ul>
          </div>

          {/* Contact (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-white text-xs tracking-wider">פרטי התקשרות</h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <a href={`mailto:${studioProfile.email}`} className="hover:text-[#D4AF37] transition-colors" dir="ltr">
                  {studioProfile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${studioProfile.phone}`} className="hover:text-[#D4AF37] transition-colors" dir="ltr">
                  {studioProfile.phone}
                </a>
              </li>
              <li className="text-neutral-500">תל אביב · פריז · רייקיאוויק</li>
            </ul>
          </div>

          {/* Newsletter (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-white text-xs tracking-wider">הקרנות פרטיות</h4>
            <p className="text-neutral-400 text-xs leading-relaxed">
              הצטרף לרשימת המנויים לקבלת גישה מוקדמת לסרטי AI חדשים.
            </p>
            {subscribed ? (
              <p className="text-xs font-semibold text-[#D4AF37] py-2 border-b border-[#D4AF37]/40">
                נרשמת בהצלחה לרשימת ההקרנות.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-stretch">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="כתובת אימייל"
                  className="w-full bg-[#0a0a0a] border border-white/15 border-l-0 px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37] text-right"
                />
                <button
                  type="submit"
                  aria-label="הרשמה לעדכונים"
                  className="bg-[#D4AF37] hover:bg-[#e5c455] text-[#050505] font-bold px-4 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom End-Credits Line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {studioProfile.studioName}. כל הזכויות שמורות.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => onOpenPrivacy('privacy')} className="hover:text-white transition-colors cursor-pointer">
              מדיניות פרטיות
            </button>
            <button onClick={() => onOpenPrivacy('terms')} className="hover:text-white transition-colors cursor-pointer">
              תנאי שימוש
            </button>
            <span className="text-[#D4AF37] font-medium">WCAG 2.1</span>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-neutral-500 hover:text-[#D4AF37] transition-colors cursor-pointer"
              title="כניסת מנהלים"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>כניסת מנהלים</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
