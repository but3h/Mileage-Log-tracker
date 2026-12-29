import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 3200);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const styles =
    toast.tone === 'success'
      ? 'border-emerald-500/40 bg-emerald-600 text-white'
      : toast.tone === 'error'
        ? 'border-rose-500/40 bg-rose-600 text-white'
        : 'border-slate-700 bg-slate-900 text-white dark:bg-slate-800';

  const Icon =
    toast.tone === 'success' ? CheckCircle2 : toast.tone === 'error' ? AlertCircle : Info;

  return (
    <div
      role="status"
      className="fixed left-4 right-4 top-16 z-[60] flex justify-center pointer-events-none sm:left-auto sm:right-5 sm:top-5"
    >
      <div
        className={`pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium shadow-xl animate-sheet-up ${styles}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 rounded-lg p-1 opacity-80 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
