import React, { useState, useEffect } from 'react';
import { Eye, X, RotateCcw, ZoomIn, Contrast } from 'lucide-react';

export const AccessibilityWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [fontSizeLarge, setFontSizeLarge] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add('contrast-125', 'bg-black');
    } else {
      root.classList.remove('contrast-125', 'bg-black');
    }
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    if (grayscale) {
      root.style.filter = 'grayscale(100%)';
    } else {
      root.style.filter = 'none';
    }
  }, [grayscale]);

  useEffect(() => {
    const root = document.documentElement;
    if (fontSizeLarge) {
      root.style.fontSize = '115%';
    } else {
      root.style.fontSize = '100%';
    }
  }, [fontSizeLarge]);

  const handleReset = () => {
    setHighContrast(false);
    setGrayscale(false);
    setFontSizeLarge(false);
  };

  return (
    <>
      {/* Floating Accessibility Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="תפריט נגישות"
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-[#D4AF37] hover:bg-[#e1c158] text-black flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer"
      >
        <Eye className="w-6 h-6" />
      </button>

      {/* Accessibility Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85">
          <div className="w-full max-w-md bg-[#0e0e0e] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-2xl space-y-6 text-right" dir="rtl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-heading text-lg font-bold text-white">הגדרות נגישות</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="סגור תפריט נגישות"
                className="p-2 rounded-xl bg-white/5 hover:bg-[#B22222] text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setFontSizeLarge(!fontSizeLarge)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
                  fontSizeLarge ? 'bg-[#D4AF37]/15 border-[#D4AF37]/50 text-[#D4AF37]' : 'bg-white/5 border-white/10 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">הגדלת טקסט באתר</span>
                <ZoomIn className="w-5 h-5" />
              </button>

              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
                  highContrast ? 'bg-[#D4AF37]/15 border-[#D4AF37]/50 text-[#D4AF37]' : 'bg-white/5 border-white/10 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">ניגודיות גבוהה</span>
                <Contrast className="w-5 h-5" />
              </button>

              <button
                onClick={() => setGrayscale(!grayscale)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
                  grayscale ? 'bg-[#D4AF37]/15 border-[#D4AF37]/50 text-[#D4AF37]' : 'bg-white/5 border-white/10 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">גווני אפור</span>
                <Eye className="w-5 h-5" />
              </button>

              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-colors text-sm border border-white/10 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>איפוס הגדרות נגישות</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
