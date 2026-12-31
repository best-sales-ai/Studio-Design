import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Send, CheckCircle2, Film } from 'lucide-react';
import { Lead } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLead: (newLead: Omit<Lead, 'id' | 'createdAt' | 'status' | 'notes'>) => Promise<void> | void;
}

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  company: '',
  phone: '',
  projectType: 'קמפיין מסחרי',
  budget: '$50,000 - $100,000',
  message: ''
};

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onAddLead }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState('');
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleClose = useCallback(() => {
    clearTimer();
    setSubmitted(false);
    onClose();
  }, [clearTimer, onClose]);

  useEffect(() => {
    if (!isOpen) {
      clearTimer();
      setSubmitted(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose, clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSubmitError(null);
    setSubmitting(true);
    const currentName = formData.name.trim();
    try {
      await onAddLead({
        ...formData,
        name: currentName,
        email: formData.email.trim(),
        message: formData.message.trim(),
      });
      setSubmittedName(currentName);
      setSubmitted(true);
      setFormData(INITIAL_FORM_DATA);

      clearTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setSubmitted(false);
        onClose();
      }, 2200);
    } catch {
      setSubmitError('שליחת הפנייה נכשלה. אנא בדוק את הפרטים ונסה שוב.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/88"
      role="dialog"
      aria-modal="true"
      aria-label="הזמנת הפקה או פרויקט"
    >
      <div
        className="relative w-full max-w-2xl bg-[#0a0a0a] border border-[#D4AF37]/40 overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">הזמנת הפקה או פרויקט</h3>
              <p className="text-xs text-neutral-400 mt-1">השאר פרטים ונציג מצוות ההפקה יחזור אליך בהקדם</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="סגור טופס"
            className="w-9 h-9 border border-white/15 hover:border-[#B22222] hover:bg-[#B22222] text-neutral-300 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {submitted ? (
            <div className="py-16 text-center space-y-5">
              <div className="w-14 h-14 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif-editorial text-3xl font-bold text-white">הפנייה התקבלה בהצלחה</h4>
                <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
                  תודה רבה, {submittedName}. צוות ההפקה הבכיר שלנו יבחן את פנייתך ויחזור אליך תוך 24 שעות.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">שם מלא *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ישראל ישראלי"
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-right transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">כתובת אימייל *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left transition-colors"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">חברה / ארגון</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="שם החברה"
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-right transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">מספר טלפון</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="050-0000000"
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left transition-colors"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">סוג הפרויקט</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37] text-right transition-colors"
                  >
                    <option value="קמפיין מסחרי">קמפיין מסחרי</option>
                    <option value="סרט עלילתי / סדרה">סרט עלילתי / סדרה</option>
                    <option value="הפקה וירטואלית / אולפן LED">הפקה וירטואלית / אולפן LED</option>
                    <option value="VFX ואפקטים מתקדמים">VFX ואפקטים מתקדמים</option>
                    <option value="סרטון אופנה">סרטון אופנה</option>
                    <option value="קליפ מוזיקה">קליפ מוזיקה</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">תקציב משוער</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37] text-right transition-colors"
                  >
                    <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                    <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                    <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                    <option value="$250,000+">$250,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300 tracking-wider">פרטי הפרויקט והחזון הוויזואלי *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="ספר לנו על לוחות הזמנים, הכיוון האמנותי והדרישות הטכניות..."
                  className="w-full bg-[#050505] border border-white/15 p-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] resize-none text-right transition-colors"
                />
              </div>

              {submitError && (
                <p role="alert" className="text-xs text-red-300 bg-[#B22222]/15 border border-[#B22222]/50 px-4 py-3 text-right">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2.5 bg-[#D4AF37] hover:bg-[#e5c455] disabled:opacity-60 disabled:cursor-not-allowed text-[#050505] font-bold py-4 transition-colors text-sm tracking-wide focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'שולח פנייה...' : 'שלח פנייה לצוות הסטודיו'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
