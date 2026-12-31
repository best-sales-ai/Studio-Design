import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('maison_m_cookie_consent');
      if (!consent) {
        setAccepted(false);
      }
    } catch {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('maison_m_cookie_consent', 'true');
    } catch {
      // Ignore storage quota/privacy errors
    }
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <aside
      aria-label="הודעת פרטיות ועוגיות"
      className="fixed bottom-4 right-4 left-20 md:left-auto md:bottom-6 md:right-6 md:max-w-md z-40 rounded-3xl lg-surface-strong lg-sheen p-4 overflow-hidden"
      dir="rtl"
    >
      <div className="space-y-3 text-right relative z-10">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
            <Cookie className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif-editorial font-bold text-white text-sm leading-tight">
              הודעת פרטיות ועוגיות
            </h4>
            <p className="text-[11px] text-neutral-300/80 leading-relaxed">
              אנו משתמשים בעוגיות חיוניות להבטחת תפעול תקין וחוויית גלישה מיטבית.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="px-3.5 py-2 rounded-full lg-btn-glass text-neutral-200 hover:text-white text-[11px] font-medium cursor-pointer whitespace-nowrap"
          >
            מדיניות פרטיות
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-2 rounded-full lg-btn-gold font-bold text-[11px] cursor-pointer whitespace-nowrap"
          >
            אישור והמשך
          </button>
        </div>
      </div>
    </aside>
  );
};
