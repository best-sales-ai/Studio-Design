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
      className="fixed inset-0 z-50 bg-[#141312]/55 backdrop-blur-sm flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label={`פרטי פנייה: ${lead.name}`}
      dir="rtl"
    >
      {/* Sharp Editorial Slide-Over Drawer */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-[#F7F5F0] border-l border-[#DED8CE] flex flex-col text-right overflow-hidden text-[#1A1918]"
      >
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DED8CE] bg-[#EFECE6]/70 shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2.5 text-xs">
              <span className={`w-1.5 h-1.5 ${meta.dotClass}`} />
              <span className={`font-medium ${meta.textClass}`}>{meta.label}</span>
              <span className="text-[#9C948A]">·</span>
              <span className="font-mono text-[#7A736A] tabular-nums">
                {new Date(lead.createdAt).toLocaleDateString('he-IL')}
              </span>
            </div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#1A1918] truncate">
              {lead.name}
            </h3>
            <p className="text-xs text-[#6B655E]">
              {lead.company || 'לקוח עצמאי'} · {lead.projectType}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלונית פרטים"
            className="w-9 h-9 editorial-btn-secondary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-7 flex-grow">
          {/* Interactive Pipeline Stage Stepper */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-medium text-[#7A736A] tracking-wider">
              שלב בפייפליין
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 border border-[#DED8CE] bg-[#FBF9F6]">
              {PIPELINE_STEPS.map((st) => {
                const isActive = lead.status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdateStatus(lead.id, st)}
                    className={`py-2.5 px-2 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#1A1918] text-[#F7F5F0]'
                        : 'text-[#6B655E] hover:text-[#1A1918] hover:bg-[#EFECE6]'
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
              className="editorial-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>שלח אימייל</span>
            </a>
            {lead.phone && (
              <a
                href={`tel:${lead.phone}`}
                className="editorial-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>חייג</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="editorial-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1A1918]" />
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
          <div className="editorial-surface divide-y divide-[#DED8CE] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-[#7A736A] flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-[#4A4641]" />
                חברה
              </span>
              <span className="text-[#1A1918] font-medium">{lead.company || 'לקוח עצמאי'}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-[#7A736A]">תקציב משוער</span>
              <span className="text-[#1A1918] font-mono font-medium tabular-nums" dir="ltr">
                {lead.budget}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-[#7A736A]">אימייל</span>
              <span className="text-[#4A4641] font-mono" dir="ltr">
                {lead.email}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="text-[#7A736A]">טלפון</span>
              <span className="text-[#4A4641] font-mono" dir="ltr">
                {lead.phone || 'לא צוין'}
              </span>
            </div>
          </div>

          {/* Client Brief */}
          <div className="space-y-2.5">
            <span className="block text-[11px] font-medium text-[#7A736A] tracking-wider">
              תיאור הפרויקט והודעת הלקוח
            </span>
            <p className="p-5 editorial-surface text-[#1A1918] text-sm leading-relaxed whitespace-pre-wrap">
              {lead.message}
            </p>
          </div>

          {/* Internal Notes Thread */}
          <div className="space-y-4 pt-5 border-t border-[#DED8CE]">
            <h4 className="text-xs font-medium text-[#1A1918] tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#4A4641]" />
              <span>הערות מפיקים פנימיות</span>
              <span className="font-mono text-[#7A736A] tabular-nums">({lead.notes.length})</span>
            </h4>

            <div className="space-y-2.5">
              {lead.notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 bg-[#FBF9F6] border border-[#DED8CE] border-r-2 border-r-[#1A1918] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <strong className="text-[#1A1918] font-medium">{note.author}</strong>
                    <span className="text-[#7A736A] font-mono tabular-nums">{note.date}</span>
                  </div>
                  <p className="text-sm text-[#4A4641] leading-relaxed whitespace-pre-wrap">
                    {note.text}
                  </p>
                </div>
              ))}
              {lead.notes.length === 0 && (
                <p className="text-xs text-[#7A736A] py-3">
                  אין הערות פנימיות לפנייה זו עדיין.
                </p>
              )}
            </div>

            {noteError && (
              <p role="alert" className="text-xs text-[#5C1A1A] bg-[#F2E6E6] border border-[#8C2D2D]/35 px-4 py-2.5">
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
                className="flex-grow editorial-input px-4 py-3 text-sm"
              />
              <button
                type="submit"
                disabled={addingNote}
                className="editorial-btn-primary px-5 font-medium flex items-center gap-1.5 shrink-0 text-xs disabled:opacity-60 cursor-pointer"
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
