import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Application boundary caught error:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-[60vh] bg-[#050505] flex items-center justify-center p-6 text-center"
          dir="rtl"
        >
          <div className="max-w-md w-full bg-[#0a0a0a] border border-[#B22222]/50 p-8 space-y-5">
            <AlertTriangle className="w-8 h-8 text-[#e05252] mx-auto" />
            <h2 className="font-serif-editorial text-2xl font-bold text-white">
              אירעה שגיאה בטעינת המערכת
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              לא ניתן היה להשלים את הפעולה. נסה לרענן את המסך או לוודא שהחשבון שלך מורשה.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#050505] text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>נסה שוב</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
