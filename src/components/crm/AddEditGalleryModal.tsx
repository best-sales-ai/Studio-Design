import React, { useState, useEffect } from 'react';
import { X, Film, Upload } from 'lucide-react';
import { GalleryItem } from '../../types';
import { isSafeUrl } from '../../utils/url';

interface AddEditGalleryModalProps {
  item: GalleryItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (itemData: Omit<GalleryItem, 'id'> | GalleryItem) => Promise<void> | void;
}

export const AddEditGalleryModal: React.FC<AddEditGalleryModalProps> = ({
  item,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    category: 'Commercial' as GalleryItem['category'],
    thumbnailUrl: '',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: '01:30',
    year: '2026',
    description: '',
    director: 'שי דיין',
    featured: false,
    awardsString: '',
    tagsString: '',
  });
  const [urlError, setUrlError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setUrlError(null);
    setSaving(false);
    if (item) {
      setFormData({
        title: item.title,
        client: item.client,
        category: item.category,
        thumbnailUrl: item.thumbnailUrl,
        videoUrl: item.videoUrl,
        duration: item.duration,
        year: item.year,
        description: item.description,
        director: item.director,
        featured: item.featured,
        awardsString: item.awards ? item.awards.join(', ') : '',
        tagsString: item.tags ? item.tags.join(', ') : '',
      });
    } else {
      setFormData({
        title: '',
        client: '',
        category: 'Commercial',
        thumbnailUrl: '',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '02:00',
        year: '2026',
        description: '',
        director: 'שי דיין',
        featured: false,
        awardsString: '',
        tagsString: 'קולנוע, AI, 8K',
      });
    }
  }, [item, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError(null);

    const title = formData.title.trim().slice(0, 160);
    const client = formData.client.trim().slice(0, 140);
    const director = formData.director.trim().slice(0, 120);
    const duration = formData.duration.trim().slice(0, 20);
    const year = formData.year.trim().slice(0, 10);
    const description = formData.description.trim().slice(0, 2000);
    const thumbnailUrl = formData.thumbnailUrl.trim();
    const videoUrl = formData.videoUrl.trim();

    if (!title || !client || !director || !duration || !description) {
      setUrlError('נא למלא את כל שדות החובה (שם, לקוח, במאי/ת, משך ותיאור).');
      return;
    }
    if (year.length < 4 || year.length > 10) {
      setUrlError('שנה חייבת להכיל 4 ספרות לפחות (לדוגמה 2026).');
      return;
    }
    if (!isSafeUrl(thumbnailUrl, false) || !isSafeUrl(videoUrl, true)) {
      setUrlError('כתובות מדיה חייבות להתחיל ב-https://, http:// או נתיב יחסי /.');
      return;
    }
    if (thumbnailUrl.length > 800 || videoUrl.length > 800) {
      setUrlError('כתובת המדיה ארוכה מדי (עד 800 תווים).');
      return;
    }

    const payload = {
      ...(item ? { id: item.id } : {}),
      title,
      client,
      category: formData.category,
      thumbnailUrl,
      videoUrl,
      duration,
      year,
      description,
      director,
      featured: formData.featured,
      awards: formData.awardsString
        ? formData.awardsString
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 15)
        : [],
      tags: formData.tagsString
        ? formData.tagsString
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 15)
        : ['קולנוע'],
    };

    setSaving(true);
    try {
      await onSave(payload as Omit<GalleryItem, 'id'> | GalleryItem);
      onClose();
    } catch {
      setUrlError('שמירת היצירה נכשלה. בדוק את הערכים וההרשאות ונסה שוב.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={item ? 'עריכת יצירה בגלריה' : 'הוספת יצירה חדשה'}
      dir="rtl"
    >
      <div
        className="relative w-full max-w-3xl rounded-[28px] lg-surface-strong lg-sheen overflow-hidden flex flex-col max-h-[90vh] text-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-white leading-none">
                {item ? 'עריכת יצירה בגלריה' : 'הוספת יצירה חדשה'}
              </h3>
              <p className="text-xs text-neutral-300/80 mt-1">
                השינויים מתעדכנים מיידית בארכיון הסרטים באתר
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון"
            className="w-9 h-9 rounded-full lg-btn-glass hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">שם היצירה *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="לדוגמה: לילה על השדרה"
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">לקוח / מותג *</label>
                <input
                  type="text"
                  required
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="שם המותג"
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">קטגוריה</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value as GalleryItem['category'] })
                  }
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Commercial" className="bg-[#0d0d12]">Commercial</option>
                  <option value="Narrative" className="bg-[#0d0d12]">Narrative</option>
                  <option value="VFX & CGI" className="bg-[#0d0d12]">VFX & CGI</option>
                  <option value="Fashion" className="bg-[#0d0d12]">Fashion</option>
                  <option value="Music Video" className="bg-[#0d0d12]">Music Video</option>
                  <option value="Experimental" className="bg-[#0d0d12]">Experimental</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">במאי/ת *</label>
                <input
                  type="text"
                  required
                  value={formData.director}
                  onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300">משך *</label>
                  <input
                    type="text"
                    required
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="01:30"
                    className="w-full lg-input rounded-xl px-3 py-3 text-sm text-white font-mono focus:outline-none focus:border-[#D4AF37] text-center"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-300">שנה *</label>
                  <input
                    type="text"
                    required
                    minLength={4}
                    maxLength={10}
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2026"
                    className="w-full lg-input rounded-xl px-3 py-3 text-sm text-white font-mono focus:outline-none focus:border-[#D4AF37] text-center"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">קישור לתמונת שער (URL) *</label>
                <input
                  type="text"
                  required
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left"
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">קישור לקובץ וידאו (MP4)</label>
                <input
                  type="text"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left"
                  dir="ltr"
                />
              </div>
            </div>

            {urlError && (
              <p role="alert" className="text-xs text-red-300 bg-[#B22222]/15 border border-[#B22222]/50 px-4 py-2.5">
                {urlError}
              </p>
            )}

            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-neutral-300">תיאור היצירה *</label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="תיאור קולנועי קצר על ההפקה..."
                className="w-full lg-input rounded-xl p-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">פרסים (מופרדים בפסיק)</label>
                <input
                  type="text"
                  value={formData.awardsString}
                  onChange={(e) => setFormData({ ...formData, awardsString: e.target.value })}
                  placeholder="קאן ליאונז, קליו 2026"
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-neutral-300">תגיות (מופרדות בפסיק)</label>
                <input
                  type="text"
                  value={formData.tagsString}
                  onChange={(e) => setFormData({ ...formData, tagsString: e.target.value })}
                  placeholder="רכב, קולנוע, פריז"
                  className="w-full lg-input rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37]"
              />
              <span className="text-xs font-medium text-neutral-300">
                הצג כיצירה מומלצת ומרכזית בגלריה הראשית
              </span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="lg-btn-gold w-full rounded-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed font-bold py-4 text-sm cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{saving ? 'שומר...' : item ? 'שמור עדכונים' : 'פרסם יצירה לגלריה'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
