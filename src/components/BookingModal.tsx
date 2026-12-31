import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Send, CheckCircle2, Film } from 'lucide-react';
import { Lead } from '../types';
import { isValidEmailAddress } from '../utils/url';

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
    setSubmitError(null);

    const currentName = formData.name.trim();
    const currentEmail = formData.email.trim();
    const currentMessage = formData.message.trim();

    if (!currentName) {
      setSubmitError('אנא הזן שם מלא.');
      return;
    }
    if (!isValidEmailAddress(currentEmail)) {
      setSubmitError('אנא הזן כתובת אימייל תקינה (לדוגמה name@company.com).');
      return;
    }
    if (!currentMessage) {
      setSubmitError('אנא ספר לנו בקצרה על הפרויקט.');
      return;
    }

    setSubmitting(true);
    try {
      await onAddLead({
        ...formData,
        name: currentName,
        email: currentEmail,
        message: currentMessage,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/65 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="הזמנת הפקה או פרויקט"
    >
      <div
        className="relative w-full max-w-2xl rounded-[28px] lg-surface-strong lg-sheen overflow-hidden flex flex-col max-h-[90vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">הזמנת הפקה או פרויקט</h3>
              <p className="text-xs text-neutral-300/80 mt-1">השאר פרטים ונציג מצוות ההפקה יחזור אליך בהקדם</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="סגור טופס"
            className="w-9 h-9 rounded-full lg-btn-glass hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {submitted ? (
            <div className="py-16 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/60 text-[#D4AF37] flex items-center justify-center mx-auto">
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
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-400/70 text-right"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">כתובת אימייל *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-400/70 text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">חברה / ארגון</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="שם החברה"
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-400/70 text-right"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">מספר טלפון</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="050-0000000"
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-400/70 text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">סוג הפרויקט</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white text-right"
                  >
                    <option value="קמפיין מסחרי" className="bg-[#0d0d12]">קמפיין מסחרי</option>
                    <option value="סרט עלילתי / סדרה" className="bg-[#0d0d12]">סרט עלילתי / סדרה</option>
                    <option value="הפקה וירטואלית / אולפן LED" className="bg-[#0d0d12]">הפקה וירטואלית / אולפן LED</option>
                    <option value="VFX ואפקטים מתקדמים" className="bg-[#0d0d12]">VFX ואפקטים מתקדמים</option>
                    <option value="סרטון אופנה" className="bg-[#0d0d12]">סרטון אופנה</option>
                    <option value="קליפ מוזיקה" className="bg-[#0d0d12]">קליפ מוזיקה</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">תקציב משוער</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white text-right"
                  >
                    <option value="$25,000 - $50,000" className="bg-[#0d0d12]">$25,000 - $50,000</option>
                    <option value="$50,000 - $100,000" className="bg-[#0d0d12]">$50,000 - $100,000</option>
                    <option value="$100,000 - $250,000" className="bg-[#0d0d12]">$100,000 - $250,000</option>
                    <option value="$250,000+" className="bg-[#0d0d12]">$250,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-200 tracking-wider">פרטי הפרויקט והחזון הוויזואלי *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="ספר לנו על לוחות הזמנים, הכיוון האמנותי והדרישות הטכניות..."
                  className="w-full lg-input rounded-xl p-4 text-sm text-white placeholder-neutral-400/70 resize-none text-right"
                />
              </div>

              {submitError && (
                <p role="alert" className="text-xs text-red-200 bg-[#B22222]/25 border border-[#B22222]/55 rounded-xl px-4 py-3 text-right">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="lg-btn-gold w-full rounded-full flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed font-bold py-4 text-sm tracking-wide cursor-pointer"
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
