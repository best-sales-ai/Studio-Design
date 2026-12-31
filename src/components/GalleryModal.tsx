import React, { useState, useEffect } from 'react';
import { X, Play, User, ExternalLink } from 'lucide-react';
import { GalleryItem } from '../types';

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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/90"
    >
      <div
        className="relative w-full max-w-5xl bg-[#0e0e0e] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#080808]">
          <div className="flex items-center gap-2 text-xs text-neutral-300">
            <span className="text-[#D4AF37] font-semibold">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
            <span aria-hidden="true">·</span>
            <span>{item.client}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="סגור תצוגה"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#B22222] text-neutral-200 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Embedded Real Video Footage Player */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover animate-ken-burns transition-opacity duration-500 ${
                videoLoaded ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <video
              src={item.videoUrl}
              poster={item.thumbnailUrl}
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
            {!videoLoaded && (
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/35 hover:bg-black/20 transition-colors"
                aria-label="הפעל סרטון"
              >
                <div className="w-20 h-20 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-2xl">
                  <Play className="w-8 h-8 fill-black mr-1" />
                </div>
              </a>
            )}
          </div>

          {/* Title & Metadata */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {item.title}
                </h2>
                <div className="flex items-center gap-2 text-neutral-400 text-sm">
                  <User className="w-4 h-4 text-[#D4AF37]" />
                  <span>במאי/ת: {item.director}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{item.duration}</span>
                </div>
              </div>

              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-[#D4AF37] text-white hover:text-black border border-white/15 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>פתח קובץ מאסטר</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-neutral-300 text-base leading-relaxed max-w-3xl">
              {item.description}
            </p>

            {(item.awards && item.awards.length > 0) || item.tags.length > 0 ? (
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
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
