import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage } from '../types/mileage';

interface DayFlagModalProps {
  open: boolean;
  language: AppLanguage;
  flagType: 'holiday' | 'dayoff' | null;
  dateStr: string;
  dayName: string;
  isCurrentlySet: boolean;
  initialNote: string;
  onConfirm: (yes: boolean, note: string) => void;
  onClose: () => void;
}

export const DayFlagModal: React.FC<DayFlagModalProps> = ({
  open,
  language,
  flagType,
  dateStr,
  dayName,
  isCurrentlySet,
  initialNote,
  onConfirm,
  onClose,
}) => {
  const [note, setNote] = useState(initialNote);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (open) setNote(initialNote);
  }, [open, initialNote]);

  if (!open || !flagType) return null;

  const label = flagType === 'holiday' ? t.modals.holidayTitle : t.modals.dayoffTitle;
  const currentLabel = isCurrentlySet ? t.dayTypes.yes : t.dayTypes.no;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-t-3xl border border-slate-200 bg-white p-5 pb-safe text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:rounded-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold">{label}</h3>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.modals.flagDesc(dateStr, dayName, label, currentLabel)}
        </p>

        <div className="mt-4">
          <label
            htmlFor="flag-note-input"
            className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            {t.modals.flagNoteLabel}
          </label>
          <input
            id="flag-note-input"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.modals.flagNotePlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onConfirm(true, note.trim())}
            className="min-h-[44px] rounded-xl bg-emerald-600 px-3 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
          >
            {t.modals.flagYes}
          </button>
          <button
            type="button"
            onClick={() => onConfirm(false, '')}
            className="min-h-[44px] rounded-xl bg-rose-600 px-3 text-sm font-semibold text-white transition hover:bg-rose-500 active:scale-[0.98]"
          >
            {t.modals.flagNo}
          </button>
        </div>
      </div>
    </div>
  );
};
