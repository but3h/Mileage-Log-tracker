import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  ImageDown,
  Pencil,
  Play,
  Square,
  Trash2,
} from 'lucide-react';
import {
  formatCurrency,
  formatExactDurationLocalized,
  formatOTType,
  formatWeekday,
  TRANSLATIONS,
} from '../i18n/translations';
import type {
  ActiveTrip,
  AppLanguage,
  DateStatus,
  DayFlagsMap,
  MileageSettings,
  MonthlySummary,
  TripRecord,
} from '../types/mileage';
import {
  calcTripOT,
  fmtKm,
  formatAMPM,
  getElapsedSinceTime24,
  getLatestEndKm,
  getUsageLabel,
} from '../utils/calculations';

interface TodayViewProps {
  language: AppLanguage;
  selectedDate: string;
  onChangeDate: (date: string) => void;
  onShiftDate: (delta: number) => void;
  dateStatus: DateStatus;
  settings: MileageSettings;
  allTrips: TripRecord[];
  dayTrips: TripRecord[];
  dayFlags: DayFlagsMap;
  monthlySummary: MonthlySummary;
  activeTrip: ActiveTrip | null;
  locations: string[];
  prevOfficeKm: number;
  dailyOfficeKm: number;
  cumulativeKm: number;
  dailyOtHours: number;
  dailyOtPay: number;
  exportingPng: boolean;
  exportingPdf: boolean;
  onOpenFlagModal: (type: 'holiday' | 'dayoff') => void;
  onStartTrip: (payload: {
    startKm: number;
    departure: string;
    arrival: string;
    isOfficeUse: boolean;
  }) => void;
  onEndTrip: (endKm: number) => void;
  onCancelActiveTrip: () => void;
  onEditTrip: (trip: TripRecord) => void;
  onDeleteTrip: (trip: TripRecord) => void;
  onExportPng: () => void;
  onExportPdf: () => void;
  onValidationError: (msg: string) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  language,
  selectedDate,
  onChangeDate,
  onShiftDate,
  dateStatus,
  settings,
  allTrips,
  dayTrips,
  dayFlags,
  monthlySummary,
  activeTrip,
  locations,
  prevOfficeKm,
  dailyOfficeKm,
  cumulativeKm,
  dailyOtHours,
  dailyOtPay,
  exportingPng,
  exportingPdf,
  onOpenFlagModal,
  onStartTrip,
  onEndTrip,
  onCancelActiveTrip,
  onEditTrip,
  onDeleteTrip,
  onExportPng,
  onExportPdf,
  onValidationError,
}) => {
  const t = TRANSLATIONS[language];
  const usageLabel = getUsageLabel(settings);
  const [startKm, setStartKm] = useState(() => getLatestEndKm(allTrips));
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [isOfficeUse, setIsOfficeUse] = useState(true);
  const [endKm, setEndKm] = useState('');
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    const latest = getLatestEndKm(allTrips);
    if (latest && !activeTrip) {
      setStartKm(latest);
    }
  }, [allTrips.length, activeTrip]);

  useEffect(() => {
    if (!activeTrip) {
      setElapsed('');
      return;
    }
    const update = () => {
      setElapsed(getElapsedSinceTime24(activeTrip.startTime, activeTrip.date));
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [activeTrip]);

  const savedChips = locations.slice(-10);
  const monthStartStr = `${selectedDate.slice(0, 7)}-01`;

  const dayTypeParts: string[] = [];
  if (dateStatus.isSunday) dayTypeParts.push(t.dayTypes.sunday);
  if (dateStatus.isHoliday) dayTypeParts.push(t.dayTypes.holiday);
  if (dateStatus.isDayOff) dayTypeParts.push(t.dayTypes.dayoff);
  const dayTypeText = dayTypeParts.length > 0 ? dayTypeParts.join(' · ') : t.dayTypes.normal;

  const flagNotes: string[] = [];
  if (dateStatus.isHoliday) {
    flagNotes.push(`${t.dayTypes.holidayPrefix}: ${dateStatus.holidayNote || t.dayTypes.yes}`);
  }
  if (dateStatus.isDayOff) {
    flagNotes.push(`${t.dayTypes.dayoffPrefix}: ${dateStatus.dayoffNote || t.dayTypes.yes}`);
  }

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedStart = parseFloat(startKm);
    const dep = departure.trim();
    const arr = arrival.trim();
    if (Number.isNaN(parsedStart) || !dep || !arr) {
      onValidationError(t.toasts.validationStart);
      return;
    }
    onStartTrip({
      startKm: parsedStart,
      departure: dep,
      arrival: arr,
      isOfficeUse,
    });
    setDeparture('');
    setArrival('');
  };

  const handleEnd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip) return;
    const parsedEnd = parseFloat(endKm);
    if (Number.isNaN(parsedEnd) || parsedEnd < activeTrip.startKm) {
      onValidationError(t.toasts.validationEnd(activeTrip.startKm));
      return;
    }
    onEndTrip(parsedEnd);
    setEndKm('');
  };

  const extraKmRateText = settings.enableExtraKm
    ? t.monthly.perKm(formatCurrency(settings.extraKmRate, language))
    : t.monthly.off;
  const otRateText = settings.enableOT
    ? t.monthly.perHr(formatCurrency(settings.otRate, language))
    : t.monthly.off;
  const holRateText = settings.enableHoliday
    ? t.monthly.perHr(formatCurrency(settings.holidayRate, language))
    : t.monthly.off;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
      {/* Left Column: Date, Vehicle Summary & KPIs */}
      <div className="space-y-4 lg:col-span-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          {/* Date Stepper */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => onShiftDate(-1)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-200/70 active:scale-95 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={t.today.prevDay}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 flex-1 flex-col items-center">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => e.target.value && onChangeDate(e.target.value)}
                aria-label="Selected date"
                className="font-mono-num w-full max-w-[165px] cursor-pointer bg-transparent text-center text-base font-bold text-slate-900 focus:outline-none dark:text-slate-100"
              />
              <span className="truncate text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {formatWeekday(dateStatus, language)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onShiftDate(1)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-200/70 active:scale-95 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={t.today.nextDay}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Day Status Metadata & Flag Controls */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p
              className={`text-xs font-semibold ${
                dateStatus.isHoliday
                  ? 'text-rose-600 dark:text-rose-400'
                  : dateStatus.isDayOff
                    ? 'text-sky-600 dark:text-sky-400'
                    : dateStatus.isSunday
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {dayTypeText}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenFlagModal('holiday')}
                className={`min-h-[38px] rounded-lg px-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  dateStatus.isHoliday
                    ? 'bg-rose-600 text-white hover:bg-rose-500'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {t.dayTypes.holidayBtn}
              </button>
              <button
                type="button"
                onClick={() => onOpenFlagModal('dayoff')}
                className={`min-h-[38px] rounded-lg px-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  dateStatus.isDayOff
                    ? 'bg-sky-600 text-white hover:bg-sky-500'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {t.dayTypes.dayoffBtn}
              </button>
            </div>
          </div>

          {flagNotes.length > 0 && (
            <div className="mt-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-200">
              {flagNotes.join(' · ')}
            </div>
          )}

          {/* Vehicle Meta Strip */}
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-slate-200 py-3 dark:border-slate-800">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.vehicle.carNo}
              </div>
              <div className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                {settings.carNo}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.vehicle.carType}
              </div>
              <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {settings.carType}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.vehicle.driver}
              </div>
              <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {settings.driver}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.vehicle.fuelType}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {settings.fuelType}
              </div>
            </div>
          </div>

          {/* Carry Forward / Range Summary Rows */}
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.today.rangeLabel(monthStartStr, selectedDate, usageLabel)}
              </span>
              <span className="font-mono-num font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap shrink-0">
                {fmtKm(cumulativeKm)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.today.broughtForward}
              </span>
              <span className="font-mono-num font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0">
                {fmtKm(prevOfficeKm)}
              </span>
            </div>
          </div>

          {/* 4-Metric KPI Grid */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3 dark:bg-indigo-950/60">
              <div className="truncate text-[11px] font-medium text-indigo-700 dark:text-indigo-200">
                {t.today.usageToday(usageLabel)}
              </div>
              <div className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                {fmtKm(dailyOfficeKm)}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.today.cumulative}
              </div>
              <div className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100">
                {fmtKm(cumulativeKm)}
              </div>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
              <div className="truncate text-[11px] font-medium text-amber-800 dark:text-amber-200">
                {dateStatus.isSunday || dateStatus.isHoliday
                  ? t.today.sunHolidayHours
                  : t.today.otHoursAfter(formatAMPM(settings.workEnd))}
              </div>
              <div className="font-mono-num mt-0.5 text-lg font-bold text-amber-700 dark:text-amber-300">
                {formatExactDurationLocalized(dailyOtHours, language)}
              </div>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
              <div className="truncate text-[11px] font-medium text-amber-800 dark:text-amber-200">
                {t.today.otHolidayPay}
              </div>
              <div className="font-mono-num mt-0.5 text-base font-bold text-amber-700 dark:text-amber-300">
                {formatCurrency(dailyOtPay, language)}
              </div>
            </div>
          </div>

          {/* Quick Export Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onExportPng}
              disabled={exportingPng}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] disabled:opacity-60 whitespace-nowrap"
            >
              <ImageDown className="h-4 w-4 shrink-0" />
              <span>{exportingPng ? t.today.exporting : t.today.dailyPng}</span>
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              disabled={exportingPdf}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-[0.98] disabled:opacity-60 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <FileDown className="h-4 w-4 shrink-0" />
              <span>{exportingPdf ? t.today.exporting : t.today.monthlyPdf}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Right Column: Active Trip / Start Trip + Today's History + Original Inline Monthly Summary */}
      <div className="space-y-4 lg:col-span-7">
        {activeTrip ? (
          <section className="rounded-2xl border border-amber-500/50 bg-amber-500/10 p-4 shadow-sm dark:bg-amber-950/30 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  {t.today.ongoingTrip} {elapsed ? `· ${elapsed}` : ''}
                </div>
                <h2 className="mt-1 truncate text-lg font-bold text-slate-900 dark:text-white">
                  {activeTrip.departure} → {activeTrip.arrival}
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {t.today.startMeta}{' '}
                  <span className="font-mono-num font-semibold">
                    {formatAMPM(activeTrip.startTime)}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num font-semibold">{activeTrip.startKm} KM</span>
                  <span aria-hidden="true"> · </span>
                  <span>{activeTrip.isOfficeUse ? usageLabel : t.trips.excluded}</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleEnd} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="end-km-input"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {t.today.endKmLabel}
                </label>
                <input
                  id="end-km-input"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  value={endKm}
                  onChange={(e) => setEndKm(e.target.value)}
                  placeholder={`>= ${activeTrip.startKm}`}
                  className="font-mono-num min-h-[48px] w-full rounded-xl border border-amber-500/40 bg-white px-4 text-base font-semibold text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
                >
                  <Square className="h-4 w-4 fill-current" />
                  <span>{t.today.endTrip}</span>
                </button>
                <button
                  type="button"
                  onClick={onCancelActiveTrip}
                  className="min-h-[48px] rounded-xl bg-rose-600 text-sm font-semibold text-white transition hover:bg-rose-500 active:scale-[0.98]"
                >
                  {t.today.cancel}
                </button>
              </div>
            </form>
          </section>
        ) : (
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.today.startNewTrip}
            </h2>

            <form onSubmit={handleStart} className="mt-3.5 space-y-3.5">
              <div>
                <label
                  htmlFor="start-km-input"
                  className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  {t.today.startKmLabel}
                </label>
                <input
                  id="start-km-input"
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  value={startKm}
                  onChange={(e) => setStartKm(e.target.value)}
                  placeholder="e.g. 10015"
                  className="font-mono-num min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="departure-input"
                    className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    {t.today.departureLabel}
                  </label>
                  <input
                    id="departure-input"
                    type="text"
                    list="shared-location-list"
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    placeholder={t.today.departurePlaceholder}
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {savedChips.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {savedChips.map((loc) => (
                        <button
                          key={`dep-${loc}`}
                          type="button"
                          onClick={() => setDeparture(loc)}
                          className="min-h-[32px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="arrival-input"
                    className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    {t.today.arrivalLabel}
                  </label>
                  <input
                    id="arrival-input"
                    type="text"
                    list="shared-location-list"
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    placeholder={t.today.arrivalPlaceholder}
                    className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  {savedChips.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {savedChips.map((loc) => (
                        <button
                          key={`arr-${loc}`}
                          type="button"
                          onClick={() => setArrival(loc)}
                          className="min-h-[32px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <label className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                <input
                  type="checkbox"
                  checked={isOfficeUse}
                  onChange={(e) => setIsOfficeUse(e.target.checked)}
                  className="h-5 w-5 rounded accent-indigo-600"
                />
                <span className="text-sm leading-tight">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {t.today.includeUsage(usageLabel)}
                  </strong>
                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                    {t.today.includeUsageHint}
                  </span>
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t.today.startTripBtn}</span>
              </button>
            </form>
          </section>
        )}

        {/* Today's Trips List */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.today.tripHistoryToday}
            </h2>
            <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.today.tripCount(dayTrips.length)}
            </span>
          </div>

          {dayTrips.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {dateStatus.isDayOff ? t.today.emptyDayOff : t.today.emptyNoTrips}
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {dayTrips.map((trip) => {
                const ot = calcTripOT(trip, settings, dayFlags);
                return (
                  <div
                    key={trip.id}
                    className={`flex items-start justify-between gap-3 py-3.5 first:pt-1 last:pb-1 ${
                      trip.isOfficeUse ? '' : 'opacity-75'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {trip.departure} → {trip.arrival}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        <span className="font-mono-num">
                          {formatAMPM(trip.startTime)} – {formatAMPM(trip.endTime)}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono-num">
                          {trip.startKm} → {trip.endKm} KM
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                        <span
                          className={
                            trip.isOfficeUse
                              ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                              : 'font-medium text-slate-500 dark:text-slate-400'
                          }
                        >
                          {trip.isOfficeUse ? usageLabel : t.today.notCounted}
                        </span>
                        {ot.otHours > 0 && (
                          <>
                            <span aria-hidden="true" className="text-slate-400">
                              ·
                            </span>
                            <span className="font-mono-num font-semibold text-amber-700 dark:text-amber-400">
                              {formatOTType(ot.type, language)}:{' '}
                              {formatExactDurationLocalized(ot.otHours, language)} (
                              {formatCurrency(ot.otPay, language)})
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span
                        className={`font-mono-num text-sm font-bold ${
                          trip.isOfficeUse
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {fmtKm(trip.distance)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onEditTrip(trip)}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-sky-600 transition hover:bg-sky-500/10 dark:text-sky-400"
                          aria-label={`${t.today.editAria} ${trip.departure} to ${trip.arrival}`}
                          title={t.today.editBtn}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTrip(trip)}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400"
                          aria-label={`${t.today.deleteAria} ${trip.departure} to ${trip.arrival}`}
                          title={t.today.deleteBtn}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Inline Monthly Summary (original v14 main-screen feature) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.monthly.title(monthlySummary.monthPrefix)}
          </h2>
          <div className="mt-2.5 divide-y divide-dashed divide-slate-200 text-xs sm:text-sm dark:divide-slate-800">
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.usageKmLimit(usageLabel, settings.monthlyLimit.toLocaleString())}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(monthlySummary.officeKm)}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.totalOdometerKm}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(monthlySummary.allKm)}
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.extraKm(extraKmRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(monthlySummary.extraKm)} ({formatCurrency(monthlySummary.extraKmPay, language)})
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.normalOt(otRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {formatExactDurationLocalized(monthlySummary.otMinutes / 60, language)} (
                {formatCurrency(monthlySummary.otPay, language)})
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 py-2">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.sunHoliday(holRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {formatExactDurationLocalized(monthlySummary.holMinutes / 60, language)} (
                {formatCurrency(monthlySummary.holPay, language)})
              </strong>
            </div>
            <div className="flex items-center justify-between gap-3 pt-3 text-sm sm:text-base">
              <span className="font-bold text-slate-900 dark:text-white">
                {t.monthly.totalAdditionalPay}
              </span>
              <strong className="font-mono-num font-bold text-amber-600 dark:text-amber-300 whitespace-nowrap">
                {formatCurrency(monthlySummary.grandTotalPay, language)}
              </strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
