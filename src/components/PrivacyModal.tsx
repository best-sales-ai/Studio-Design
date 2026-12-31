import React, { useEffect } from 'react';
import { X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/72 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={type === 'privacy' ? 'מדיניות פרטיות' : 'תנאי שימוש'}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#F5F2EC] text-[#111110] border border-[#D9D2C6] editorial-depth-modal overflow-hidden flex flex-col max-h-[85vh] text-right"
        dir="rtl"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D9D2C6] bg-[#FCFBF8]">
          <h3 className="font-serif-editorial text-2xl font-medium text-[#111110] leading-none">
            {type === 'privacy' ? 'מדיניות פרטיות והגנה על מידע' : 'תנאי שימוש באתר'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון"
            className="w-9 h-9 editorial-btn-secondary flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-4 text-[#34312D] text-sm leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                בסטודיו {inlineBrand} אנו מתחייבים להגן על פרטיות הלקוחות והמבקרים באתר שלנו. מדיניות פרטיות זו מתארת כיצד אנו אוספים, משתמשים ושומרים על המידע האישי שלך.
              </p>
              <h4 className="font-medium text-[#111110] text-base pt-2">1. איסוף מידע</h4>
              <p>
                אנו עשויים לאסוף מידע אישי כגון שם, כתובת אימייל, מספר טלפון ופרטי פרויקט כאשר אתה ממלא את טופס יצירת הקשר או הפנייה באתר שלנו.
              </p>
              <h4 className="font-medium text-[#111110] text-base pt-2">2. שימוש במידע</h4>
              <p>
                המידע משמש אך ורק למענה על פניותיך, מתן הצעות מחיר, ניהול קשרי הלקוחות (CRM) של הסטודיו ושיפור חוויית המשתמש באתר. איננו מעבירים מידע אישי לצדדים שלישיים.
              </p>
              <h4 className="font-medium text-[#111110] text-base pt-2">3. עוגיות (Cookies)</h4>
              <p>
                האתר עושה שימוש בעוגיות (Cookies) חיוניות לצורך תפעול תקין, אבטחת מידע ושיפור חוויית הגלישה. באפשרותך לחסום עוגיות דרך הגדרות הדפדפן שלך.
              </p>
            </>
          ) : (
            <>
              <p>
                ברוכים הבאים לאתר {inlineBrand}. השימוש באתר זה ובשירותי הסטודיו כפוף לתנאים הבאים.
              </p>
              <h4 className="font-medium text-[#111110] text-base pt-2">1. זכויות יוצרים וקניין רוחני</h4>
              <p>
                כל תכני הווידאו, התמונות, המותגים והיצירות המוצגות בגלריה ובאתר הסטודיו מוגנים בזכויות יוצרים ואין להעתיקם או לעשות בהם שימוש ללא אישור בכתב.
              </p>
              <h4 className="font-medium text-[#111110] text-base pt-2">2. הגבלת אחריות</h4>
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
