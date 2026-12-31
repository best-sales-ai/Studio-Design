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
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
      >
        <Eye className="w-6 h-6" />
      </button>

      {/* Accessibility Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-[#0b0f19] border border-white/15 rounded-3xl p-6 shadow-2xl space-y-6 text-right" dir="rtl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-amber-400" />
                <h3 className="font-heading text-lg font-bold text-white">הגדרות נגישות</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setFontSizeLarge(!fontSizeLarge)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  fontSizeLarge ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-slate-200'
                }`}
              >
                <span className="font-medium text-sm">הגדלת טקסט באתר</span>
                <ZoomIn className="w-5 h-5" />
              </button>

              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  highContrast ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-slate-200'
                }`}
              >
                <span className="font-medium text-sm">ניגודיות גבוהה</span>
                <Contrast className="w-5 h-5" />
              </button>

              <button
                onClick={() => setGrayscale(!grayscale)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  grayscale ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-slate-200'
                }`}
              >
                <span className="font-medium text-sm">גווני אפור</span>
                <Eye className="w-5 h-5" />
              </button>

              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl transition-colors text-sm border border-white/10"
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
