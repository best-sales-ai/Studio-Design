import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpLeft,
  Trash2,
  LayoutList,
  Columns3,
  Download,
  Inbox,
  Check,
  X,
} from 'lucide-react';
import { Lead } from '../../types';

interface LeadsTableProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onDeleteLead: (leadId: string) => void;
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
}

export const STATUS_META: Record<
  Lead['status'],
  { label: string; dotClass: string; textClass: string; borderClass: string }
> = {
  New: {
    label: 'חדש',
    dotClass: 'bg-[#1A1918]',
    textClass: 'text-[#1A1918]',
    borderClass: 'border-[#1A1918]',
  },
  Contacted: {
    label: 'יצירת קשר',
    dotClass: 'bg-[#4A4641]',
    textClass: 'text-[#4A4641]',
    borderClass: 'border-[#9C948A]',
  },
  'Proposal Sent': {
    label: 'הצעת מחיר',
    dotClass: 'bg-[#6B655E]',
    textClass: 'text-[#4A4641]',
    borderClass: 'border-[#B8B0A4]',
  },
  Booked: {
    label: 'נסגר',
    dotClass: 'bg-[#1A1918]',
    textClass: 'text-[#1A1918]',
    borderClass: 'border-[#1A1918]',
  },
  Archived: {
    label: 'ארכיון',
    dotClass: 'bg-[#9C948A]',
    textClass: 'text-[#7A736A]',
    borderClass: 'border-[#DED8CE]',
  },
};

