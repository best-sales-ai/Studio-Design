import React, { useRef, useState } from 'react';
import { Upload, X, Film, Loader2, Play, CheckCircle2, Link2, AlertCircle } from 'lucide-react';
import { isSafeUrl } from '../../utils/url';
import { auth } from '../../lib/firebase';

const MAX_VIDEO_BYTES = 80 * 1024 * 1024; // 80 MB
const ALLOWED_VIDEO_TYPES = new Set(['video/mp4', 'video/webm', 'video/quicktime']);

interface VideoUploadFieldProps {
  label: string;
  helperText: string;
  value: string;
  onChange: (nextUrl: string) => void;
  onDurationDetected?: (durationStr: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDurationSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VideoUploadField: React.FC<VideoUploadFieldProps> = ({
  label,
  helperText,
  value,
  onChange,
  onDurationDetected,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);

  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedInfo, setUploadedInfo] = useState<{ size?: number; name?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showManualInput, setShowManualInput] = useState(false);

  const hasVideo = Boolean(value && isSafeUrl(value, false));

  const handleVideoLoadedMetadata = () => {
    if (videoPreviewRef.current && onDurationDetected) {
      const dur = videoPreviewRef.current.duration;
      if (Number.isFinite(dur) && dur > 0) {
        onDurationDetected(formatDurationSeconds(dur));
      }
    }
  };

  const uploadFile = async (file: File) => {
    setError(null);

    // Validate mime type
    if (!ALLOWED_VIDEO_TYPES.has(file.type) && !file.name.match(/\.(mp4|webm|mov)$/i)) {
      setError('סוג הקובץ אינו נתמך. יש להעלות סרטון בפורמט MP4, WebM או MOV.');
      return;
    }

    // Validate size limit
    if (file.size > MAX_VIDEO_BYTES) {
      setError(`גודל הקובץ חורג מ-80MB (הקובץ הנוכחי: ${formatBytes(file.size)}).`);
      return;
    }

    setUploading(true);
    setUploadProgress(10);

    try {
      // Get fresh Google ID token from current Firebase user
      const token = await auth.currentUser?.getIdToken(true);
      if (!token) {
        throw new Error('אינך מחובר כמנהל מורשה. התחבר מחדש ונסה שוב.');
      }

      setUploadProgress(25);

      // Upload directly to authenticated endpoint using XMLHttpRequest for real progress
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/media/upload');
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr.setRequestHeader('Content-Type', file.type || 'video/mp4');

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.min(95, Math.round((event.loaded / event.total) * 100));
            setUploadProgress(percent);
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const res = JSON.parse(xhr.responseText) as { url: string; size?: number };
              setUploadProgress(100);
              setUploadedInfo({ size: res.size || file.size, name: file.name });
              onChange(res.url);
              setShowManualInput(false);
              resolve();
            } catch {
              reject(new Error('תגובת השרת אינה תקינה.'));
            }
          } else {
            let errorMsg = 'העלאת הסרטון נכשלה.';
            try {
              const parsed = JSON.parse(xhr.responseText) as { error?: string };
              if (parsed.error) errorMsg = parsed.error;
            } catch {
              // use default
            }
            reject(new Error(errorMsg));
          }
        };

        xhr.onerror = () => {
          reject(new Error('שגיאת רשת בעת העלאת הקובץ לשרת.'));
        };

        xhr.send(file);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'העלאת הסרטון נכשלה.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  };

  return (
    <div className="space-y-2.5" dir="rtl">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-medium text-[#34312D] flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5 text-[#5E4534]" />
          <span>{label}</span>
        </label>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setShowManualInput((s) => !s);
          }}
          className="inline-flex items-center gap-1 text-[11px] text-[#5A544C] hover:text-[#5E4534] transition-colors cursor-pointer"
        >
          <Link2 className="w-3 h-3" />
          <span>{showManualInput ? 'הסתר קישור ידני' : 'או קישור ישיר'}</span>
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative border border-dashed p-4 transition-all flex flex-col sm:flex-row items-center gap-4 ${
          dragging
            ? 'border-[#5E4534] bg-[#ECE7DE]'
            : 'border-[#D9D2C6] bg-[#FCFBF8] hover:border-[#5E4534]/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void uploadFile(f);
          }}
        />

        {/* Video Player Preview or Placeholder */}
        <div
          className={`w-full sm:w-48 aspect-video shrink-0 border border-[#D9D2C6] ${
            hasVideo ? 'bg-[#121110]' : 'bg-[#ECE7DE]'
          } overflow-hidden relative flex items-center justify-center`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2 p-3 text-center">
              <Loader2 className="w-5 h-5 text-[#5E4534] animate-spin" />
              <span className="font-mono text-[10px] text-[#5E4534] tabular-nums">
                {uploadProgress}%
              </span>
            </div>
          ) : hasVideo ? (
            <video
              ref={videoPreviewRef}
              src={value}
              muted
              playsInline
              loop
              onLoadedMetadata={handleVideoLoadedMetadata}
              className="w-full h-full object-cover"
              controls
            />
          ) : (
            <div className="flex flex-col items-center gap-1.5 text-[#5A544C]">
              <Film className="w-5 h-5 text-[#5A544C]" />
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#5A544C]">
                אין סרטון
              </span>
            </div>
          )}
        </div>

        {/* Upload Status, Controls & Helper */}
        <div className="flex-grow min-w-0 w-full space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="editorial-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{hasVideo ? 'החלף סרטון מהמחשב' : 'העלה סרטון מהמחשב'}</span>
            </button>

            {hasVideo && (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onChange('');
                  setUploadedInfo(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-[11px] font-medium text-[#5A544C] hover:text-[#6E2B2B] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>הסר סרטון</span>
              </button>
            )}
          </div>

          {/* Upload Progress Bar */}
          {uploading && (
            <div className="space-y-1">
              <div className="w-full bg-[#ECE7DE] h-1.5 overflow-hidden">
                <div
                  className="bg-[#5E4534] h-full transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-[10px] font-mono text-[#5E4534]">
                מעלה סרטון לשרת הסטודיו... {uploadProgress}%
              </p>
            </div>
          )}

          {!uploading && hasVideo && (
            <div className="flex items-center gap-2 text-[11px] text-[#5E4534]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="truncate">
                סרטון מוכן להצגה באתר {uploadedInfo?.size ? `(${formatBytes(uploadedInfo.size)})` : ''}
              </span>
            </div>
          )}

          {!uploading && !hasVideo && (
            <p className="text-[11px] text-[#5A544C] leading-relaxed">
              {helperText}
            </p>
          )}
        </div>
      </div>

      {showManualInput && (
        <div className="space-y-1 pt-1">
          <label className="text-[10px] text-[#5A544C]">נתיב או קישור ישיר לקובץ וידאו (MP4 / WebM):</label>
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setError(null);
              onChange(e.target.value);
            }}
            placeholder="/videos/paris_pursuit.mp4 או https://..."
            className="w-full editorial-input px-4 py-2.5 text-xs font-mono text-left"
            dir="ltr"
          />
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 p-2 bg-[#F4EBE9] border border-[#6E2B2B]/30 text-xs text-[#4F1E1E]">
          <AlertCircle className="w-3.5 h-3.5 text-[#6E2B2B] shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
