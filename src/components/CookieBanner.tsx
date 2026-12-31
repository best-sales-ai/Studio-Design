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
      className="fixed bottom-20 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 sm:max-w-sm z-40 editorial-depth-card text-[#111110] p-5"
      dir="rtl"
    >
      <div className="space-y-4 text-right">
        <div className="space-y-1">
          <h4 className="font-serif-editorial font-medium text-[#111110] text-base leading-tight">
            פרטיות ועוגיות
          </h4>
          <p className="text-xs text-[#34312D] leading-relaxed">
            אנו משתמשים בעוגיות חיוניות להבטחת תפעול תקין וחוויית צפייה חלקה.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#D9D2C6]">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs text-[#5A544C] hover:text-[#111110] transition-colors cursor-pointer"
          >
            מדיניות פרטיות
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="editorial-link-action text-xs font-medium text-[#111110] cursor-pointer"
          >
            אישור
          </button>
        </div>
      </div>
    </aside>
  );
};
