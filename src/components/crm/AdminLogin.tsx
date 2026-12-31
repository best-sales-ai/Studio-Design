import React, { useState } from 'react';
import { Lock, ShieldCheck, Film, Globe } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (userEmail: string, userName: string) => void;
  onBackToWebsite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToWebsite }) => {
  const [pin, setPin] = useState('2026');
  const [error, setError] = useState(false);

  const handlePinLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '2026' || pin === 'admin' || pin === '1234') {
      onLoginSuccess('shay.etl.dayan@gmail.com', 'שי דיין (Super Admin)');
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleGoogleLogin = () => {
    // Simulate seamless Google Sign-In with Super Admin authority for shay.etl.dayan@gmail.com
    onLoginSuccess('shay.etl.dayan@gmail.com', 'שי דיין (Super Admin)');
  };

  return (
    <div className="min-h-screen bg-[#070a12] flex items-center justify-center p-4" dir="rtl">
      <div className="relative w-full max-w-md bg-[#0b0f19] border border-white/15 rounded-3xl p-8 shadow-2xl space-y-8">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-24 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-indigo-600 p-[1px] mx-auto flex items-center justify-center shadow-lg">
            <div className="w-full h-full bg-[#0b0f19] rounded-[15px] flex items-center justify-center">
              <Lock className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <span className="font-heading text-xs font-semibold tracking-widest text-indigo-400 uppercase font-mono">
              crm.lumenmotion.studio/auth
            </span>
            <h2 className="font-heading text-2xl font-bold text-white mt-1">
              כניסת מנהלים ואימות מערכת
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            התחבר באמצעות חשבון Google מורשה או קוד אבטחה לניהול הסטודיו.
          </p>
        </div>

        {/* Google Sign In Button */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-100 text-slate-900 font-semibold py-3.5 rounded-xl shadow-lg transition-all text-sm group"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.14v3.15C3.15 21.36 7.23 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.14C.41 8.09 0 9.77 0 12s.41 3.91 1.14 5.4l4.14-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.15 2.64 1.14 6.6l4.14 3.15c.95-2.84 3.6-4.95 6.72-4.95z"
            />
          </svg>
          <span>התחבר באמצעות Google (Sign in with Google)</span>
        </button>

        <div className="flex items-center gap-4 text-xs text-slate-500 uppercase">
          <div className="flex-grow border-t border-white/10" />
          <span>או קוד אבטחה</span>
          <div className="flex-grow border-t border-white/10" />
        </div>

        <form onSubmit={handlePinLogin} className="space-y-4">
          <div className="space-y-2">
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="הכנס קוד אבטחה (ברירת מחדל: 2026)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center tracking-widest text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {error && (
              <p className="text-xs text-red-400 text-center">קוד אבטחה שגוי. נסה שוב או התחבר עם Google.</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium py-3 rounded-xl transition-all text-sm border border-white/10"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>כניסה באמצעות קוד אבטחה</span>
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 text-center">
          <button
            onClick={onBackToWebsite}
            className="text-xs font-medium text-slate-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>חזרה לאתר הראשי (lumenmotion.studio)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
