import React from 'react';
import { X, Play, Award, User, Tag, ExternalLink } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/85 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-5xl bg-[#0b0f19] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-right"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold rounded-full">
              {item.category}
            </span>
            <span className="text-slate-400 text-xs">• {item.year}</span>
            <span className="text-slate-400 text-xs">• לקוח: {item.client}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Video Player Box / Thumbnail Preview */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/10 group shadow-2xl">
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-center justify-center">
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-20 h-20 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 group"
              >
                <Play className="w-8 h-8 fill-slate-950 mr-1" />
              </a>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 font-medium">
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 backdrop-blur-md rounded-lg transition-colors"
              >
                <span>צפה בקובץ המאסטר</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-lg">משך: {item.duration}</span>
            </div>
          </div>

          {/* Title & Metadata */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {item.title}
                </h2>
                <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                  <User className="w-4 h-4 text-amber-400" />
                  <span>במאי/ת: {item.director}</span>
                </div>
              </div>
              {item.awards && item.awards.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.awards.map((award, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs rounded-xl font-medium">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="text-slate-300 text-base leading-relaxed">
              {item.description}
            </p>

            {/* Tags */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                תגיות:
              </span>
              {item.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 text-slate-300 text-xs rounded-lg">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
