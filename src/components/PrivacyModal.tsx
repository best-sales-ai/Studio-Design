import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { formatInlineStudioName } from './StudioWordmark';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms';
  studioName?: string;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  isOpen,
  onClose,
  type,
  studioName = 'Maison M.\nCreative Studio',
}) => {
  const inlineBrand = formatInlineStudioName(studioName);
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={type === 'privacy' ? 'מדיניות פרטיות' : 'תנאי שימוש'}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-[28px] lg-surface-strong lg-sheen overflow-hidden flex flex-col max-h-[85vh] text-right"
        dir="rtl"
      >
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">
              {type === 'privacy' ? 'מדיניות פרטיות והגנה על מידע' : 'תנאי שימוש באתר'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון"
            className="w-9 h-9 rounded-full lg-btn-glass hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-4 text-neutral-300 text-sm leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                בסטודיו {inlineBrand} אנו מתחייבים להגן על פרטיות הלקוחות והמבקרים באתר שלנו. מדיניות פרטיות זו מתארת כיצד אנו אוספים, משתמשים ושומרים על המידע האישי שלך.
              </p>
              <h4 className="font-bold text-white text-base pt-2">1. איסוף מידע</h4>
              <p>
                אנו עשויים לאסוף מידע אישי כגון שם, כתובת אימייל, מספר טלפון ופרטי פרויקט כאשר אתה ממלא את טופס יצירת הקשר או הפנייה באתר שלנו.
              </p>
              <h4 className="font-bold text-white text-base pt-2">2. שימוש במידע</h4>
              <p>
                המידע משמש אך ורק למענה על פניותיך, מתן הצעות מחיר, ניהול קשרי הלקוחות (CRM) של הסטודיו ושיפור חוויית המשתמש באתר. איננו מעבירים מידע אישי לצדדים שלישיים.
              </p>
              <h4 className="font-bold text-white text-base pt-2">3. עוגיות (Cookies)</h4>
              <p>
                האתר עושה שימוש בעוגיות (Cookies) חיוניות לצורך תפעול תקין, אבטחת מידע ושיפור חוויית הגלישה. באפשרותך לחסום עוגיות דרך הגדרות הדפדפן שלך.
              </p>
            </>
          ) : (
            <>
              <p>
                ברוכים הבאים לאתר {inlineBrand}. השימוש באתר זה ובשירותי הסטודיו כפוף לתנאים הבאים.
              </p>
              <h4 className="font-bold text-white text-base pt-2">1. זכויות יוצרים וקניין רוחני</h4>
              <p>
                כל תכני הווידאו, התמונות, המותגים והיצירות המוצגות בגלריה ובאתר הסטודיו מוגנים בזכויות יוצרים ואין להעתיקם או לעשות בהם שימוש ללא אישור בכתב.
              </p>
              <h4 className="font-bold text-white text-base pt-2">2. הגבלת אחריות</h4>
              <p>
                החומרים והסרטונים באתר מוצגים לצורכי הצגת תיק עבודות ושירותי הסטודיו. הסטודיו אינו אחראי לנזקים ישירים או עקיפים הנובעים מהשימוש באתר.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
