import React from 'react';
import { Plus, Edit3, Trash2, Star, ExternalLink, Film } from 'lucide-react';
import { GalleryItem } from '../../types';

interface GalleryManagerProps {
  items: GalleryItem[];
  onAddNew: () => void;
  onEditItem: (item: GalleryItem) => void;
  onDeleteItem: (itemId: string) => void;
  onToggleFeatured: (itemId: string) => void;
}

export const GalleryManager: React.FC<GalleryManagerProps> = ({
  items,
  onAddNew,
  onEditItem,
  onDeleteItem,
  onToggleFeatured,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-xl font-bold text-white">Website Gallery CMS</h3>
          <p className="text-xs text-slate-400">Upload, edit, and publish cinematic masterworks to the live website.</p>
        </div>
        <button
          onClick={onAddNew}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Art Piece</span>
        </button>
      </div>

      {/* Grid of gallery CMS cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between group"
          >
            <div className="relative aspect-video bg-slate-900">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              {/* Featured Badge toggle */}
              <div className="absolute top-3 left-3">
                <button
                  onClick={() => onToggleFeatured(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    item.featured
                      ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                      : 'bg-black/60 text-slate-300 hover:text-white border border-white/10'
                  }`}
                  title="Toggle Featured on Hero"
                >
                  <Star className={`w-3.5 h-3.5 ${item.featured ? 'fill-slate-950' : ''}`} />
                  <span>{item.featured ? 'Featured' : 'Standard'}</span>
                </button>
              </div>

              <div className="absolute top-3 right-3">
                <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-amber-300 text-xs rounded-full border border-amber-500/20 font-medium">
                  {item.category}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex flex-col flex-grow justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Client: <strong className="text-slate-200">{item.client}</strong></span>
                  <span>{item.year}</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Dir: {item.director}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEditItem(item)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 transition-colors"
                    title="Edit Item"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors"
                    title="Delete Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
