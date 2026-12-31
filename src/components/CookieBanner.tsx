import React, { useState, useEffect } from 'react';
import { Cookie, Shield } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('lumen_cookie_consent');
    if (!consent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lumen_cookie_consent', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#070a12]/95 backdrop-blur-xl border-t border-white/10 p-4 sm:p-6 shadow-2xl animate-fade-in" dir="rtl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-right">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-heading font-bold text-white text-sm">הודעת פרטיות ועוגיות (Cookies)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              אנו משתמשים בעוגיות באתר שלנו כדי להבטיח את פעולתו התקינה, לשפר את חווית הגלישה ולנתח תעבורה. 
              בלחיצה על "אישור והמשך" אתה מסכים לשימוש בעוגיות בהתאם למדיניות הפרטיות שלנו.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenPrivacy}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium rounded-xl border border-white/10 transition-colors"
          >
            מדיניות פרטיות
          </button>
          <button
            onClick={handleAccept}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all"
          >
            אישור והמשך
          </button>
        </div>
      </div>
    </div>
  );
};
