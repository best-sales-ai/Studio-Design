import React, { useState } from 'react';
import { Search, Mail, Phone, Building, Calendar, ArrowUpRight, Trash2, Filter } from 'lucide-react';
import { Lead } from '../../types';

interface LeadsTableProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onDeleteLead: (leadId: string) => void;
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
}

export const LeadsTable: React.FC<LeadsTableProps> = ({
  leads,
  onSelectLead,
  onDeleteLead,
  onUpdateStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.projectType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status: Lead['status']) => {
    switch (status) {
      case 'New': return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Contacted': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Proposal Sent': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'Booked': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Archived': return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads, companies..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <Filter className="w-4 h-4 text-amber-400 shrink-0 mr-1" />
          {['All', 'New', 'Contacted', 'Proposal Sent', 'Booked', 'Archived'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table / Cards */}
      <div className="bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02] text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Client / Contact</th>
                <th className="py-4 px-6">Company & Project</th>
                <th className="py-4 px-6">Budget</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredLeads.map((lead) => (
                <tr 
                  key={lead.id}
                  className="hover:bg-white/[0.02] transition-colors group cursor-pointer"
                  onClick={() => onSelectLead(lead)}
                >
                  <td className="py-4 px-6">
                    <div>
                      <strong className="text-white group-hover:text-amber-400 transition-colors font-medium">
                        {lead.name}
                      </strong>
                      <span className="block text-xs text-slate-400">{lead.email}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <span className="text-slate-200 font-medium">{lead.company || 'Independent'}</span>
                      <span className="block text-xs text-amber-400/80">{lead.projectType}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-300 font-medium tabular-nums">
                    {lead.budget}
                  </td>
                  <td className="py-4 px-6" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.status}
                      onChange={(e) => onUpdateStatus(lead.id, e.target.value as any)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold border focus:outline-none cursor-pointer ${getStatusBadgeClass(lead.status)} bg-[#0b0f19]`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Booked">Booked</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </td>
                  <td className="py-4 px-6 text-xs text-slate-400 tabular-nums">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onSelectLead(lead)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 transition-colors"
                        title="View Lead Details"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    No leads or inquiries found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
