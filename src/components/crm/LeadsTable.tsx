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
    dotClass: 'bg-[#5E4534]',
    textClass: 'text-[#5E4534]',
    borderClass: 'border-[#5E4534]',
  },
  Contacted: {
    label: 'יצירת קשר',
    dotClass: 'bg-[#34312D]',
    textClass: 'text-[#34312D]',
    borderClass: 'border-[#9C948A]',
  },
  'Proposal Sent': {
    label: 'הצעת מחיר',
    dotClass: 'bg-[#5A544C]',
    textClass: 'text-[#34312D]',
    borderClass: 'border-[#B8B0A4]',
  },
  Booked: {
    label: 'נסגר',
    dotClass: 'bg-[#111110]',
    textClass: 'text-[#111110]',
    borderClass: 'border-[#111110]',
  },
  Archived: {
    label: 'ארכיון',
    dotClass: 'bg-[#9C948A]',
    textClass: 'text-[#5A544C]',
    borderClass: 'border-[#D9D2C6]',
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
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A544C] z-10 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש לקוח, חברה או פרויקט..."
              className="w-full editorial-input pr-10 pl-4 py-2.5 text-sm"
            />
          </div>

          {/* Sharp View Switcher */}
          <div className="inline-flex border border-[#D9D2C6] bg-[#FCFBF8] self-start shadow-[0_2px_8px_-4px_rgba(17,17,16,0.1)]">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#111110] text-[#FCFBF8]'
                  : 'text-[#5A544C] hover:text-[#111110]'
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
                  ? 'bg-[#111110] text-[#FCFBF8]'
                  : 'text-[#5A544C] hover:text-[#111110]'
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
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none border-b border-[#D9D2C6]">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className={`px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            statusFilter === 'All'
              ? 'border-[#5E4534] text-[#111110]'
              : 'border-transparent text-[#5A544C] hover:text-[#111110]'
          }`}
        >
          הכל <span className="font-mono tabular-nums mr-1 text-[#5A544C]">{leads.length}</span>
        </button>
        {STATUS_ORDER.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              statusFilter === st
                ? 'border-[#5E4534] text-[#111110]'
                : 'border-transparent text-[#5A544C] hover:text-[#111110]'
            }`}
          >
            <span className={`w-1.5 h-1.5 ${STATUS_META[st].dotClass}`} />
            <span>{STATUS_META[st].label}</span>
            <span className="font-mono tabular-nums text-[#5A544C]">{countsByStatus[st]}</span>
          </button>
        ))}
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' ? (
        <div className="editorial-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-[#D9D2C6] bg-[#ECE7DE]/75 text-[11px] font-medium text-[#34312D] tracking-wider">
                  <th className="py-3.5 px-5 font-medium">לקוח ואיש קשר</th>
                  <th className="py-3.5 px-5 font-medium">חברה וסוג פרויקט</th>
                  <th className="py-3.5 px-5 font-medium">תקציב</th>
                  <th className="py-3.5 px-5 font-medium">שלב</th>
                  <th className="py-3.5 px-5 font-medium">תאריך</th>
                  <th className="py-3.5 px-5 font-medium text-left">פעולות</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9D2C6] text-sm">
                {filteredLeads.map((lead) => {
                  const meta = STATUS_META[lead.status];
                  const isConfirming = confirmDeleteId === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => onSelectLead(lead)}
                      className="hover:bg-[#ECE7DE]/45 transition-colors group cursor-pointer"
                    >
                      <td className="py-4 px-5">
                        <strong className="block text-[#111110] group-hover:text-[#5E4534] transition-colors font-medium">
                          {lead.name}
                        </strong>
                        <span className="block text-xs text-[#5A544C] font-mono mt-0.5" dir="ltr">
                          {lead.email}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <span className="block text-[#111110] font-normal">
                          {lead.company || 'לקוח עצמאי'}
                        </span>
                        <span className="block text-xs text-[#5A544C] mt-0.5">
                          {lead.projectType}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-[#111110] font-mono text-xs tabular-nums" dir="ltr">
                        {lead.budget}
                      </td>
                      <td className="py-4 px-5" onClick={(e) => e.stopPropagation()}>
                        <select
                          aria-label={`שנה סטטוס עבור ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateStatus(lead.id, e.target.value as Lead['status'])
                          }
                          className={`bg-[#FCFBF8] border ${meta.borderClass} ${meta.textClass} px-3 py-1.5 text-xs font-medium focus:outline-none focus:border-[#5E4534] cursor-pointer`}
                        >
                          {STATUS_ORDER.map((st) => (
                            <option key={st} value={st} className="bg-[#FCFBF8] text-[#111110]">
                              {STATUS_META[st].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#5A544C] font-mono tabular-nums">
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
                                className="h-8 px-3 bg-[#6E2B2B] text-[#FCFBF8] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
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
                                className="w-8 h-8 border border-[#D9D2C6] bg-[#FCFBF8] text-[#5A544C] hover:text-[#6E2B2B] hover:border-[#6E2B2B] inline-flex items-center justify-center cursor-pointer transition-colors"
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
                      <p className="text-sm text-[#111110] font-medium">לא נמצאו פניות תואמות</p>
                      <p className="text-xs text-[#5A544C] mt-1">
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
                <div className="px-4 py-3.5 border-b border-[#D9D2C6] bg-[#ECE7DE]/75 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 ${meta.dotClass}`} />
                    <span className="text-xs font-medium text-[#111110]">{meta.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#5A544C] tabular-nums">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="p-3 space-y-2.5 flex-grow">
                  {stageLeads.map((lead) => (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => onSelectLead(lead)}
                      className="w-full text-right p-4 editorial-depth-card space-y-2.5 cursor-pointer group"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-[#111110] group-hover:text-[#5E4534] transition-colors truncate">
                          {lead.name}
                        </p>
                        <p className="text-xs text-[#5A544C] truncate">
                          {lead.company || 'לקוח עצמאי'}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#D9D2C6] flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#34312D] truncate">{lead.projectType}</span>
                        <span className="font-mono text-[#111110] tabular-nums shrink-0" dir="ltr">
                          {lead.budget}
                        </span>
                      </div>
                    </button>
                  ))}
                  {stageLeads.length === 0 && (
                    <div className="h-24 flex items-center justify-center border border-dashed border-[#D9D2C6] text-[11px] text-[#5A544C]">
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
