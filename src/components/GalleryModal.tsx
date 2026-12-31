import React, { useState, useEffect } from 'react';
import { X, Play, ExternalLink } from 'lucide-react';
import { GalleryItem } from '../types';
import { sanitizeUrl, resolveStudioVideoUrl } from '../utils/url';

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
  const safeVideoUrl = resolveStudioVideoUrl(item.videoUrl, `${item.category} ${item.id}`);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 lg:p-12 bg-[#121110]/80 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-5xl bg-[#F5F2EC] text-[#111110] border border-[#D9D2C6] editorial-depth-modal overflow-hidden flex flex-col max-h-[92vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#D9D2C6] bg-[#FCFBF8]">
          <div className="flex items-center gap-2.5 text-xs text-[#5A544C]">
            <span className="font-medium text-[#5E4534]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.year}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#34312D]">{item.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור תצוגה"
            className="w-9 h-9 editorial-btn-secondary flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable screening body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div className="relative aspect-video overflow-hidden bg-[#121110] editorial-depth-media">
            <img
              src={safeThumbnailUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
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
                onLoadedData={() => setVideoLoaded(true)}
                onCanPlay={() => setVideoLoaded(true)}
                onError={() => setVideoLoaded(false)}
                className={`relative z-10 w-full h-full object-cover transition-opacity duration-700 ${
                  videoLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
            {!videoLoaded && safeVideoUrl && (
              <a
                href={safeVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-20 flex items-center justify-center bg-[#121110]/30 hover:bg-[#121110]/20 transition-colors"
                aria-label="הפעל סרטון"
              >
                <div className="w-16 h-16 border border-[#FCFBF8]/75 bg-[#121110]/65 text-[#FCFBF8] flex items-center justify-center">
                  <Play className="w-6 h-6 fill-[#FCFBF8] mr-0.5" />
                </div>
              </a>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#111110]">
                  {item.title}
                </h2>
                <div className="flex items-center gap-2 text-[#5A544C] text-sm">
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
                  className="editorial-link-action self-start text-xs font-medium text-[#111110] whitespace-nowrap"
                >
                  <span>פתח קובץ מקור</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <p className="text-[#34312D] text-base leading-relaxed max-w-3xl">
              {item.description}
            </p>

            {(item.awards && item.awards.length > 0) || item.tags.length > 0 ? (
              <div className="pt-5 border-t border-[#D9D2C6] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5A544C]">
                {item.awards && item.awards.length > 0 && (
                  <span className="font-medium text-[#5E4534]">
                    {item.awards.join(' · ')}
                  </span>
                )}
                <span>{item.tags.join(' · ')}</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
