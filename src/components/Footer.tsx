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
    <footer className="bg-[#ECE7DE] text-[#111110] border-t border-[#D9D2C6] pt-16 pb-12" dir="rtl">
      <div className="cinema-container space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 text-right">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <StudioWordmark name={studioProfile.studioName} size="footer" tone="dark" />
            </div>
            <p className="text-[#34312D] text-sm leading-relaxed max-w-sm">
              {studioProfile.bio}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 editorial-btn-secondary flex items-center justify-center text-[#34312D] hover:text-[#5E4534]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 editorial-btn-secondary flex items-center justify-center text-[#34312D] hover:text-[#5E4534]"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 editorial-btn-secondary flex items-center justify-center text-[#34312D] hover:text-[#5E4534]"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 editorial-btn-secondary flex items-center justify-center text-[#34312D] hover:text-[#5E4534]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="type-kicker">ניווט</h4>
            <ul className="space-y-2.5 text-sm text-[#34312D]">
              <li><Link to="/" className="hover:text-[#5E4534] transition-colors">עמוד הבית</Link></li>
              <li><Link to="/scenes" className="hover:text-[#5E4534] transition-colors">רצף סצנות</Link></li>
              <li><Link to="/showreel" className="hover:text-[#5E4534] transition-colors">שואוריל</Link></li>
              <li><Link to="/gallery" className="hover:text-[#5E4534] transition-colors">ארכיון סרטים</Link></li>
              <li><Link to="/studio" className="hover:text-[#5E4534] transition-colors">הסטודיו</Link></li>
              <li><Link to="/services" className="hover:text-[#5E4534] transition-colors">יכולות</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="type-kicker">התקשרות</h4>
            <ul className="space-y-2.5 text-sm text-[#34312D]">
              <li>
                <a href={`mailto:${studioProfile.email}`} className="hover:text-[#5E4534] transition-colors" dir="ltr">
                  {studioProfile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${studioProfile.phone}`} className="hover:text-[#5E4534] transition-colors" dir="ltr">
                  {studioProfile.phone}
                </a>
              </li>
              <li className="text-[#5A544C]">תל אביב · פריז</li>
            </ul>
          </div>

          {/* Private Screenings Newsletter */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="type-kicker">הקרנות פרטיות</h4>
            <p className="text-[#34312D] text-xs leading-relaxed">
              עדכונים שקטים על עבודות נבחרות והקרנות חדשות.
            </p>
            {subscribed ? (
              <p className="text-xs font-medium text-[#5E4534] py-2 border-b border-[#5E4534]">
                נרשמת לרשימת ההקרנות.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center border-b border-[#B8B0A3] focus-within:border-[#5E4534] transition-colors">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="כתובת אימייל"
                  className="w-full bg-transparent py-2.5 text-xs text-[#111110] placeholder-[#5A544C] focus:outline-none text-right"
                />
                <button
                  type="submit"
                  aria-label="הרשמה לעדכונים"
                  className="p-2 text-[#111110] hover:text-[#5E4534] transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom End-Credits Line */}
        <div className="pt-8 border-t border-[#D9D2C6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A544C]">
          <p>© {new Date().getFullYear()} {formatInlineStudioName(studioProfile.studioName)}.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => onOpenPrivacy('privacy')} className="hover:text-[#111110] transition-colors cursor-pointer">
              מדיניות פרטיות
            </button>
            <button type="button" onClick={() => onOpenPrivacy('terms')} className="hover:text-[#111110] transition-colors cursor-pointer">
              תנאי שימוש
            </button>
            <Link
              to="/crm"
              className="flex items-center gap-1.5 text-[#5A544C] hover:text-[#5E4534] transition-colors"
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
