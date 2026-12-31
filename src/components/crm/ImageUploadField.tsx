import React, { useRef, useState } from 'react';
import { Upload, X, Link2, Loader2, Image as ImageIcon } from 'lucide-react';
import { isSafeBrandImageSrc, sanitizeBrandImageSrc, isSafeUrl } from '../../utils/url';
import { auth } from '../../lib/firebase';

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_RAW_FILE_BYTES = 10 * 1024 * 1024; // 10 MB before compression

interface ImageUploadFieldProps {
  label: string;
  helperText: string;
  value: string;
  onChange: (nextValue: string) => void;
  maxDimension: number;
  maxDataUrlLength: number;
  aspect: 'square' | 'portrait' | 'video';
  preserveAlpha?: boolean;
}

function formatDataUrlKb(dataUrl: string): string {
  const base64Len = dataUrl.split(',')[1]?.length ?? 0;
  const approxBytes = Math.round((base64Len * 3) / 4);
  return `${Math.max(1, Math.round(approxBytes / 1024))} KB`;
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('לא ניתן לקרוא את קובץ התמונה.'));
    };
    img.src = objectUrl;
  });
}

async function compressImageToDataUrl(
  file: File,
  maxDimension: number,
  maxDataUrlLength: number,
  preserveAlpha: boolean
): Promise<string> {
  const img = await loadImageFromFile(file);
  const srcWidth = img.naturalWidth || img.width;
  const srcHeight = img.naturalHeight || img.height;
  if (!srcWidth || !srcHeight) {
    throw new Error('מידות התמונה אינן תקינות.');
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('הדפדפן אינו תומך בעיבוד תמונה.');
  }

  const mimeCandidates: string[] = preserveAlpha
    ? ['image/webp', 'image/png', 'image/jpeg']
    : ['image/webp', 'image/jpeg'];
  const qualitySteps = [0.88, 0.78, 0.68, 0.56, 0.45];
  const scaleSteps = [1, 0.82, 0.65, 0.5];

  const initialRatio = Math.min(1, maxDimension / Math.max(srcWidth, srcHeight));

  for (const scaleFactor of scaleSteps) {
    const targetW = Math.max(1, Math.round(srcWidth * initialRatio * scaleFactor));
    const targetH = Math.max(1, Math.round(srcHeight * initialRatio * scaleFactor));
    canvas.width = targetW;
    canvas.height = targetH;

    for (const mime of mimeCandidates) {
      ctx.clearRect(0, 0, targetW, targetH);
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#F5F2EC';
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);

      if (mime === 'image/png') {
        const result = canvas.toDataURL('image/png');
        if (result.startsWith('data:image/png;base64,') && result.length <= maxDataUrlLength) {
          return result;
        }
        continue;
      }

      for (const quality of qualitySteps) {
        const result = canvas.toDataURL(mime, quality);
        if (
          result.startsWith(`data:${mime};base64,`) &&
          result.length <= maxDataUrlLength
        ) {
          return result;
        }
      }
    }
  }

  throw new Error('לא ניתן לדחוס את התמונה לגודל המותר. נסה קובץ קטן יותר.');
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  helperText,
  value,
  onChange,
  maxDimension,
  maxDataUrlLength,
  aspect,
  preserveAlpha = false,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const previewUrl = sanitizeBrandImageSrc(value, '', maxDataUrlLength);
  const isUploadedDataUrl = value.trim().startsWith('data:');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setError('נתמכים רק קבצי JPG, PNG או WebP (לא SVG).');
      return;
    }
    if (file.size > MAX_RAW_FILE_BYTES) {
      setError('גודל הקובץ חורג מ-10MB.');
      return;
    }

    setProcessing(true);
    try {
      // Attempt server upload first for authenticated staff
      const token = await auth.currentUser?.getIdToken();
      if (token) {
        try {
          const resp = await fetch('/api/media/upload', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': file.type,
            },
            body: file,
          });
          if (resp.ok) {
            const json = (await resp.json()) as { url?: string };
            if (json.url && isSafeUrl(json.url, false)) {
              onChange(json.url);
              setShowUrlInput(false);
              setProcessing(false);
              return;
            }
          }
        } catch {
          // Graceful fallback to client compression
        }
      }

      const dataUrl = await compressImageToDataUrl(
        file,
        maxDimension,
        maxDataUrlLength,
        preserveAlpha
      );
      if (!isSafeBrandImageSrc(dataUrl, false, maxDataUrlLength)) {
        throw new Error('קובץ התמונה לא עבר אימות אבטחה.');
      }
      onChange(dataUrl);
      setShowUrlInput(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בעיבוד התמונה.');
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  };

  const thumbSize =
    aspect === 'square'
      ? 'w-20 h-20'
      : aspect === 'video'
      ? 'w-32 h-20 sm:w-40 sm:h-24'
      : 'w-20 h-24';

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-medium text-[#34312D]">{label}</label>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setShowUrlInput((s) => !s);
          }}
          className="inline-flex items-center gap-1 text-[11px] text-[#5A544C] hover:text-[#5E4534] transition-colors cursor-pointer"
        >
          <Link2 className="w-3 h-3" />
          <span>{showUrlInput ? 'הסתר קישור' : 'או קישור HTTPS'}</span>
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative border border-dashed p-3.5 transition-all flex items-center gap-4 ${
          dragging
            ? 'border-[#5E4534] bg-[#ECE7DE]'
            : 'border-[#D9D2C6] bg-[#FCFBF8] hover:border-[#5E4534]/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />

        {/* Thumbnail Preview */}
        <div
          className={`${thumbSize} shrink-0 border border-[#D9D2C6] bg-[#ECE7DE] overflow-hidden flex items-center justify-center`}
        >
          {processing ? (
            <Loader2 className="w-5 h-5 text-[#5E4534] animate-spin" />
          ) : previewUrl ? (
            <img
              src={previewUrl}
              alt={label}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${
                aspect === 'square' ? 'object-contain p-1' : 'object-cover object-top'
              }`}
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#5A544C]" />
          )}
        </div>

        {/* Upload Actions & Meta */}
        <div className="flex-grow min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={processing}
              onClick={() => inputRef.current?.click()}
              className="editorial-btn-secondary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{previewUrl ? 'החלף תמונה' : 'העלה מהמחשב'}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onChange('');
                }}
                aria-label="הסר תמונה"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium text-[#5A544C] hover:text-[#6E2B2B] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>הסר</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#5A544C] leading-snug">
            {processing
              ? 'דוחס ומאבטח את התמונה...'
              : isUploadedDataUrl
                ? `קובץ מותאם לאתר (${formatDataUrlKb(value)}) · גרור קובץ חדש להחלפה.`
                : helperText}
          </p>
        </div>
      </div>

      {showUrlInput && (
        <input
          type="text"
          value={isUploadedDataUrl ? '' : value}
          onChange={(e) => {
            setError(null);
            onChange(e.target.value);
          }}
          placeholder="https://example.com/image.webp"
          className="w-full editorial-input px-4 py-2.5 text-xs font-mono text-left"
          dir="ltr"
        />
      )}

      {error && (
        <p role="alert" className="text-[11px] text-[#6E2B2B]">
          {error}
        </p>
      )}
    </div>
  );
};
