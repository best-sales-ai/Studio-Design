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
      {/* Minimal Corner Accessibility Control */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="תפריט נגישות"
        className="fixed bottom-5 left-5 z-40 w-10 h-10 editorial-btn-secondary flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E4534] cursor-pointer"
      >
        <Eye className="w-4 h-4" />
      </button>

      {/* Accessibility Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/72 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="הגדרות נגישות"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#F5F2EC] text-[#111110] border border-[#D9D2C6] editorial-depth-modal p-6 space-y-6 text-right"
            dir="rtl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D2C6] pb-4">
              <div>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#111110] leading-none">
                  הגדרות נגישות
                </h3>
                <p className="type-kicker font-mono mt-1.5" dir="ltr">
                  WCAG 2.1 AA
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="סגור תפריט נגישות"
                className="w-9 h-9 editorial-btn-secondary flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setFontSizeLarge((prev) => !prev)}
                aria-pressed={fontSizeLarge}
                className={`w-full flex items-center justify-between px-4 py-3.5 border text-sm transition-colors cursor-pointer ${
                  fontSizeLarge
                    ? 'bg-[#5E4534] text-[#FCFBF8] border-[#5E4534] font-medium'
                    : 'bg-[#FCFBF8] text-[#111110] border-[#D9D2C6] hover:border-[#5E4534]'
                }`}
              >
                <span>הגדלת טקסט באתר</span>
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setHighContrast((prev) => !prev)}
                aria-pressed={highContrast}
                className={`w-full flex items-center justify-between px-4 py-3.5 border text-sm transition-colors cursor-pointer ${
                  highContrast
                    ? 'bg-[#5E4534] text-[#FCFBF8] border-[#5E4534] font-medium'
                    : 'bg-[#FCFBF8] text-[#111110] border-[#D9D2C6] hover:border-[#5E4534]'
                }`}
              >
                <span>ניגודיות גבוהה</span>
                <Contrast className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setGrayscale((prev) => !prev)}
                aria-pressed={grayscale}
                className={`w-full flex items-center justify-between px-4 py-3.5 border text-sm transition-colors cursor-pointer ${
                  grayscale
                    ? 'bg-[#5E4534] text-[#FCFBF8] border-[#5E4534] font-medium'
                    : 'bg-[#FCFBF8] text-[#111110] border-[#D9D2C6] hover:border-[#5E4534]'
                }`}
              >
                <span>גווני אפור</span>
                <Eye className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-3 mt-2 editorial-btn-secondary text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>איפוס הגדרות</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
