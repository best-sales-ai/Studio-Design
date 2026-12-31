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
      {/* Floating Liquid Glass Accessibility Lens */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="תפריט נגישות"
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full lg-surface-strong border-[#D4AF37]/55 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#050505] flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
      >
        <Eye className="w-5 h-5" />
      </button>

      {/* Accessibility Liquid Glass Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="הגדרות נגישות"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[28px] lg-surface-strong lg-sheen p-6 space-y-6 text-right overflow-hidden"
            dir="rtl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">הגדרות נגישות</h3>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400 mt-1 uppercase" dir="ltr">
                    WCAG 2.1 AA
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="סגור תפריט נגישות"
                className="w-9 h-9 rounded-full lg-btn-glass hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setFontSizeLarge((prev) => !prev)}
                aria-pressed={fontSizeLarge}
                className={`w-full rounded-2xl flex items-center justify-between px-4 py-3.5 transition-all cursor-pointer ${
                  fontSizeLarge
                    ? 'lg-btn-gold font-bold'
                    : 'lg-btn-glass text-neutral-100'
                }`}
              >
                <span className="font-medium text-sm">הגדלת טקסט באתר</span>
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setHighContrast((prev) => !prev)}
                aria-pressed={highContrast}
                className={`w-full rounded-2xl flex items-center justify-between px-4 py-3.5 transition-all cursor-pointer ${
                  highContrast
                    ? 'lg-btn-gold font-bold'
                    : 'lg-btn-glass text-neutral-100'
                }`}
              >
                <span className="font-medium text-sm">ניגודיות גבוהה</span>
                <Contrast className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setGrayscale((prev) => !prev)}
                aria-pressed={grayscale}
                className={`w-full rounded-2xl flex items-center justify-between px-4 py-3.5 transition-all cursor-pointer ${
                  grayscale
                    ? 'lg-btn-gold font-bold'
                    : 'lg-btn-glass text-neutral-100'
                }`}
              >
                <span className="font-medium text-sm">גווני אפור</span>
                <Eye className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full rounded-full flex items-center justify-center gap-2 py-3 mt-2 lg-btn-glass text-neutral-200 hover:text-white font-medium text-xs cursor-pointer"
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
