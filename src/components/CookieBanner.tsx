import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('maison_m_cookie_consent');
    if (!consent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('maison_m_cookie_consent', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#080808]/95 border-t border-[#D4AF37]/25 p-4 sm:p-5 shadow-2xl" dir="rtl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-right">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-heading font-bold text-white text-sm">הודעת פרטיות ועוגיות (Cookies)</h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              אנו משתמשים בעוגיות באתר כדי להבטיח את פעולתו התקינה ולשפר את חוויית הגלישה.
              בלחיצה על "אישור והמשך" הנך מסכים/ה לשימוש בעוגיות בהתאם למדיניות הפרטיות שלנו.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenPrivacy}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-medium rounded-xl border border-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            מדיניות פרטיות
          </button>
          <button
            onClick={handleAccept}
            className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#e1c158] text-black font-bold text-xs rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            אישור והמשך
          </button>
        </div>
      </div>
    </div>
  );
};
