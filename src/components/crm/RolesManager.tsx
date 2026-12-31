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
      <div className="border-b border-[#DED8CE] pb-5 space-y-1">
        <h3 className="font-serif-editorial text-2xl font-medium text-[#1A1918]">
          הרשאות צוות וחשבונות Google
        </h3>
        <p className="text-xs text-[#6B655E]">
          הגדרת כתובות Google מאומתות המורשות להתחבר ל-CRM ורמת הגישה של כל אחת.
        </p>
      </div>

      {/* Add Member Form */}
      <form
        onSubmit={handleSubmit}
        className="editorial-surface p-6 space-y-4 overflow-hidden"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-medium text-[#1A1918] flex items-center gap-2 tracking-wider">
            <UserPlus className="w-4 h-4 text-[#4A4641]" />
            <span>הוספת איש צוות מורשה</span>
          </h4>
          {successMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#1A1918]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              נוסף למערכת
            </span>
          )}
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-xs text-[#5C1A1A] bg-[#F2E6E6] border border-[#8C2D2D]/35 px-4 py-2.5"
          >
            {errorMsg}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[11px] text-[#6B655E]">שם מלא</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="לדוגמה: אלנה רוסטובה"
              className="w-full editorial-input px-4 py-2.5 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] text-[#6B655E]">כתובת אימייל Google</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full editorial-input px-4 py-2.5 text-sm font-mono text-left"
              dir="ltr"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] text-[#6B655E]">תפקיד והרשאה</label>
            <div className="flex gap-2">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className="flex-grow editorial-input px-3 py-2.5 text-sm"
              >
                <option value="Super Admin" className="bg-[#FBF9F6] text-[#1A1918]">Super Admin</option>
                <option value="Studio Producer" className="bg-[#FBF9F6] text-[#1A1918]">Studio Producer</option>
                <option value="Content Curator" className="bg-[#FBF9F6] text-[#1A1918]">Content Curator</option>
              </select>
              <button
                type="submit"
                disabled={adding}
                className="editorial-btn-primary px-5 font-medium text-xs shrink-0 disabled:opacity-60 cursor-pointer"
              >
                {adding ? 'מוסיף...' : 'הוסף'}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Team Directory Table */}
      <div className="editorial-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#DED8CE] bg-[#EFECE6]/70 text-[11px] font-medium text-[#6B655E] tracking-wider">
                <th className="py-3.5 px-5 font-medium">שם</th>
                <th className="py-3.5 px-5 font-medium">אימייל Google</th>
                <th className="py-3.5 px-5 font-medium">תפקיד</th>
                <th className="py-3.5 px-5 font-medium">כניסה אחרונה</th>
                <th className="py-3.5 px-5 font-medium text-left">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DED8CE] text-sm">
              {teamMembers.map((member) => {
                const isOwner = member.email.toLowerCase() === OWNER_EMAIL;
                const isConfirming = confirmDeleteId === member.id;
                return (
                  <tr key={member.id} className="hover:bg-[#EFECE6]/50 transition-colors">
                    <td className="py-4 px-5 font-medium text-[#1A1918]">
                      {member.name}
                    </td>
                    <td className="py-4 px-5 text-[#4A4641] font-mono text-xs" dir="ltr">
                      {member.email}
                    </td>
                    <td className="py-4 px-5">
                      {isOwner ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#1A1918] font-medium">
                          <Lock className="w-3 h-3 text-[#6B655E]" />
                          Super Admin (בעלים)
                        </span>
                      ) : (
                        <select
                          aria-label={`תפקיד עבור ${member.name}`}
                          value={member.role}
                          onChange={(e) =>
                            onUpdateRole(member.id, e.target.value as AdminRole)
                          }
                          className="editorial-input px-3 py-1.5 text-xs cursor-pointer"
                        >
                          <option value="Super Admin" className="bg-[#FBF9F6] text-[#1A1918]">Super Admin</option>
                          <option value="Studio Producer" className="bg-[#FBF9F6] text-[#1A1918]">Studio Producer</option>
                          <option value="Content Curator" className="bg-[#FBF9F6] text-[#1A1918]">Content Curator</option>
                        </select>
                      )}
                    </td>
                    <td className="py-4 px-5 text-xs text-[#7A736A] font-mono tabular-nums">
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
                                className="h-8 px-3 bg-[#8C2D2D] text-[#F7F5F0] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>הסר</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                aria-label="בטל הסרה"
                                className="w-8 h-8 editorial-btn-secondary inline-flex items-center justify-center cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(member.id)}
                              aria-label={`הסר הרשאה של ${member.name}`}
                              className="w-8 h-8 border border-[#DED8CE] bg-[#FBF9F6] text-[#6B655E] hover:text-[#8C2D2D] hover:border-[#8C2D2D] inline-flex items-center justify-center cursor-pointer transition-colors"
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
                  <td colSpan={5} className="py-12 text-center text-xs text-[#7A736A]">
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
