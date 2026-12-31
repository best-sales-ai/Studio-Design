import React, { useState, useEffect } from 'react';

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
      className="fixed bottom-4 right-4 left-20 md:left-auto md:bottom-6 md:right-6 md:max-w-sm z-40 bg-[#FBF9F6] text-[#1A1918] border border-[#DED8CE] p-5"
      dir="rtl"
    >
      <div className="space-y-4 text-right">
        <div className="space-y-1">
          <h4 className="font-serif-editorial font-medium text-[#1A1918] text-base leading-tight">
            פרטיות ועוגיות
          </h4>
          <p className="text-xs text-[#6B655E] leading-relaxed">
            אנו משתמשים בעוגיות חיוניות להבטחת תפעול תקין וחוויית צפייה חלקה.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#DED8CE]">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs text-[#6B655E] hover:text-[#1A1918] transition-colors cursor-pointer"
          >
            מדיניות פרטיות
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="editorial-link-action text-xs font-medium text-[#1A1918] cursor-pointer"
          >
            אישור
          </button>
        </div>
      </div>
    </aside>
  );
};
