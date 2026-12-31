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
    dotClass: 'bg-[#D4AF37]',
    textClass: 'text-[#D4AF37]',
    borderClass: 'border-[#D4AF37]/45',
  },
  Contacted: {
    label: 'יצירת קשר',
    dotClass: 'bg-neutral-200',
    textClass: 'text-neutral-200',
    borderClass: 'border-white/25',
  },
  'Proposal Sent': {
    label: 'הצעת מחיר',
    dotClass: 'bg-[#e05252]',
    textClass: 'text-[#e05252]',
    borderClass: 'border-[#B22222]/55',
  },
  Booked: {
    label: 'נסגר',
    dotClass: 'bg-[#FAFAFA]',
    textClass: 'text-white',
    borderClass: 'border-white/60',
  },
  Archived: {
    label: 'ארכיון',
    dotClass: 'bg-neutral-600',
    textClass: 'text-neutral-500',
    borderClass: 'border-white/10',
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
      {/* Toolbar (inspired by Twenty CRM / Linear) */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש לקוח, חברה או פרויקט..."
              className="w-full bg-[#0a0a0a] border border-white/12 pr-10 pl-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>

          {/* Segmented View Switcher */}
          <div className="inline-flex border border-white/12 bg-[#0a0a0a] self-start">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#D4AF37] text-[#050505]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>טבלה</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pipeline')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-r border-white/12 transition-colors cursor-pointer ${
                viewMode === 'pipeline'
                  ? 'bg-[#D4AF37] text-[#050505]'
                  : 'text-neutral-400 hover:text-white'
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
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-neutral-200 transition-colors cursor-pointer self-start xl:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>ייצוא CSV</span>
        </button>
      </div>

      {/* Hairline Status Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none border-b border-white/10">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className={`px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            statusFilter === 'All'
              ? 'border-[#D4AF37] text-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-200'
          }`}
        >
          הכל <span className="font-mono tabular-nums mr-1 text-neutral-400">{leads.length}</span>
        </button>
        {STATUS_ORDER.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              statusFilter === st
                ? 'border-[#D4AF37] text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-200'
            }`}
          >
            <span className={`w-1.5 h-1.5 ${STATUS_META[st].dotClass}`} />
            <span>{STATUS_META[st].label}</span>
            <span className="font-mono tabular-nums text-neutral-500">{countsByStatus[st]}</span>
          </button>
        ))}
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' ? (
        <div className="border border-white/12 bg-[#0a0a0a] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-white/12 bg-[#050505] text-[11px] font-medium text-neutral-400 tracking-wider">
                  <th className="py-3.5 px-5 font-medium">לקוח ואיש קשר</th>
                  <th className="py-3.5 px-5 font-medium">חברה וסוג פרויקט</th>
                  <th className="py-3.5 px-5 font-medium">תקציב</th>
                  <th className="py-3.5 px-5 font-medium">שלב</th>
                  <th className="py-3.5 px-5 font-medium">תאריך</th>
                  <th className="py-3.5 px-5 font-medium text-left">פעולות</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-sm">
                {filteredLeads.map((lead) => {
                  const meta = STATUS_META[lead.status];
                  const isConfirming = confirmDeleteId === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => onSelectLead(lead)}
                      className="hover:bg-white/[0.025] transition-colors group cursor-pointer"
                    >
                      <td className="py-4 px-5">
                        <strong className="block text-white group-hover:text-[#D4AF37] transition-colors font-semibold">
                          {lead.name}
                        </strong>
                        <span className="block text-xs text-neutral-500 font-mono mt-0.5" dir="ltr">
                          {lead.email}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <span className="block text-neutral-200 font-medium">
                          {lead.company || 'לקוח עצמאי'}
                        </span>
                        <span className="block text-xs text-neutral-500 mt-0.5">
                          {lead.projectType}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-neutral-200 font-mono text-xs tabular-nums" dir="ltr">
                        {lead.budget}
                      </td>
                      <td className="py-4 px-5" onClick={(e) => e.stopPropagation()}>
                        <select
                          aria-label={`שנה סטטוס עבור ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateStatus(lead.id, e.target.value as Lead['status'])
                          }
                          className={`bg-[#050505] border ${meta.borderClass} ${meta.textClass} px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#D4AF37] cursor-pointer`}
                        >
                          {STATUS_ORDER.map((st) => (
                            <option key={st} value={st} className="bg-[#050505] text-white">
                              {STATUS_META[st].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5 text-xs text-neutral-500 font-mono tabular-nums">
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
                                className="h-8 px-2.5 bg-[#B22222] text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>מחק</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                aria-label="בטל מחיקה"
                                className="w-8 h-8 border border-white/15 text-neutral-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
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
                                className="w-8 h-8 border border-white/12 hover:border-[#D4AF37] text-neutral-400 hover:text-[#D4AF37] inline-flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <ArrowUpLeft className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(lead.id)}
                                aria-label={`מחק את ${lead.name}`}
                                className="w-8 h-8 border border-white/12 hover:border-[#B22222] text-neutral-400 hover:text-[#e05252] inline-flex items-center justify-center transition-colors cursor-pointer"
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
                      <Inbox className="w-7 h-7 text-neutral-600 mx-auto mb-3" />
                      <p className="text-sm text-neutral-300 font-medium">לא נמצאו פניות תואמות</p>
                      <p className="text-xs text-neutral-500 mt-1">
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
        /* KANBAN PIPELINE VIEW (Twenty CRM / Attio inspired) */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 overflow-x-auto">
          {STATUS_ORDER.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.status === stage);
            const meta = STATUS_META[stage];
            return (
              <div
                key={stage}
                className="border border-white/12 bg-[#080808] flex flex-col min-h-[320px]"
              >
                <div className="px-4 py-3.5 border-b border-white/10 bg-[#050505] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 ${meta.dotClass}`} />
                    <span className="text-xs font-semibold text-white">{meta.label}</span>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="p-3 space-y-2.5 flex-grow">
                  {stageLeads.map((lead) => (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => onSelectLead(lead)}
                      className="w-full text-right p-4 bg-[#0f0f0f] border border-white/10 hover:border-[#D4AF37]/60 transition-colors space-y-2.5 cursor-pointer group"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors truncate">
                          {lead.name}
                        </p>
                        <p className="text-xs text-neutral-500 truncate">
                          {lead.company || 'לקוח עצמאי'}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/8 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-neutral-400 truncate">{lead.projectType}</span>
                        <span className="font-mono text-[#D4AF37] tabular-nums shrink-0" dir="ltr">
                          {lead.budget}
                        </span>
                      </div>
                    </button>
                  ))}
                  {stageLeads.length === 0 && (
                    <div className="h-24 flex items-center justify-center border border-dashed border-white/8 text-[11px] text-neutral-600">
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