const STATUS_ORDER: Lead['status'][] = [
  'New',
  'Contacted',
  'Proposal Sent',
  'Booked',
  'Archived',
];

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const LeadsTable: React.FC<LeadsTableProps> = ({
  leads,
  onSelectLead,
  onDeleteLead,
  onUpdateStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | Lead['status']>('All');
  const [viewMode, setViewMode] = useState<'table' | 'pipeline'>('table');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesSearch =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.projectType.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [leads, searchQuery, statusFilter]);

  const countsByStatus = useMemo(() => {
    const map: Record<Lead['status'], number> = {
      New: 0,
      Contacted: 0,
      'Proposal Sent': 0,
      Booked: 0,
      Archived: 0,
    };
    for (const l of leads) map[l.status] = (map[l.status] || 0) + 1;
    return map;
  }, [leads]);

  const handleExportCsv = () => {
    const header = ['Name', 'Email', 'Company', 'Phone', 'Project Type', 'Budget', 'Status', 'Created At'];
    const rows = filteredLeads.map((l) => [
      escapeCsvCell(l.name),
      escapeCsvCell(l.email),
      escapeCsvCell(l.company || ''),
      escapeCsvCell(l.phone || ''),
      escapeCsvCell(l.projectType),
      escapeCsvCell(l.budget),
      escapeCsvCell(l.status),
      escapeCsvCell(l.createdAt),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `maison-m-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A736A] z-10 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש לקוח, חברה או פרויקט..."
              className="w-full editorial-input pr-10 pl-4 py-2.5 text-sm"
            />
          </div>

          {/* Sharp View Switcher */}
          <div className="inline-flex border border-[#DED8CE] bg-[#FBF9F6] self-start">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#1A1918] text-[#F7F5F0]'
                  : 'text-[#6B655E] hover:text-[#1A1918]'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>טבלה</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pipeline')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'pipeline'
                  ? 'bg-[#1A1918] text-[#F7F5F0]'
                  : 'text-[#6B655E] hover:text-[#1A1918]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>פייפליין</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filteredLeads.length === 0}
          className="editorial-btn-secondary inline-flex items-center justify-center gap-2 px-5 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium cursor-pointer self-start xl:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>ייצוא CSV</span>
        </button>
      </div>

      {/* Hairline Status Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none border-b border-[#DED8CE]">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className={`px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            statusFilter === 'All'
              ? 'border-[#1A1918] text-[#1A1918]'
              : 'border-transparent text-[#7A736A] hover:text-[#1A1918]'
          }`}
        >
          הכל <span className="font-mono tabular-nums mr-1 text-[#7A736A]">{leads.length}</span>
        </button>
        {STATUS_ORDER.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              statusFilter === st
                ? 'border-[#1A1918] text-[#1A1918]'
                : 'border-transparent text-[#7A736A] hover:text-[#1A1918]'
            }`}
          >
            <span className={`w-1.5 h-1.5 ${STATUS_META[st].dotClass}`} />
            <span>{STATUS_META[st].label}</span>
            <span className="font-mono tabular-nums text-[#7A736A]">{countsByStatus[st]}</span>
          </button>
        ))}
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' ? (
        <div className="editorial-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-[#DED8CE] bg-[#EFECE6]/70 text-[11px] font-medium text-[#6B655E] tracking-wider">
                  <th className="py-3.5 px-5 font-medium">לקוח ואיש קשר</th>
                  <th className="py-3.5 px-5 font-medium">חברה וסוג פרויקט</th>
                  <th className="py-3.5 px-5 font-medium">תקציב</th>
                  <th className="py-3.5 px-5 font-medium">שלב</th>
                  <th className="py-3.5 px-5 font-medium">תאריך</th>
                  <th className="py-3.5 px-5 font-medium text-left">פעולות</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED8CE] text-sm">
                {filteredLeads.map((lead) => {
                  const meta = STATUS_META[lead.status];
                  const isConfirming = confirmDeleteId === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => onSelectLead(lead)}
                      className="hover:bg-[#EFECE6]/50 transition-colors group cursor-pointer"
                    >
                      <td className="py-4 px-5">
                        <strong className="block text-[#1A1918] group-hover:opacity-70 transition-opacity font-medium">
                          {lead.name}
                        </strong>
                        <span className="block text-xs text-[#7A736A] font-mono mt-0.5" dir="ltr">
                          {lead.email}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <span className="block text-[#1A1918] font-normal">
                          {lead.company || 'לקוח עצמאי'}
                        </span>
                        <span className="block text-xs text-[#7A736A] mt-0.5">
                          {lead.projectType}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-[#1A1918] font-mono text-xs tabular-nums" dir="ltr">
                        {lead.budget}
                      </td>
                      <td className="py-4 px-5" onClick={(e) => e.stopPropagation()}>
                        <select
                          aria-label={`שנה סטטוס עבור ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateStatus(lead.id, e.target.value as Lead['status'])
                          }
                          className={`bg-[#F7F5F0] border ${meta.borderClass} ${meta.textClass} px-3 py-1.5 text-xs font-medium focus:outline-none focus:border-[#1A1918] cursor-pointer`}
                        >
                          {STATUS_ORDER.map((st) => (
                            <option key={st} value={st} className="bg-[#FBF9F6] text-[#1A1918]">
                              {STATUS_META[st].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#7A736A] font-mono tabular-nums">
                        {new Date(lead.createdAt).toLocaleDateString('he-IL')}
                      </td>
                      <td className="py-4 px-5 text-left" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-1.5">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteLead(lead.id);
                                  setConfirmDeleteId(null);
                                }}
                                aria-label="אשר מחיקת פנייה"
                                className="h-8 px-3 bg-[#8C2D2D] text-[#F7F5F0] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>מחק</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                aria-label="בטל מחיקה"
                                className="w-8 h-8 editorial-btn-secondary inline-flex items-center justify-center cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => onSelectLead(lead)}
                                aria-label={`פתח פרטים של ${lead.name}`}
                                className="w-8 h-8 editorial-btn-secondary inline-flex items-center justify-center cursor-pointer"
                              >
                                <ArrowUpLeft className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(lead.id)}
                                aria-label={`מחק את ${lead.name}`}
                                className="w-8 h-8 border border-[#DED8CE] bg-[#FBF9F6] text-[#6B655E] hover:text-[#8C2D2D] hover:border-[#8C2D2D] inline-flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-20 text-center">
                      <Inbox className="w-6 h-6 text-[#9C948A] mx-auto mb-3" />
                      <p className="text-sm text-[#1A1918] font-medium">לא נמצאו פניות תואמות</p>
                      <p className="text-xs text-[#7A736A] mt-1">
                        נסה לשנות את הסינון או החיפוש. פניות חדשות מהאתר יופיעו כאן בזמן אמת.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* KANBAN PIPELINE VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 overflow-x-auto">
          {STATUS_ORDER.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.status === stage);
            const meta = STATUS_META[stage];
            return (
              <div
                key={stage}
                className="editorial-surface flex flex-col min-h-[320px] overflow-hidden"
              >
                <div className="px-4 py-3.5 border-b border-[#DED8CE] bg-[#EFECE6]/70 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 ${meta.dotClass}`} />
                    <span className="text-xs font-medium text-[#1A1918]">{meta.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#7A736A] tabular-nums">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="p-3 space-y-2.5 flex-grow">
                  {stageLeads.map((lead) => (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => onSelectLead(lead)}
                      className="w-full text-right p-4 bg-[#F7F5F0] border border-[#DED8CE] hover:border-[#1A1918] transition-colors space-y-2.5 cursor-pointer group"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-[#1A1918] group-hover:opacity-75 transition-opacity truncate">
                          {lead.name}
                        </p>
                        <p className="text-xs text-[#6B655E] truncate">
                          {lead.company || 'לקוח עצמאי'}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#DED8CE] flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#4A4641] truncate">{lead.projectType}</span>
                        <span className="font-mono text-[#1A1918] tabular-nums shrink-0" dir="ltr">
                          {lead.budget}
                        </span>
                      </div>
                    </button>
                  ))}
                  {stageLeads.length === 0 && (
                    <div className="h-24 flex items-center justify-center border border-dashed border-[#DED8CE] text-[11px] text-[#7A736A]">
                      אין פניות בשלב זה
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
