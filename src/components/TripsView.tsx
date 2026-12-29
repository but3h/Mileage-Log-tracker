import React, { useMemo, useState } from 'react';
import { Pencil, Search, Trash2 } from 'lucide-react';
import {
  formatCurrency,
  formatExactDurationLocalized,
  formatOTType,
  TRANSLATIONS,
} from '../i18n/translations';
import type { AppLanguage, DayFlagsMap, MileageSettings, TripRecord } from '../types/mileage';
import {
  calcTripOT,
  fmtKm,
  formatAMPM,
  getDateStatus,
  getUsageLabel,
  sortTripsChronologically,
} from '../utils/calculations';

interface TripsViewProps {
  language: AppLanguage;
  trips: TripRecord[];
  settings: MileageSettings;
  dayFlags: DayFlagsMap;
  selectedMonth: string;
  onSelectDateAndOpenToday: (date: string) => void;
  onEditTrip: (trip: TripRecord) => void;
  onDeleteTrip: (trip: TripRecord) => void;
}

type FilterMode = 'all' | 'office' | 'excluded';

export const TripsView: React.FC<TripsViewProps> = ({
  language,
  trips,
  settings,
  dayFlags,
  selectedMonth,
  onSelectDateAndOpenToday,
  onEditTrip,
  onDeleteTrip,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [scope, setScope] = useState<'month' | 'all'>('month');
  const t = TRANSLATIONS[language];
  const usageLabel = getUsageLabel(settings);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortTripsChronologically(trips)
      .reverse()
      .filter((tr) => {
        if (scope === 'month' && !tr.date.startsWith(selectedMonth)) return false;
        if (filter === 'office' && !tr.isOfficeUse) return false;
        if (filter === 'excluded' && tr.isOfficeUse) return false;
        if (!q) return true;
        return (
          tr.departure.toLowerCase().includes(q) ||
          tr.arrival.toLowerCase().includes(q) ||
          tr.date.includes(q)
        );
      });
  }, [trips, scope, selectedMonth, filter, search]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, TripRecord[]>();
    filtered.forEach((tr) => {
      const existing = map.get(tr.date) || [];
      existing.push(tr);
      map.set(tr.date, existing);
    });
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  const totalFilteredKm = filtered.reduce((sum, tr) => sum + tr.distance, 0);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{t.trips.title}</h2>
          <span className="font-mono-num text-xs font-semibold text-slate-600 dark:text-slate-400">
            {t.trips.summaryCount(filtered.length, fmtKm(totalFilteredKm))}
          </span>
        </div>

        {/* Search */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.trips.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
            {(
              [
                { id: 'all', label: t.trips.filterAll },
                { id: 'office', label: usageLabel },
                { id: 'excluded', label: t.trips.filterExcluded },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition whitespace-nowrap ${
                  filter === opt.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => setScope('month')}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition whitespace-nowrap ${
                scope === 'month'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {selectedMonth}
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition whitespace-nowrap ${
                scope === 'all'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.trips.allTime}
            </button>
          </div>
        </div>
      </section>

      {groupedByDate.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t.trips.emptyFiltered}
        </div>
      ) : (
        <div className="space-y-3">
          {groupedByDate.map(([dateStr, items]) => {
            const st = getDateStatus(dateStr, dayFlags);
            const dayKm = items
              .filter((tr) => tr.isOfficeUse)
              .reduce((sum, tr) => sum + tr.distance, 0);
            const dayLabel = language === 'my' ? st.dayNameMy : st.dayNameEn;

            return (
              <section
                key={dateStr}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onSelectDateAndOpenToday(dateStr)}
                    className="text-left transition hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <span className="font-mono-num text-sm font-bold text-slate-900 dark:text-slate-100">
                      {dateStr}
                    </span>
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      {dayLabel}
                      {st.isHoliday
                        ? ` · ${t.trips.holidayTag}`
                        : st.isDayOff
                          ? ` · ${t.trips.dayoffTag}`
                          : ''}
                    </span>
                  </button>
                  <span className="font-mono-num text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {fmtKm(dayKm)}
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {items.map((trip) => {
                    const ot = calcTripOT(trip, settings, dayFlags);
                    return (
                      <div
                        key={trip.id}
                        className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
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
                              {trip.startKm} → {trip.endKm}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span
                              className={
                                trip.isOfficeUse
                                  ? 'font-medium text-emerald-700 dark:text-emerald-400'
                                  : 'text-slate-500'
                              }
                            >
                              {trip.isOfficeUse ? usageLabel : t.trips.excluded}
                            </span>
                          </div>
                          {ot.otHours > 0 && (
                            <div className="font-mono-num mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                              {formatOTType(ot.type, language)}:{' '}
                              {formatExactDurationLocalized(ot.otHours, language)} (
                              {formatCurrency(ot.otPay, language)})
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <span className="font-mono-num mr-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                            {fmtKm(trip.distance)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onEditTrip(trip)}
                            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-sky-600 hover:bg-sky-500/10 dark:text-sky-400"
                            aria-label={t.today.editAria}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteTrip(trip)}
                            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                            aria-label={t.today.deleteAria}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
