import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage, TripRecord } from '../types/mileage';

interface EditTripModalProps {
  language: AppLanguage;
  trip: TripRecord | null;
  usageLabel: string;
  locations: string[];
  onSave: (updated: TripRecord) => void;
  onError: (msg: string) => void;
  onClose: () => void;
}

export const EditTripModal: React.FC<EditTripModalProps> = ({
  language,
  trip,
  usageLabel,
  locations,
  onSave,
  onError,
  onClose,
}) => {
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('18:00');
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [startKm, setStartKm] = useState('');
  const [endKm, setEndKm] = useState('');
  const [isOfficeUse, setIsOfficeUse] = useState(true);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (trip) {
      setDate(trip.date);
      setStartTime(trip.startTime || '08:00');
      setEndTime(trip.endTime || '18:00');
      setDeparture(trip.departure || '');
      setArrival(trip.arrival || '');
      setStartKm(String(trip.startKm));
      setEndKm(String(trip.endKm));
      setIsOfficeUse(!!trip.isOfficeUse);
    }
  }, [trip]);

  if (!trip) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sKm = parseFloat(startKm);
    const eKm = parseFloat(endKm);
    const dep = departure.trim();
    const arr = arrival.trim();

    if (
      !date ||
      !startTime ||
      !endTime ||
      !dep ||
      !arr ||
      Number.isNaN(sKm) ||
      Number.isNaN(eKm) ||
      eKm < sKm
    ) {
      onError(t.toasts.validationEdit);
      return;
    }

    onSave({
      ...trip,
      date,
      startTime,
      endTime,
      departure: dep,
      arrival: arr,
      startKm: sKm,
      endKm: eKm,
      distance: +(eKm - sKm).toFixed(1),
      isOfficeUse,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 pb-safe text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:rounded-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-base font-bold">{t.modals.editTripTitle}</h3>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.modals.dateLabel}
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.modals.startTimeLabel}
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.modals.endTimeLabel}
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.modals.departureLabel}
            </label>
            <input
              type="text"
              list="edit-location-list"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.modals.arrivalLabel}
            </label>
            <input
              type="text"
              list="edit-location-list"
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <datalist id="edit-location-list">
              {locations.map((loc) => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.modals.startKmLabel}
              </label>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                value={startKm}
                onChange={(e) => setStartKm(e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.modals.endKmLabel}
              </label>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                value={endKm}
                onChange={(e) => setEndKm(e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-950">
            <input
              type="checkbox"
              checked={isOfficeUse}
              onChange={(e) => setIsOfficeUse(e.target.checked)}
              className="h-5 w-5 rounded accent-indigo-600"
            />
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.today.includeUsage(usageLabel)}
            </span>
          </label>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="submit"
            className="min-h-[44px] rounded-xl bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
          >
            {t.modals.saveChanges}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.modals.cancel}
          </button>
        </div>
      </form>
    </div>
  );
};
