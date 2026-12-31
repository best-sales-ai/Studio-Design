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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 lg:p-12 bg-[#141312]/80 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-5xl bg-[#F7F5F0] text-[#1A1918] border border-[#DED8CE] overflow-hidden flex flex-col max-h-[92vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DED8CE]">
          <div className="flex items-center gap-2.5 text-xs text-[#6B655E]">
            <span className="font-medium text-[#1A1918]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.year}</span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור תצוגה"
            className="w-9 h-9 border border-[#DED8CE] hover:border-[#1A1918] text-[#1A1918] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable screening body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div className="relative aspect-video overflow-hidden bg-[#141312]">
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
                className="absolute inset-0 z-20 flex items-center justify-center bg-[#141312]/30 hover:bg-[#141312]/20 transition-colors"
                aria-label="הפעל סרטון"
              >
                <div className="w-16 h-16 border border-[#F7F5F0]/75 bg-[#141312]/60 text-[#F7F5F0] flex items-center justify-center">
                  <Play className="w-6 h-6 fill-[#F7F5F0] mr-0.5" />
                </div>
              </a>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#1A1918]">
                  {item.title}
                </h2>
                <div className="flex items-center gap-2 text-[#6B655E] text-sm">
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
                  className="editorial-link-action self-start text-xs font-medium text-[#1A1918] whitespace-nowrap"
                >
                  <span>פתח קובץ מקור</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <p className="text-[#4A4641] text-base leading-relaxed max-w-3xl">
              {item.description}
            </p>

            {(item.awards && item.awards.length > 0) || item.tags.length > 0 ? (
              <div className="pt-5 border-t border-[#DED8CE] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B655E]">
                {item.awards && item.awards.length > 0 && (
                  <span className="font-medium text-[#1A1918]">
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
