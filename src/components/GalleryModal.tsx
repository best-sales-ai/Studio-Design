import React, { useState, useEffect } from 'react';
import { X, Play, ExternalLink } from 'lucide-react';
import { GalleryItem } from '../types';
import { sanitizeUrl } from '../utils/url';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose }) => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    setVideoLoaded(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const safeThumbnailUrl = sanitizeUrl(item.thumbnailUrl);
  const safeVideoUrl = sanitizeUrl(item.videoUrl);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/92"
    >
      <div
        className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/20 overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050505]">
          <div className="flex items-center gap-2.5 text-xs text-neutral-300">
            <span className="text-[#D4AF37] font-semibold">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="סגור תצוגה"
            className="w-10 h-10 border border-white/15 hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable screening body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div className="relative aspect-video overflow-hidden bg-black border border-white/10">
            <img
              src={safeThumbnailUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-500 ${
                videoLoaded ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {safeVideoUrl && (
              <video
                src={safeVideoUrl}
                poster={safeThumbnailUrl}
                controls
                autoPlay
                muted
                playsInline
                onCanPlay={() => setVideoLoaded(true)}
                onError={() => setVideoLoaded(false)}
                className={`relative z-10 w-full h-full object-cover transition-opacity duration-500 ${
                  videoLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
            {!videoLoaded && safeVideoUrl && (
              <a
                href={safeVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 hover:bg-black/15 transition-colors"
                aria-label="הפעל סרטון"
              >
                <div className="w-20 h-20 bg-[#D4AF37] text-[#050505] flex items-center justify-center shadow-2xl">
                  <Play className="w-8 h-8 fill-[#050505] mr-1" />
                </div>
              </a>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-white">
                  {item.title}
                </h2>
                <div className="flex items-center gap-2 text-neutral-400 text-sm">
                  <span>במאי/ת: {item.director}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{item.duration}</span>
                </div>
              </div>

              {safeVideoUrl && (
                <a
                  href={safeVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start flex items-center gap-2.5 px-5 py-3 border border-white/20 hover:bg-[#D4AF37] hover:border-[#D4AF37] text-white hover:text-[#050505] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>פתח קובץ מאסטר</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <p className="text-neutral-300 text-base leading-relaxed max-w-3xl">
              {item.description}
            </p>

            {(item.awards && item.awards.length > 0) || item.tags.length > 0 ? (
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
                {item.awards && item.awards.length > 0 && (
                  <span className="text-[#D4AF37] font-medium">
                    פרסים: {item.awards.join(' · ')}
                  </span>
                )}
                <span className="text-neutral-400">
                  {item.tags.join(' · ')}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
