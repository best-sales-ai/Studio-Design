import React, { useState, useEffect } from 'react';
import { X, Film, Upload, Sparkles, Check } from 'lucide-react';
import { GalleryItem } from '../../types';
import { isSafeUrl } from '../../utils/url';

interface AddEditGalleryModalProps {
  item: GalleryItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (itemData: Omit<GalleryItem, 'id'> | GalleryItem) => void;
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
    director: 'Elena Rostova',
    featured: false,
    awardsString: '',
    tagsString: ''
  });

  useEffect(() => {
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
        tagsString: item.tags ? item.tags.join(', ') : ''
      });
    } else {
      setFormData({
        title: '',
        client: '',
        category: 'Commercial',
        thumbnailUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '02:00',
        year: '2026',
        description: '',
        director: 'Elena Rostova',
        featured: false,
        awardsString: '',
        tagsString: 'Cinematic, Commercial, 4K'
      });
    }
  }, [item, isOpen]);

  const [urlError, setUrlError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUrlError(null);
    if (!formData.title.trim() || !formData.client.trim() || !formData.thumbnailUrl.trim()) return;
    if (!isSafeUrl(formData.thumbnailUrl, false) || !isSafeUrl(formData.videoUrl, true)) {
      setUrlError('Only https://, http://, or relative / asset URLs are allowed.');
      return;
    }

    const payload = {
      ...(item ? { id: item.id } : {}),
      title: formData.title.trim().slice(0, 160),
      client: formData.client.trim().slice(0, 140),
      category: formData.category,
      thumbnailUrl: formData.thumbnailUrl.trim().slice(0, 800),
      videoUrl: formData.videoUrl.trim().slice(0, 800),
      duration: formData.duration.trim().slice(0, 20),
      year: formData.year.trim().slice(0, 10),
      description: formData.description.trim().slice(0, 2000),
      director: formData.director.trim().slice(0, 120),
      featured: formData.featured,
      awards: formData.awardsString
        ? formData.awardsString.split(',').map(s => s.trim()).filter(Boolean).slice(0, 15)
        : [],
      tags: formData.tagsString
        ? formData.tagsString.split(',').map(s => s.trim()).filter(Boolean).slice(0, 15)
        : ['Cinematic']
    };

    onSave(payload as Omit<GalleryItem, 'id'> | GalleryItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/85 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-3xl bg-[#0b0f19] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                {item ? 'Edit Gallery Art Piece' : 'Upload New Gallery Masterpiece'}
              </h3>
              <p className="text-xs text-slate-400">Changes instantly update the public studio website gallery</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Art Piece Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="E.g. Ethereal Horizons"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Client / Brand *</label>
                <input
                  type="text"
                  required
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  placeholder="E.g. Apex Global Motors"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Commercial">Commercial</option>
                  <option value="Narrative">Narrative</option>
                  <option value="VFX & CGI">VFX & CGI</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Music Video">Music Video</option>
                  <option value="Experimental">Experimental</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Director</label>
                <input
                  type="text"
                  value={formData.director}
                  onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Duration</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="01:30"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-center"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Year</label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2026"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-amber-500 text-center"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Thumbnail Image URL *</label>
                <input
                  type="url"
                  required
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Video Stream URL (MP4)</label>
                <input
                  type="url"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  placeholder="https://commondatastorage.googleapis.com/..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
            {urlError && (
              <p role="alert" className="text-xs text-red-400">
                {urlError}
              </p>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Description & Creative Treatment *</label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="A hypnotic visual exploration..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Awards (comma-separated)</label>
                <input
                  type="text"
                  value={formData.awardsString}
                  onChange={(e) => setFormData({ ...formData, awardsString: e.target.value })}
                  placeholder="Cannes Lions Gold, Clio Grand Prix"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tagsString}
                  onChange={(e) => setFormData({ ...formData, tagsString: e.target.value })}
                  placeholder="Automotive, VFX, Cinematic"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 rounded bg-white/10 border border-white/20 text-amber-500 focus:ring-amber-500"
              />
              <label htmlFor="featured" className="text-sm font-medium text-slate-200 cursor-pointer">
                Feature this masterpiece prominently on the website gallery hero
              </label>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold py-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all text-base mt-4"
            >
              <Upload className="w-4 h-4" />
              <span>{item ? 'Save Gallery Art Piece' : 'Publish Masterpiece to Website'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
