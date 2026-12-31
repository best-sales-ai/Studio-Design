import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { Lock, Globe, AlertCircle, Loader2 } from 'lucide-react';
import { auth, googleProvider } from '../../lib/firebase';

interface AdminLoginProps {
  authError: string | null;
  checkingAccess: boolean;
  onClearError: () => void;
  onBackToWebsite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  authError,
  checkingAccess,
  onClearError,
  onBackToWebsite,
}) => {
  const [signingIn, setSigningIn] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLocalError(null);
    onClearError();
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: unknown) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setLocalError('חלון ההתחברות נסגר לפני השלמת האימות.');
      } else if (code === 'auth/popup-blocked') {
        setLocalError('הדפדפן חסם את חלון ההתחברות של Google. אנא אפשר חלונות קופצים ונסה שוב.');
      } else if (code === 'auth/unauthorized-domain') {
        setLocalError('הדומיין הנוכחי טרם אושר בהגדרות Firebase Authentication.');
      } else {
        setLocalError('ההתחברות עם Google נכשלה. נסה שוב בעוד רגע.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const displayError = localError || authError;
  const isBusy = signingIn || checkingAccess;

  return (
    <div
      className="flex-grow min-h-[calc(100dvh-72px)] bg-transparent flex items-center justify-center p-6"
      dir="rtl"
    >
      <div className="relative w-full max-w-md rounded-[30px] lg-surface-strong lg-sheen overflow-hidden">
        <div className="h-[2px] w-full bg-gradient-to-l from-[#D4AF37] via-[#B22222] to-transparent" />

        <div className="p-8 sm:p-10 space-y-8 text-center relative z-10">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl border border-[#D4AF37]/45 bg-[#D4AF37]/15 mx-auto flex items-center justify-center text-[#D4AF37]">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#D4AF37] uppercase" dir="ltr">
                MAISON M · GOOGLE AUTH
              </p>
              <h2 className="font-serif-editorial text-3xl font-bold text-white leading-tight">
                כניסת מנהלים
              </h2>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
              הגישה למערכת הניהול מותרת לחשבונות Google מאומתים ומורשים בלבד.
            </p>
          </div>

          {displayError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#B22222]/25 border border-[#B22222]/55 text-right text-xs text-red-100 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 text-[#f07070] shrink-0 mt-0.5" />
              <span>{displayError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isBusy}
            className="w-full rounded-full flex items-center justify-center gap-3 bg-white/95 hover:bg-[#D4AF37] disabled:opacity-60 disabled:cursor-not-allowed text-[#050505] font-bold py-4 px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_30px_-10px_rgba(0,0,0,0.6)] transition-all text-sm cursor-pointer"
          >
            {isBusy ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>מאמת הרשאות...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
                <span>התחבר עם Google</span>
              </>
            )}
          </button>

          <div className="pt-5 border-t border-white/10">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="text-xs font-medium text-neutral-400 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>חזרה לאתר הראשי</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
