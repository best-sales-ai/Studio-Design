import React, { useState } from 'react';
import { User, Image, FileText, CheckCircle2, Building, Sparkles, Mail, Phone, ShieldCheck } from 'lucide-react';
import { StudioProfile } from '../../types';
import { isSafeUrl } from '../../utils/url';

interface StudioProfileManagerProps {
  profile: StudioProfile;
  onSaveProfile: (updated: StudioProfile) => void;
}

export const StudioProfileManager: React.FC<StudioProfileManagerProps> = ({ profile, onSaveProfile }) => {
  const [formData, setFormData] = useState<StudioProfile>(profile);
  const [savedMessage, setSavedMessage] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError(null);
    if (!isSafeUrl(formData.logoUrl, true) || !isSafeUrl(formData.founderPhotoUrl, true)) {
      setUrlError('כתובות תמונה חייבות להתחיל ב-https://, http:// או נתיב יחסי /.');
      return;
    }
    onSaveProfile({
      studioName: formData.studioName.trim().slice(0, 100),
      logoUrl: formData.logoUrl.trim().slice(0, 600),
      founderName: formData.founderName.trim().slice(0, 100),
      founderTitle: formData.founderTitle.trim().slice(0, 120),
      founderPhotoUrl: formData.founderPhotoUrl.trim().slice(0, 600),
      slogan: formData.slogan.trim().slice(0, 240),
      bio: formData.bio.trim().slice(0, 2000),
      email: formData.email.trim().slice(0, 160),
      phone: formData.phone.trim().slice(0, 40),
    });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>סופר אדמין — הגדרת בעל/ת הסטודיו והמותג</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-white">ניהול בעל/ת הסטודיו וזהות האתר</h3>
          <p className="text-xs text-slate-400">כסופר אדמין, קבע כאן את שם בעל/ת הסטודיו, התמונה האישית, הסלוגן, הביוגרפיה ופרטי הקשר שיוצגו לכל מבקרי האתר.</p>
        </div>
        {savedMessage && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-semibold animate-pulse">
            <CheckCircle2 className="w-4 h-4" />
            <span>פרטי בעל/ת הסטודיו עודכנו בהצלחה!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-[#111827] border border-white/10 rounded-3xl p-8 shadow-xl space-y-6">
        {urlError && (
          <p role="alert" className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 px-4 py-2.5 rounded-xl">
            {urlError}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Building className="w-4 h-4 text-amber-400" />
              <span>שם הסטודיו (Studio Name)</span>
            </label>
            <input
              type="text"
              value={formData.studioName}
              onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Image className="w-4 h-4 text-amber-400" />
              <span>קישור ללוגו הסטודיו (Logo URL)</span>
            </label>
            <input
              type="url"
              value={formData.logoUrl}
              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
              placeholder="https://..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-left"
              dir="ltr"
            />
          </div>
        </div>

        {/* Studio Owner / Founder details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-amber-400" />
              <span>שם בעל/ת הסטודיו (Studio Owner Name)</span>
            </label>
            <input
              type="text"
              value={formData.founderName}
              onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
              placeholder="לדוגמה: שי דיין"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">תפקיד / טייטל (Owner Title)</label>
            <input
              type="text"
              value={formData.founderTitle}
              onChange={(e) => setFormData({ ...formData, founderTitle: e.target.value })}
              placeholder="לדוגמה: מנכ״ל ובעלים"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Image className="w-4 h-4 text-amber-400" />
              <span>תמונה אישית של בעל/ת הסטודיו (Personal Pic URL)</span>
            </label>
            <input
              type="url"
              value={formData.founderPhotoUrl}
              onChange={(e) => setFormData({ ...formData, founderPhotoUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-left"
              dir="ltr"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>אימייל ליצירת קשר</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-left"
              dir="ltr"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>מספר טלפון</span>
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-left"
              dir="ltr"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>סלוגן / משפט מפתח (Phrase / Slogan)</span>
          </label>
          <input
            type="text"
            value={formData.slogan}
            onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-right font-medium text-amber-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>ביוגרפיה / אודות בעל/ת הסטודיו (Bio)</span>
          </label>
          <textarea
            rows={4}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-amber-500 resize-none text-right leading-relaxed"
          />
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm"
          >
            שמור והחל פרטי בעל/ת הסטודיו באתר
          </button>
        </div>
      </form>
    </div>
  );
};
