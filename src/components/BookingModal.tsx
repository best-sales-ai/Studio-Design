import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ArrowLeft, Check } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#141312]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="הזמנת הפקה או פרויקט"
    >
      <div
        className="relative w-full max-w-2xl bg-[#F7F5F0] text-[#1A1918] border border-[#DED8CE] overflow-hidden flex flex-col max-h-[90vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#DED8CE]">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7A736A]" dir="ltr">
              PRODUCTION INQUIRY
            </p>
            <h3 className="font-serif-editorial text-2xl font-medium text-[#1A1918] mt-0.5">
              הזמנת הפקה
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="סגור טופס"
            className="w-9 h-9 border border-[#DED8CE] hover:border-[#1A1918] text-[#1A1918] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          {submitted ? (
            <div className="py-16 text-center space-y-5">
              <div className="w-12 h-12 border border-[#1A1918] text-[#1A1918] flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif-editorial text-3xl font-medium text-[#1A1918]">
                  הפנייה התקבלה
                </h4>
                <p className="text-[#4A4641] text-sm max-w-md mx-auto leading-relaxed">
                  תודה, {submittedName}. צוות הסטודיו יעבור על הפרטים ויחזור אליך בהקדם.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">שם מלא *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="שם מלא"
                    className="w-full editorial-input px-4 py-3 text-sm placeholder-[#8C857D] text-right"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">כתובת אימייל *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full editorial-input px-4 py-3 text-sm placeholder-[#8C857D] text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">בית אופנה / ארגון</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="שם המותג או החברה"
                    className="w-full editorial-input px-4 py-3 text-sm placeholder-[#8C857D] text-right"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">טלפון</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="050-0000000"
                    className="w-full editorial-input px-4 py-3 text-sm placeholder-[#8C857D] text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">סוג הפרויקט</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full editorial-input px-4 py-3 text-sm text-right"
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
                  <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">תקציב משוער</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full editorial-input px-4 py-3 text-sm text-right"
                  >
                    <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                    <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                    <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                    <option value="$250,000+">$250,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#6B655E] tracking-wider">פרטי הפרויקט *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="ספרו לנו בקצרה על החזון האמנותי ולוחות הזמנים..."
                  className="w-full editorial-input p-4 text-sm placeholder-[#8C857D] resize-none text-right"
                />
              </div>

              {submitError && (
                <p role="alert" className="text-xs text-[#6B2020] bg-[#F2E6E6] border border-[#D4B8B8] px-4 py-3 text-right">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="editorial-btn-primary w-full flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed font-medium py-3.5 text-sm tracking-wide cursor-pointer"
              >
                <span>{submitting ? 'שולח פנייה...' : 'שלח פנייה'}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
