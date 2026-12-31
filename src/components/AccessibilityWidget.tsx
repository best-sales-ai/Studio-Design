import React, { useState, useEffect } from 'react';
import { Eye, X, RotateCcw, ZoomIn, Contrast } from 'lucide-react';

export const AccessibilityWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [fontSizeLarge, setFontSizeLarge] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-contrast', highContrast);
    return () => {
      root.classList.remove('a11y-contrast');
    };
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-grayscale', grayscale);
    return () => {
      root.classList.remove('a11y-grayscale');
    };
  }, [grayscale]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = fontSizeLarge ? '115%' : '100%';
    return () => {
      root.style.fontSize = '100%';
    };
  }, [fontSizeLarge]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleReset = () => {
    setHighContrast(false);
    setGrayscale(false);
    setFontSizeLarge(false);
  };

  return (
    <>
      {/* Floating Accessibility Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="תפריט נגישות"
        className="fixed bottom-6 left-6 z-40 w-11 h-11 bg-[#0a0a0a]/95 border border-[#D4AF37]/60 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#050505] flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
      >
        <Eye className="w-5 h-5" />
      </button>

      {/* Accessibility Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
          role="dialog"
          aria-modal="true"
          aria-label="הגדרות נגישות"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#0a0a0a] border border-[#D4AF37]/40 p-6 shadow-2xl space-y-6 text-right"
            dir="rtl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">הגדרות נגישות</h3>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500 mt-1 uppercase" dir="ltr">
                    WCAG 2.1 AA
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="סגור תפריט נגישות"
                className="w-9 h-9 border border-white/15 hover:border-[#B22222] hover:bg-[#B22222] text-neutral-300 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setFontSizeLarge((prev) => !prev)}
                aria-pressed={fontSizeLarge}
                className={`w-full flex items-center justify-between px-4 py-3.5 border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer ${
                  fontSizeLarge
                    ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#050505] border-white/12 hover:border-white/30 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">הגדלת טקסט באתר</span>
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setHighContrast((prev) => !prev)}
                aria-pressed={highContrast}
                className={`w-full flex items-center justify-between px-4 py-3.5 border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer ${
                  highContrast
                    ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#050505] border-white/12 hover:border-white/30 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">ניגודיות גבוהה</span>
                <Contrast className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setGrayscale((prev) => !prev)}
                aria-pressed={grayscale}
                className={`w-full flex items-center justify-between px-4 py-3.5 border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer ${
                  grayscale
                    ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-[#050505] border-white/12 hover:border-white/30 text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">גווני אפור</span>
                <Eye className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-transparent hover:bg-white/5 text-neutral-300 hover:text-white font-medium transition-colors text-xs border border-white/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>איפוס הגדרות נגישות</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
