import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StudioProfile } from '../../types';
import { isSafeUrl, sanitizeUrl } from '../../utils/url';

interface StudioProfileManagerProps {
  profile: StudioProfile;
  onSaveProfile: (updated: StudioProfile) => void;
}

export const StudioProfileManager: React.FC<StudioProfileManagerProps> = ({
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<StudioProfile>(profile);
  const [savedMessage, setSavedMessage] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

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
    window.setTimeout(() => setSavedMessage(false), 3000);
  };

  const previewFounder = sanitizeUrl(formData.founderPhotoUrl);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-2xl font-bold text-white">
            פרופיל הסטודיו והמותג
          </h3>
          <p className="text-xs text-neutral-400">
            עריכת שם המותג, פרטי הבמאי הראשי, הסלוגן, הביוגרפיה ופרטי הקשר המוצגים באתר.
          </p>
        </div>
        {savedMessage && (
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>השינויים נשמרו בהצלחה</span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
      >
        <div className="xl:col-span-8 bg-[#0a0a0a] border border-white/12 p-6 sm:p-8 space-y-5">
          {urlError && (
            <p
              role="alert"
              className="text-xs text-red-300 bg-[#B22222]/15 border border-[#B22222]/50 px-4 py-3"
            >
              {urlError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">שם הסטודיו</label>
              <input
                type="text"
                required
                value={formData.studioName}
                onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">קישור ללוגו (URL)</label>
              <input
                type="text"
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">שם בעל/ת הסטודיו</label>
              <input
                type="text"
                required
                value={formData.founderName}
                onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">תפקיד</label>
              <input
                type="text"
                required
                value={formData.founderTitle}
                onChange={(e) => setFormData({ ...formData, founderTitle: e.target.value })}
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-neutral-300">תמונת בעל/ת הסטודיו (URL)</label>
            <input
              type="text"
              value={formData.founderPhotoUrl}
              onChange={(e) => setFormData({ ...formData, founderPhotoUrl: e.target.value })}
              placeholder="https://..."
              className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left"
              dir="ltr"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">אימייל ליצירת קשר</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-[#D4AF37] text-left"
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">טלפון</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-[#D4AF37] text-left"
                dir="ltr"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-neutral-300">סלוגן ראשי</label>
            <input
              type="text"
              required
              value={formData.slogan}
              onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
              className="w-full bg-[#050505] border border-white/15 px-4 py-3 text-sm text-[#D4AF37] font-medium focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold text-neutral-300">אודות וביוגרפיה</label>
            <textarea
              rows={4}
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full bg-[#050505] border border-white/15 p-4 text-sm text-white leading-relaxed focus:outline-none focus:border-[#D4AF37] resize-none"
            />
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e5c455] text-[#050505] font-bold text-xs transition-colors cursor-pointer"
            >
              שמור והחל באתר
            </button>
          </div>
        </div>

        {/* Live Identity Preview Card */}
        <div className="xl:col-span-4 bg-[#0a0a0a] border border-white/12 p-6 space-y-5">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase" dir="ltr">
            LIVE PREVIEW
          </p>
          {previewFounder && (
            <div className="aspect-[4/5] w-full overflow-hidden border border-white/12 bg-black">
              <img
                src={previewFounder}
                alt={formData.founderName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
          <div className="space-y-1.5">
            <h4 className="font-serif-editorial text-2xl font-bold text-white">
              {formData.founderName}
            </h4>
            <p className="text-xs text-[#D4AF37]">{formData.founderTitle}</p>
            <p className="text-xs text-neutral-400 leading-relaxed pt-2 border-t border-white/10">
              {formData.slogan}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
