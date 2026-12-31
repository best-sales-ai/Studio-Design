import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { StudioProfile } from '../../types';
import {
  isSafeBrandImageSrc,
  sanitizeBrandImageSrc,
  isValidEmailAddress,
  MAX_LOGO_DATA_URL_LENGTH,
  MAX_FOUNDER_PHOTO_DATA_URL_LENGTH,
} from '../../utils/url';
import { ImageUploadField } from './ImageUploadField';
import { StudioWordmark, formatInlineStudioName } from '../StudioWordmark';

interface StudioProfileManagerProps {
  profile: StudioProfile;
  onSaveProfile: (updated: StudioProfile) => Promise<void> | void;
}

export const StudioProfileManager: React.FC<StudioProfileManagerProps> = ({
  profile,
  onSaveProfile,
}) => {
  const [formData, setFormData] = useState<StudioProfile>(profile);
  const [savedMessage, setSavedMessage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSavedMessage(false);

    const studioName = formData.studioName.trim().slice(0, 100);
    const founderName = formData.founderName.trim().slice(0, 100);
    const founderTitle = formData.founderTitle.trim().slice(0, 120);
    const slogan = formData.slogan.trim().slice(0, 240);
    const bio = formData.bio.trim().slice(0, 2000);
    const email = formData.email.trim().slice(0, 160);
    const phone = formData.phone.trim().slice(0, 40);

    if (!studioName || !founderName || !founderTitle || !slogan || !bio) {
      setFormError('נא למלא את כל שדות הטקסט הנדרשים של הסטודיו.');
      return;
    }
    if (!isValidEmailAddress(email)) {
      setFormError('כתובת האימייל אינה תקינה.');
      return;
    }
    if (phone.length < 3 || phone.length > 40) {
      setFormError('מספר הטלפון חייב להכיל בין 3 ל-40 תווים.');
      return;
    }
    if (!isSafeBrandImageSrc(formData.logoUrl, true, MAX_LOGO_DATA_URL_LENGTH)) {
      setFormError('קובץ או קישור הלוגו אינו תקין. העלה JPG/PNG/WebP או קישור https:// תקין.');
      return;
    }
    if (!isSafeBrandImageSrc(formData.founderPhotoUrl, true, MAX_FOUNDER_PHOTO_DATA_URL_LENGTH)) {
      setFormError('קובץ או קישור תמונת הפרופיל אינו תקין. העלה JPG/PNG/WebP או קישור https:// תקין.');
      return;
    }

    setSaving(true);
    try {
      await onSaveProfile({
        studioName,
        logoUrl: formData.logoUrl.trim(),
        founderName,
        founderTitle,
        founderPhotoUrl: formData.founderPhotoUrl.trim(),
        slogan,
        bio,
        email,
        phone,
      });
      setSavedMessage(true);
      window.setTimeout(() => setSavedMessage(false), 3000);
    } catch {
      setFormError('שמירת הפרופיל נכשלה. נסה להקטין את התמונות או לבדוק את ההרשאות.');
    } finally {
      setSaving(false);
    }
  };

  const previewLogo = sanitizeBrandImageSrc(formData.logoUrl, '', MAX_LOGO_DATA_URL_LENGTH);
  const previewFounder = sanitizeBrandImageSrc(
    formData.founderPhotoUrl,
    '',
    MAX_FOUNDER_PHOTO_DATA_URL_LENGTH
  );

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DED8CE] pb-5">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-2xl font-medium text-[#1A1918]">
            פרופיל הסטודיו והמותג
          </h3>
          <p className="text-xs text-[#6B655E]">
            העלאת לוגו ותמונת פרופיל, ועריכת שם המותג, הסלוגן, הביוגרפיה ופרטי הקשר המוצגים באתר.
          </p>
        </div>
        {savedMessage && (
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#1A1918] bg-[#EFECE6] text-[#1A1918] text-xs font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>השינויים נשמרו בהצלחה</span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
      >
        <div className="xl:col-span-8 editorial-surface p-6 sm:p-8 space-y-6 overflow-hidden">
          {formError && (
            <p
              role="alert"
              className="text-xs text-[#5C1A1A] bg-[#F2E6E6] border border-[#8C2D2D]/35 px-4 py-3"
            >
              {formError}
            </p>
          )}

          {/* Brand Media Uploads */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ImageUploadField
              label="לוגו הסטודיו"
              helperText="גרור לוגו (PNG/JPG/WebP) או לחץ להעלאה. מותאם אוטומטית לשקיפות וגודל קל."
              value={formData.logoUrl}
              onChange={(nextValue) => setFormData((prev) => ({ ...prev, logoUrl: nextValue }))}
              maxDimension={320}
              maxDataUrlLength={MAX_LOGO_DATA_URL_LENGTH}
              aspect="square"
              preserveAlpha
            />

            <ImageUploadField
              label="תמונת פרופיל (מייסד/ת)"
              helperText="גרור תמונת פורטרט (JPG/PNG/WebP) או לחץ להעלאה. נדחסת אוטומטית לטעינה מהירה."
              value={formData.founderPhotoUrl}
              onChange={(nextValue) =>
                setFormData((prev) => ({ ...prev, founderPhotoUrl: nextValue }))
              }
              maxDimension={640}
              maxDataUrlLength={MAX_FOUNDER_PHOTO_DATA_URL_LENGTH}
              aspect="portrait"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DED8CE]">
            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#6B655E]">
                שם הסטודיו (Enter לשורה חדשה)
              </label>
              <textarea
                rows={2}
                required
                value={formData.studioName}
                onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
                className="w-full editorial-input px-4 py-2.5 text-sm text-center font-serif-editorial resize-none"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#6B655E]">שם בעל/ת הסטודיו</label>
              <input
                type="text"
                required
                value={formData.founderName}
                onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
                className="w-full editorial-input px-4 py-3 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#6B655E]">תפקיד</label>
              <input
                type="text"
                required
                value={formData.founderTitle}
                onChange={(e) => setFormData({ ...formData, founderTitle: e.target.value })}
                className="w-full editorial-input px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#6B655E]">אימייל ליצירת קשר</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full editorial-input px-4 py-3 text-sm font-mono text-left"
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#6B655E]">טלפון</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full editorial-input px-4 py-3 text-sm font-mono text-left"
                dir="ltr"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-medium text-[#6B655E]">סלוגן ראשי</label>
            <input
              type="text"
              required
              value={formData.slogan}
              onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
              className="w-full editorial-input px-4 py-3 text-sm font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-medium text-[#6B655E]">אודות וביוגרפיה</label>
            <textarea
              rows={4}
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full editorial-input p-4 text-sm leading-relaxed resize-none"
            />
          </div>

          <div className="pt-4 border-t border-[#DED8CE] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="editorial-btn-primary inline-flex items-center gap-2 px-8 py-3.5 font-medium text-xs disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{saving ? 'שומר שינויים...' : 'שמור והחל באתר'}</span>
            </button>
          </div>
        </div>

        {/* Live Identity Preview Card */}
        <div className="xl:col-span-4 editorial-surface p-6 space-y-5 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[#DED8CE] pb-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#7A736A] uppercase" dir="ltr">
              LIVE PREVIEW
            </p>
            <div className="flex items-center gap-2.5">
              {previewLogo && (
                <img
                  src={previewLogo}
                  alt={formatInlineStudioName(formData.studioName)}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 object-cover border border-[#DED8CE] bg-[#F7F5F0]"
                />
              )}
              <StudioWordmark name={formData.studioName} size="crm" tone="dark" />
            </div>
          </div>

          {previewFounder && (
            <div className="aspect-[4/5] w-full overflow-hidden border border-[#DED8CE] bg-[#EFECE6]">
              <img
                src={previewFounder}
                alt={formData.founderName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
          <div className="space-y-1.5">
            <h4 className="font-serif-editorial text-2xl font-medium text-[#1A1918]">
              {formData.founderName}
            </h4>
            <p className="text-xs text-[#6B655E]">{formData.founderTitle}</p>
            <p className="text-xs text-[#4A4641] leading-relaxed pt-3 border-t border-[#DED8CE]">
              {formData.slogan}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
