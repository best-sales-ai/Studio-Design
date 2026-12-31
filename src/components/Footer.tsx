import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Instagram, Twitter, Youtube, Linkedin, Lock } from 'lucide-react';
import { StudioProfile } from '../types';
import { StudioWordmark, formatInlineStudioName } from './StudioWordmark';
import { sanitizeBrandImageSrc, MAX_LOGO_DATA_URL_LENGTH } from '../utils/url';

interface FooterProps {
  studioProfile: StudioProfile;
  onOpenPrivacy: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ studioProfile, onOpenPrivacy }) => {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const safeLogoUrl = sanitizeBrandImageSrc(studioProfile.logoUrl, '', MAX_LOGO_DATA_URL_LENGTH);

  return (
    <footer className="lg-surface-strong border-x-0 border-b-0 pt-20 pb-12" dir="rtl">
      <div className="cinema-container space-y-16">
        {/* 12-Column End-Credits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-right">
          {/* Brand Column (4 cols) */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              {safeLogoUrl && (
                <img
                  src={safeLogoUrl}
                  alt={formatInlineStudioName(studioProfile.studioName)}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/50"
                />
              )}
              <StudioWordmark name={studioProfile.studioName} size="footer" />
            </div>
            <p className="text-neutral-300/80 text-sm leading-relaxed max-w-sm">
              {studioProfile.bio}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full lg-btn-glass hover:text-[#D4AF37] flex items-center justify-center text-neutral-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-full lg-btn-glass hover:text-[#D4AF37] flex items-center justify-center text-neutral-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full lg-btn-glass hover:text-[#e86b6b] flex items-center justify-center text-neutral-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full lg-btn-glass hover:text-[#D4AF37] flex items-center justify-center text-neutral-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-heading font-bold text-white text-xs tracking-wider">ניווט</h4>
            <ul className="space-y-3 text-sm text-neutral-300/80">
              <li><Link to="/" className="hover:text-[#D4AF37] transition-colors">עמוד הבית</Link></li>
              <li><Link to="/scenes" className="hover:text-[#D4AF37] transition-colors">רצף סצנות</Link></li>
              <li><Link to="/showreel" className="hover:text-[#D4AF37] transition-colors">שואוריל</Link></li>
              <li><Link to="/gallery" className="hover:text-[#D4AF37] transition-colors">ארכיון סרטים</Link></li>
              <li><Link to="/studio" className="hover:text-[#D4AF37] transition-colors">הסטודיו</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">יכולות</Link></li>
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
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="כתובת אימייל"
                  className="w-full lg-input rounded-full px-4 py-2.5 text-xs text-white placeholder-neutral-400 text-right"
                />
                <button
                  type="submit"
                  aria-label="הרשמה לעדכונים"
                  className="lg-btn-gold w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom End-Credits Line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {formatInlineStudioName(studioProfile.studioName)}. כל הזכויות שמורות.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => onOpenPrivacy('privacy')} className="hover:text-white transition-colors cursor-pointer">
              מדיניות פרטיות
            </button>
            <button onClick={() => onOpenPrivacy('terms')} className="hover:text-white transition-colors cursor-pointer">
              תנאי שימוש
            </button>
            <span className="text-[#D4AF37] font-medium">WCAG 2.1</span>
            <Link
              to="/crm"
              className="flex items-center gap-1.5 text-neutral-400 hover:text-[#D4AF37] transition-colors"
              title="כניסת מנהלים"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>כניסת מנהלים</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
