import React, { useState, useEffect } from 'react';
import { X, Film, Upload } from 'lucide-react';
import { GalleryItem } from '../../types';
import { isSafeUrl } from '../../utils/url';
import { ImageUploadField } from './ImageUploadField';
import { VideoUploadField } from './VideoUploadField';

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
    videoUrl: '',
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
        videoUrl: '',
        duration: '02:00',
        year: '2026',
        description: '',
        director: 'שי דיין',
        featured: false,
        awardsString: '',
        tagsString: 'קולנוע, בימוי, 8K',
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
    if (!thumbnailUrl) {
      setUrlError('נא להעלות תמונת שער ליצירה.');
      return;
    }
    if (year.length < 4 || year.length > 10) {
      setUrlError('שנה חייבת להכיל 4 ספרות לפחות (לדוגמה 2026).');
      return;
    }
    if (!isSafeUrl(thumbnailUrl, false) || !isSafeUrl(videoUrl, true)) {
      setUrlError('קובץ התמונה או הווידאו אינו תקין.');
      return;
    }
    if (thumbnailUrl.length > 220000 || videoUrl.length > 800) {
      setUrlError('קובץ המדיה חורג מהגודל המרבי המותר.');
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121110]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item ? 'עריכת יצירה בגלריה' : 'הוספת יצירה חדשה'}
      dir="rtl"
    >
      <div
        className="relative w-full max-w-3xl bg-[#FCFBF8] border border-[#D9D2C6] editorial-depth-modal overflow-hidden flex flex-col max-h-[90vh] text-right text-[#111110]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D9D2C6] bg-[#ECE7DE]/75">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-[#D9D2C6] bg-[#FCFBF8] flex items-center justify-center text-[#5E4534]">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-editorial text-xl font-medium text-[#111110] leading-none">
                {item ? 'עריכת יצירה בגלריה' : 'הוספת יצירה חדשה'}
              </h3>
              <p className="text-xs text-[#5A544C] mt-1">
                השינויים מתעדכנים מיידית בארכיון הסרטים באתר
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון"
            className="w-9 h-9 editorial-btn-secondary flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">שם היצירה *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="לדוגמה: לילה על השדרה"
                  className="w-full editorial-input px-4 py-3 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">לקוח / מותג *</label>
                <input
                  type="text"
                  required
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="שם המותג"
                  className="w-full editorial-input px-4 py-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">קטגוריה</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value as GalleryItem['category'] })
                  }
                  className="w-full editorial-input px-4 py-3 text-sm"
                >
                  <option value="Commercial" className="bg-[#FCFBF8] text-[#111110]">Commercial</option>
                  <option value="Narrative" className="bg-[#FCFBF8] text-[#111110]">Narrative</option>
                  <option value="VFX & CGI" className="bg-[#FCFBF8] text-[#111110]">VFX & CGI</option>
                  <option value="Fashion" className="bg-[#FCFBF8] text-[#111110]">Fashion</option>
                  <option value="Music Video" className="bg-[#FCFBF8] text-[#111110]">Music Video</option>
                  <option value="Experimental" className="bg-[#FCFBF8] text-[#111110]">Experimental</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">במאי/ת *</label>
                <input
                  type="text"
                  required
                  value={formData.director}
                  onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                  className="w-full editorial-input px-4 py-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#34312D]">משך *</label>
                  <input
                    type="text"
                    required
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="01:30"
                    className="w-full editorial-input px-3 py-3 text-sm font-mono text-center"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-[#34312D]">שנה *</label>
                  <input
                    type="text"
                    required
                    minLength={4}
                    maxLength={10}
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2026"
                    className="w-full editorial-input px-3 py-3 text-sm font-mono text-center"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Direct Media Uploaders: Thumbnail Poster & Video Reel */}
            <div className="space-y-4 pt-2 border-t border-[#D9D2C6]">
              <ImageUploadField
                label="תמונת שער / פוסטר ליצירה *"
                helperText="גרור תמונה (JPG/PNG/WebP) או לחץ להעלאה מהמחשב. נשמרת באיכות גבוהה וביחס 16:9."
                value={formData.thumbnailUrl}
                onChange={(nextValue) => setFormData((prev) => ({ ...prev, thumbnailUrl: nextValue }))}
                maxDimension={1280}
                maxDataUrlLength={220000}
                aspect="video"
              />

              <VideoUploadField
                label="קובץ וידאו ראשי (MP4 / WebM / MOV)"
                helperText="גרור קובץ וידאו עד 80MB או לחץ להעלאה מהמחשב. הסרטון מועלה ישירות לשרת הסטודיו."
                value={formData.videoUrl}
                onChange={(nextUrl) => setFormData((prev) => ({ ...prev, videoUrl: nextUrl }))}
                onDurationDetected={(dur) => {
                  setFormData((prev) => ({ ...prev, duration: dur }));
                }}
              />
            </div>

            {urlError && (
              <p role="alert" className="text-xs text-[#4F1E1E] bg-[#F4EBE9] border border-[#6E2B2B]/30 px-4 py-2.5">
                {urlError}
              </p>
            )}

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#34312D]">תיאור היצירה *</label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="תיאור קולנועי קצר על ההפקה..."
                className="w-full editorial-input p-4 text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">פרסים (מופרדים בפסיק)</label>
                <input
                  type="text"
                  value={formData.awardsString}
                  onChange={(e) => setFormData({ ...formData, awardsString: e.target.value })}
                  placeholder="קאן ליאונז, קליו 2026"
                  className="w-full editorial-input px-4 py-3 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#34312D]">תגיות (מופרדות בפסיק)</label>
                <input
                  type="text"
                  value={formData.tagsString}
                  onChange={(e) => setFormData({ ...formData, tagsString: e.target.value })}
                  placeholder="רכב, קולנוע, פריז"
                  className="w-full editorial-input px-4 py-3 text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 accent-[#5E4534]"
              />
              <span className="text-xs font-medium text-[#34312D]">
                הצג כיצירה מומלצת ומרכזית בגלריה הראשית
              </span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="editorial-btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed font-medium py-4 text-xs tracking-wider cursor-pointer"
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
