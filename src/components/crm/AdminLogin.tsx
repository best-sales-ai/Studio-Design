import React, { useState } from 'react';
import { Lock, ShieldCheck, ArrowRight, Sparkles, Film } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToWebsite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToWebsite }) => {
  const [pin, setPin] = useState('2026');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '2026' || pin === 'admin' || pin === '1234') {
      onLoginSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a12] flex items-center justify-center p-4">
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
            <span className="font-heading text-xs font-semibold tracking-widest text-amber-400 uppercase">
              crm.lumenmotion.studio
            </span>
            <h2 className="font-heading text-2xl font-bold text-white mt-1">
              Studio Admin Portal
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Restricted subdomain for executive producers, lead managers, and gallery curators.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Admin Security PIN (Try: 2026)
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center tracking-widest text-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            {error && (
              <p className="text-xs text-red-400 text-center">Invalid security PIN. Default is 2026.</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all text-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Authenticate Subdomain</span>
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 text-center">
          <button
            onClick={onBackToWebsite}
            className="text-xs font-medium text-slate-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Return to public website (lumenmotion.studio)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
