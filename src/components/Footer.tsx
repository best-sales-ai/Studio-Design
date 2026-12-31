import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Instagram, Twitter, Youtube, Linkedin, Lock } from 'lucide-react';
import { StudioProfile } from '../types';
import { StudioWordmark, formatInlineStudioName } from './StudioWordmark';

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

  return (
    <footer className="bg-[#EFECE6] text-[#1A1918] border-t border-[#DED8CE] pt-20 pb-12" dir="rtl">
      <div className="cinema-container space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-right">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <StudioWordmark name={studioProfile.studioName} size="footer" tone="dark" />
            </div>
            <p className="text-[#4A4641] text-sm leading-relaxed max-w-sm">
              {studioProfile.bio}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-[#D8D1C5] hover:border-[#1A1918] flex items-center justify-center text-[#4A4641] hover:text-[#1A1918] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 border border-[#D8D1C5] hover:border-[#1A1918] flex items-center justify-center text-[#4A4641] hover:text-[#1A1918] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 border border-[#D8D1C5] hover:border-[#1A1918] flex items-center justify-center text-[#4A4641] hover:text-[#1A1918] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-[#D8D1C5] hover:border-[#1A1918] flex items-center justify-center text-[#4A4641] hover:text-[#1A1918] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-medium text-[#1A1918] text-xs tracking-[0.14em] uppercase">ניווט</h4>
            <ul className="space-y-2.5 text-sm text-[#6B655E]">
              <li><Link to="/" className="hover:text-[#1A1918] transition-colors">עמוד הבית</Link></li>
              <li><Link to="/scenes" className="hover:text-[#1A1918] transition-colors">רצף סצנות</Link></li>
              <li><Link to="/showreel" className="hover:text-[#1A1918] transition-colors">שואוריל</Link></li>
              <li><Link to="/gallery" className="hover:text-[#1A1918] transition-colors">ארכיון סרטים</Link></li>
              <li><Link to="/studio" className="hover:text-[#1A1918] transition-colors">הסטודיו</Link></li>
              <li><Link to="/services" className="hover:text-[#1A1918] transition-colors">יכולות</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-medium text-[#1A1918] text-xs tracking-[0.14em] uppercase">התקשרות</h4>
            <ul className="space-y-2.5 text-sm text-[#6B655E]">
              <li>
                <a href={`mailto:${studioProfile.email}`} className="hover:text-[#1A1918] transition-colors" dir="ltr">
                  {studioProfile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${studioProfile.phone}`} className="hover:text-[#1A1918] transition-colors" dir="ltr">
                  {studioProfile.phone}
                </a>
              </li>
              <li className="text-[#7A736A]">תל אביב · פריז</li>
            </ul>
          </div>

          {/* Private Screenings Newsletter */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-medium text-[#1A1918] text-xs tracking-[0.14em] uppercase">הקרנות פרטיות</h4>
            <p className="text-[#6B655E] text-xs leading-relaxed">
              עדכונים שקטים על עבודות נבחרות והקרנות חדשות.
            </p>
            {subscribed ? (
              <p className="text-xs font-medium text-[#1A1918] py-2 border-b border-[#1A1918]">
                נרשמת לרשימת ההקרנות.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center border-b border-[#C7BFB2] focus-within:border-[#1A1918] transition-colors">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="כתובת אימייל"
                  className="w-full bg-transparent py-2.5 text-xs text-[#1A1918] placeholder-[#8C857D] focus:outline-none text-right"
                />
                <button
                  type="submit"
                  aria-label="הרשמה לעדכונים"
                  className="p-2 text-[#1A1918] hover:opacity-65 transition-opacity shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom End-Credits Line */}
        <div className="pt-8 border-t border-[#DED8CE] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A736A]">
          <p>© {new Date().getFullYear()} {formatInlineStudioName(studioProfile.studioName)}. כל הזכויות שמורות.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => onOpenPrivacy('privacy')} className="hover:text-[#1A1918] transition-colors cursor-pointer">
              מדיניות פרטיות
            </button>
            <button type="button" onClick={() => onOpenPrivacy('terms')} className="hover:text-[#1A1918] transition-colors cursor-pointer">
              תנאי שימוש
            </button>
            <span className="font-mono">WCAG 2.1</span>
            <Link
              to="/crm"
              className="flex items-center gap-1.5 text-[#6B655E] hover:text-[#1A1918] transition-colors"
              title="כניסת מנהלים"
            >
              <Lock className="w-3 h-3" />
              <span>כניסת מנהלים</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
