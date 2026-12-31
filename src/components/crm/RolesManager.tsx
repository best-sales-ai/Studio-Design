import React, { useState } from 'react';
import { ShieldCheck, UserPlus, Mail, Trash2, CheckCircle2 } from 'lucide-react';
import { TeamMemberAuthority, AdminRole } from '../../types';

interface RolesManagerProps {
  teamMembers: TeamMemberAuthority[];
  onAddMember: (member: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>) => void;
  onUpdateRole: (memberId: string, role: AdminRole) => void;
  onDeleteMember: (memberId: string) => void;
}

export const RolesManager: React.FC<RolesManagerProps> = ({
  teamMembers,
  onAddMember,
  onUpdateRole,
  onDeleteMember,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<AdminRole>('Studio Producer');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    onAddMember({ email, name, role, status: 'Active' });
    setEmail('');
    setName('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  const getRoleBadge = (r: AdminRole) => {
    switch (r) {
      case 'Super Admin':
        return <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-semibold">Super Admin (בעלים)</span>;
      case 'Studio Producer':
        return <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold">מנהל הפקות (Producer)</span>;
      case 'Content Curator':
        return <span className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-xs font-semibold">עורך תוכן (Curator)</span>;
    }
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Header */}
      <div className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ניהול הרשאות וגישה (RBAC)</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-white">ניהול צוות ומורשי כניסה ל-CRM</h3>
          <p className="text-xs text-slate-400">הגדר איזה כתובות אימייל של Google מורשות להתחבר למערכת ומה רמת ההרשאה שלהן.</p>
        </div>
      </div>

      {/* Add New Team Member Form */}
      <form onSubmit={handleSubmit} className="bg-[#111827] border border-white/10 p-6 rounded-3xl shadow-xl space-y-4">
        <h4 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-amber-400" />
          <span>הוספת איש צוות חדש והגדרת הרשאות Google</span>
        </h4>
        {successMsg && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 text-emerald-300 rounded-xl text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>איש הצוות נוסף בהצלחה למערכת!</span>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-slate-400">שם איש הצוות</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="לדוגמה: מרקוס ואנס"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 text-right"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-400">כתובת אימייל (Google)</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@lumenmotion.studio"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 text-left"
              dir="ltr"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-400">הרשאה / תפקיד במערכת</label>
            <div className="flex gap-2">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className="flex-grow bg-[#0b0f19] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 text-right"
              >
                <option value="Super Admin">Super Admin (בעלים)</option>
                <option value="Studio Producer">מנהל הפקות (Producer)</option>
                <option value="Content Curator">עורך תוכן (Curator)</option>
              </select>
              <button
                type="submit"
                className="px-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl text-xs transition-colors shrink-0"
              >
                הוסף
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Team Table */}
      <div className="bg-[#111827] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02] text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">
              <th className="py-4 px-6">שם וחברי צוות</th>
              <th className="py-4 px-6">אימייל Google</th>
              <th className="py-4 px-6">הרשאה (Authority)</th>
              <th className="py-4 px-6">כניסה אחרונה</th>
              <th className="py-4 px-6 text-left">פעולות</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm text-right">
            {teamMembers.map((member) => (
              <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-4 px-6 font-medium text-white">
                  {member.name}
                </td>
                <td className="py-4 px-6 text-slate-300 font-mono text-xs" dir="ltr">
                  {member.email}
                </td>
                <td className="py-4 px-6">
                  <select
                    value={member.role}
                    onChange={(e) => onUpdateRole(member.id, e.target.value as AdminRole)}
                    className="bg-[#0b0f19] border border-white/10 rounded-xl px-3 py-1 text-xs text-white focus:outline-none"
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Studio Producer">Studio Producer</option>
                    <option value="Content Curator">Content Curator</option>
                  </select>
                </td>
                <td className="py-4 px-6 text-xs text-slate-400">
                  {member.lastLogin}
                </td>
                <td className="py-4 px-6 text-left">
                  {member.email !== 'shay.etl.dayan@gmail.com' && (
                    <button
                      onClick={() => onDeleteMember(member.id)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors"
                      title="מחק הרשאת גישה"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
