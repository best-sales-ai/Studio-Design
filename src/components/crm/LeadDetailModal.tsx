import React, { useState, useEffect } from 'react';
import {
  X,
  Mail,
  Phone,
  Building,
  MessageSquare,
  Plus,
  Copy,
  Check,
} from 'lucide-react';
import { Lead } from '../../types';
import { STATUS_META } from './LeadsTable';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
  onAddNote: (leadId: string, noteText: string) => Promise<void> | void;
}

const PIPELINE_STEPS: Lead['status'][] = [
  'New',
  'Contacted',
  'Proposal Sent',
  'Booked',
  'Archived',
];

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({
  lead,
  onClose,
  onUpdateStatus,
  onAddNote,
}) => {
  const [newNote, setNewNote] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [addingNote, setAddingNote] = useState(false);
  const [noteError, setNoteError] = useState<string | null>(null);

  useEffect(() => {
    setNewNote('');
    setCopiedEmail(false);
    setNoteError(null);
  }, [lead?.id]);

  useEffect(() => {
    if (!lead) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lead, onClose]);

  if (!lead) return null;

  const meta = STATUS_META[lead.status];

  const handleAddNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newNote.trim();
    if (!trimmed || addingNote) return;
    setNoteError(null);
    setAddingNote(true);
    try {
      await onAddNote(lead.id, trimmed);
      setNewNote('');
    } catch {
      setNoteError('שמירת ההערה נכשלה. נסה שוב.');
    } finally {
      setAddingNote(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(lead.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xl flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label={`פרטי פנייה: ${lead.name}`}
      dir="rtl"
    >
      {/* Executive Liquid Glass Slide-Over Drawer */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full lg-surface-strong lg-sheen border-y-0 border-r-0 flex flex-col text-right overflow-hidden"
      >
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent shrink-0" />

        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/10 bg-white/[0.03] shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2.5 text-xs">
              <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
              <span className={`font-semibold ${meta.textClass}`}>{meta.label}</span>
              <span className="text-neutral-500">·</span>
              <span className="font-mono text-neutral-400 tabular-nums">
                {new Date(lead.createdAt).toLocaleDateString('he-IL')}
              </span>
            </div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white truncate">
              {lead.name}
            </h3>
            <p className="text-xs text-neutral-300/80">
              {lead.company || 'לקוח עצמאי'} · {lead.projectType}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלונית פרטים"
            className="w-9 h-9 rounded-full lg-btn-glass hover:bg-[#B22222] hover:border-[#B22222] text-neutral-200 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-7 flex-grow">
          {/* Interactive Pipeline Stage Stepper */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-medium text-neutral-500 tracking-wider">
              שלב בפייפליין
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 p-1 rounded-2xl lg-surface-subtle gap-1">
              {PIPELINE_STEPS.map((st) => {
                const isActive = lead.status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdateStatus(lead.id, st)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'lg-btn-gold'
                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {STATUS_META[st].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Contact Actions */}
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${lead.email}`}
              className="lg-btn-gold inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>שלח אימייל</span>
            </a>
            {lead.phone && (
              <a
                href={`tel:${lead.phone}`}
                className="lg-btn-glass inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-neutral-100 hover:text-[#D4AF37] text-xs font-medium"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>חייג</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="lg-btn-glass inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-neutral-200 hover:text-white text-xs font-medium cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>הועתק</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>העתק כתובת</span>
                </>
              )}
            </button>
          </div>

          {/* Hairline Details Grid */}
          <div className="rounded-2xl lg-surface-subtle divide-y divide-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-neutral-500 flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
                חברה
              </span>
              <span className="text-white font-medium">{lead.company || 'לקוח עצמאי'}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-neutral-500">תקציב משוער</span>
              <span className="text-[#D4AF37] font-mono font-medium tabular-nums" dir="ltr">
                {lead.budget}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-neutral-500">אימייל</span>
              <span className="text-neutral-200 font-mono" dir="ltr">
                {lead.email}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-neutral-500">טלפון</span>
              <span className="text-neutral-200 font-mono" dir="ltr">
                {lead.phone || 'לא צוין'}
              </span>
            </div>
          </div>

          {/* Client Brief */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-medium text-neutral-500 tracking-wider">
              תיאור הפרויקט והודעת הלקוח
            </span>
            <p className="p-5 rounded-2xl lg-surface-subtle text-neutral-200 text-sm leading-relaxed whitespace-pre-wrap">
              {lead.message}
            </p>
          </div>

          {/* Internal Notes Thread */}
          <div className="space-y-4 pt-5 border-t border-white/10">
            <h4 className="text-xs font-semibold text-white tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
              <span>הערות מפיקים פנימיות</span>
              <span className="font-mono text-neutral-500 tabular-nums">({lead.notes.length})</span>
            </h4>

            <div className="space-y-2.5">
              {lead.notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 rounded-2xl lg-surface-subtle border-r-2 border-r-[#D4AF37]/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <strong className="text-[#D4AF37] font-semibold">{note.author}</strong>
                    <span className="text-neutral-400 font-mono tabular-nums">{note.date}</span>
                  </div>
                  <p className="text-sm text-neutral-100 leading-relaxed whitespace-pre-wrap">
                    {note.text}
                  </p>
                </div>
              ))}
              {lead.notes.length === 0 && (
                <p className="text-xs text-neutral-500 py-3">
                  אין הערות פנימיות לפנייה זו עדיין.
                </p>
              )}
            </div>

            {noteError && (
              <p role="alert" className="text-xs text-red-200 bg-[#B22222]/25 border border-[#B22222]/55 rounded-xl px-4 py-2.5">
                {noteError}
              </p>
            )}

            <form onSubmit={handleAddNoteSubmit} className="flex gap-2 pt-1">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="הוסף הערה פנימית או סיכום שיחה..."
                maxLength={2000}
                className="flex-grow lg-input rounded-full px-4 py-3 text-sm text-white placeholder-neutral-400"
              />
              <button
                type="submit"
                disabled={addingNote}
                className="lg-btn-gold px-5 rounded-full font-bold flex items-center gap-1.5 shrink-0 text-xs disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{addingNote ? 'שומר...' : 'הוסף'}</span>
              </button>
            </form>
          </div>
        </div>
      </aside>
    </div>
  );
};
