import React, { useState } from 'react';
import { UserPlus, Trash2, CheckCircle2, Lock, Check, X } from 'lucide-react';
import { TeamMemberAuthority, AdminRole } from '../../types';
import { OWNER_EMAIL } from '../../lib/firebase';

import { isValidEmailAddress } from '../../utils/url';

interface RolesManagerProps {
  teamMembers: TeamMemberAuthority[];
  onAddMember: (member: Omit<TeamMemberAuthority, 'id' | 'lastLogin'>) => Promise<void> | void;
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
  const [adding, setAdding] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(false);

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMsg('אנא הזן שם מלא.');
      return;
    }
    if (!isValidEmailAddress(trimmedEmail)) {
      setErrorMsg('אנא הזן כתובת אימייל Google תקינה.');
      return;
    }
    if (trimmedEmail === OWNER_EMAIL) {
      setErrorMsg('לא ניתן לערוך או להוסיף מחדש את חשבון הבעלים הראשי.');
      return;
    }

    setAdding(true);
    try {
      await onAddMember({
        email: trimmedEmail,
        name: trimmedName,
        role,
        status: 'Active',
      });
      setEmail('');
      setName('');
      setSuccessMsg(true);
      window.setTimeout(() => setSuccessMsg(false), 3000);
    } catch {
      setErrorMsg('הוספת איש הצוות נכשלה. בדוק את הכתובת וההרשאות ונסה שוב.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="border-b border-white/10 pb-5 space-y-1">
        <h3 className="font-serif-editorial text-2xl font-bold text-white">
          הרשאות צוות וחשבונות Google
        </h3>
        <p className="text-xs text-neutral-400">
          הגדרת כתובות Google מאומתות המורשות להתחבר ל-CRM ורמת הגישה של כל אחת.
        </p>
      </div>

      {/* Add Member Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-[26px] lg-surface lg-sheen p-6 space-y-4 overflow-hidden"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold text-white flex items-center gap-2 tracking-wider">
            <UserPlus className="w-4 h-4 text-[#D4AF37]" />
            <span>הוספת איש צוות מורשה</span>
          </h4>
          {successMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              נוסף למערכת
            </span>
          )}
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-xs text-red-100 rounded-2xl bg-[#B22222]/25 border border-[#B22222]/55 px-4 py-2.5"
          >
            {errorMsg}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] text-neutral-400">שם מלא</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="לדוגמה: אלנה רוסטובה"
              className="w-full lg-input rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] text-neutral-400">כתובת אימייל Google</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full lg-input rounded-xl px-4 py-2.5 text-sm text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-[#D4AF37] text-left"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] text-neutral-400">תפקיד והרשאה</label>
            <div className="flex gap-2">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className="flex-grow lg-input rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Super Admin" className="bg-[#0d0d12]">Super Admin</option>
                <option value="Studio Producer" className="bg-[#0d0d12]">Studio Producer</option>
                <option value="Content Curator" className="bg-[#0d0d12]">Content Curator</option>
              </select>
              <button
                type="submit"
                disabled={adding}
                className="lg-btn-gold rounded-full px-5 font-bold text-xs shrink-0 disabled:opacity-60 cursor-pointer"
              >
                {adding ? 'מוסיף...' : 'הוסף'}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Team Directory Table */}
      <div className="rounded-[26px] lg-surface lg-sheen overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-medium text-neutral-300 tracking-wider">
                <th className="py-3.5 px-5 font-medium">שם</th>
                <th className="py-3.5 px-5 font-medium">אימייל Google</th>
                <th className="py-3.5 px-5 font-medium">תפקיד</th>
                <th className="py-3.5 px-5 font-medium">כניסה אחרונה</th>
                <th className="py-3.5 px-5 font-medium text-left">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-sm">
              {teamMembers.map((member) => {
                const isOwner = member.email.toLowerCase() === OWNER_EMAIL;
                const isConfirming = confirmDeleteId === member.id;
                return (
                  <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 font-medium text-white">
                      {member.name}
                    </td>
                    <td className="py-4 px-5 text-neutral-300 font-mono text-xs" dir="ltr">
                      {member.email}
                    </td>
                    <td className="py-4 px-5">
                      {isOwner ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
                          <Lock className="w-3 h-3" />
                          Super Admin (בעלים)
                        </span>
                      ) : (
                        <select
                          aria-label={`תפקיד עבור ${member.name}`}
                          value={member.role}
                          onChange={(e) =>
                            onUpdateRole(member.id, e.target.value as AdminRole)
                          }
                          className="lg-input rounded-full px-3 py-1.5 text-xs text-white cursor-pointer"
                        >
                          <option value="Super Admin" className="bg-[#0d0d12]">Super Admin</option>
                          <option value="Studio Producer" className="bg-[#0d0d12]">Studio Producer</option>
                          <option value="Content Curator" className="bg-[#0d0d12]">Content Curator</option>
                        </select>
                      )}
                    </td>
                    <td className="py-4 px-5 text-xs text-neutral-400 font-mono tabular-nums">
                      {member.lastLogin}
                    </td>
                    <td className="py-4 px-5 text-left">
                      {!isOwner && (
                        <div className="inline-flex items-center gap-1.5">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteMember(member.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="h-8 px-3 rounded-full lg-btn-crimson text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>הסר</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                aria-label="בטל הסרה"
                                className="w-8 h-8 rounded-full lg-btn-glass text-neutral-200 inline-flex items-center justify-center cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(member.id)}
                              aria-label={`הסר הרשאה של ${member.name}`}
                              className="w-8 h-8 rounded-full lg-btn-glass text-neutral-300 hover:text-[#f07070] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {teamMembers.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-neutral-500">
                    אין חברי צוות נוספים מלבד הבעלים הראשי.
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
