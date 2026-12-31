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
          className="min-h-[60vh] bg-[#F7F5F0] text-[#1A1918] flex items-center justify-center p-6 text-center"
          dir="rtl"
        >
          <div className="max-w-md w-full editorial-surface p-8 space-y-5 overflow-hidden">
            <AlertTriangle className="w-7 h-7 text-[#8C2D2D] mx-auto" />
            <h2 className="font-serif-editorial text-2xl font-medium text-[#1A1918]">
              אירעה שגיאה בטעינת המערכת
            </h2>
            <p className="text-xs text-[#6B655E] leading-relaxed">
              לא ניתן היה להשלים את הפעולה. נסה לרענן את המסך או לוודא שהחשבון שלך מורשה.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="editorial-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium cursor-pointer"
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
