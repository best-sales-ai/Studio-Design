import React, { useState } from 'react';
import { X, Mail, Phone, Building, Calendar, DollarSign, MessageSquare, Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Lead } from '../../types';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
  onAddNote: (leadId: string, noteText: string) => void;
}

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({
  lead,
  onClose,
  onUpdateStatus,
  onAddNote,
}) => {
  const [newNote, setNewNote] = useState('');

  if (!lead) return null;

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    onAddNote(lead.id, newNote.trim());
    setNewNote('');
  };

  const getStatusBadge = (status: Lead['status']) => {
    switch (status) {
      case 'New':
        return <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-semibold flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> New</span>;
      case 'Contacted':
        return <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-semibold flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Contacted</span>;
      case 'Proposal Sent':
        return <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-xs font-semibold flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5" /> Proposal Sent</span>;
      case 'Booked':
        return <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-semibold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Booked</span>;
      case 'Archived':
        return <span className="px-3 py-1 bg-slate-500/20 text-slate-300 border border-slate-500/30 rounded-full text-xs font-semibold">Archived</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/85 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-3xl bg-[#0b0f19] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.02]">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="font-heading text-xl font-bold text-white">{lead.name}</h3>
              {getStatusBadge(lead.status)}
            </div>
            <p className="text-xs text-slate-400">Inquiry ID: {lead.id} • Submitted {new Date(lead.createdAt).toLocaleDateString()}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Status selector bar */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Update Pipeline Status:</span>
            <div className="flex flex-wrap gap-2">
              {(['New', 'Contacted', 'Proposal Sent', 'Booked', 'Archived'] as Lead['status'][]).map((st) => (
                <button
                  key={st}
                  onClick={() => onUpdateStatus(lead.id, st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    lead.status === st
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs text-slate-500 font-medium">Company & Project Type</span>
              <div className="flex items-center gap-2 text-white font-medium text-sm">
                <Building className="w-4 h-4 text-amber-400" />
                <span>{lead.company || 'Independent'} ({lead.projectType})</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs text-slate-500 font-medium">Estimated Budget</span>
              <div className="flex items-center gap-2 text-white font-medium text-sm">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>{lead.budget}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs text-slate-500 font-medium">Email Address</span>
              <div className="flex items-center gap-2 text-white font-medium text-sm">
                <Mail className="w-4 h-4 text-indigo-400" />
                <a href={`mailto:${lead.email}`} className="hover:text-amber-400 transition-colors">{lead.email}</a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs text-slate-500 font-medium">Phone Number</span>
              <div className="flex items-center gap-2 text-white font-medium text-sm">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{lead.phone || 'Not provided'}</span>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Client Message & Requirements</span>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-slate-200 text-sm leading-relaxed">
              "{lead.message}"
            </div>
          </div>

          {/* Notes History */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-white text-base flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>Internal Producer Notes ({lead.notes.length})</span>
              </h4>
            </div>

            <div className="space-y-3">
              {lead.notes.map((note) => (
                <div key={note.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <strong className="text-amber-400">{note.author}</strong>
                    <span>{note.date}</span>
                  </div>
                  <p className="text-sm text-slate-200">{note.text}</p>
                </div>
              ))}
              {lead.notes.length === 0 && (
                <p className="text-xs text-slate-500 italic">No internal notes added yet.</p>
              )}
            </div>

            {/* Add Note Form */}
            <form onSubmit={handleAddNoteSubmit} className="flex gap-2 pt-2">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add producer note or meeting update..."
                className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition-colors flex items-center gap-1.5 shrink-0 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Note</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
