import React from 'react';
import { ChevronLeft, ChevronRight, FileDown, ImageDown } from 'lucide-react';
import {
  formatCurrency,
  formatExactDurationLocalized,
  TRANSLATIONS,
} from '../i18n/translations';
import type {
  AppLanguage,
  DayFlagsMap,
  MileageSettings,
  MonthlySummary,
} from '../types/mileage';
import { fmtKm, formatMonthLabel, getUsageLabel } from '../utils/calculations';

interface MonthlyViewProps {
  language: AppLanguage;
  monthPrefix: string;
  onShiftMonth: (delta: number) => void;
  summary: MonthlySummary;
  settings: MileageSettings;
  dayFlags: DayFlagsMap;
  exportingPng: boolean;
  exportingPdf: boolean;
  onExportPdf: () => void;
  onExportPng: () => void;
  onOpenDate: (date: string) => void;
}

export const MonthlyView: React.FC<MonthlyViewProps> = ({
  language,
  monthPrefix,
  onShiftMonth,
  summary,
  settings,
  dayFlags,
  exportingPng,
  exportingPdf,
  onExportPdf,
  onExportPng,
  onOpenDate,
}) => {
  const t = TRANSLATIONS[language];
  const usageLabel = getUsageLabel(settings);
  const limit = Math.max(1, settings.monthlyLimit || 3000);
  const pct = Math.min(100, Math.round((summary.officeKm / limit) * 100));
  const overLimit = summary.officeKm > limit;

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
      <div className="space-y-4 lg:col-span-7">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          {/* Month Stepper */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-950">
            <button
              type="button"
              onClick={() => onShiftMonth(-1)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={t.monthly.prevMonth}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="text-center">
              <div className="text-base font-bold text-slate-900 dark:text-white">
                {formatMonthLabel(monthPrefix)}
              </div>
              <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                {t.monthly.activeMeta(monthPrefix, summary.activeDays, summary.tripCount)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onShiftMonth(1)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={t.monthly.nextMonth}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Monthly Limit Progress */}
          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {t.monthly.limitProgress(usageLabel)}
              </span>
              <span
                className={`font-mono-num font-bold ${
                  overLimit
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                {fmtKm(summary.officeKm)} / {limit.toLocaleString()} KM ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  overLimit ? 'bg-rose-500' : pct > 85 ? 'bg-amber-500' : 'bg-indigo-600'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Breakdown Rows */}
          <div className="mt-5 divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.usageKmLimit(usageLabel, settings.monthlyLimit.toLocaleString())}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(summary.officeKm)}
              </strong>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.totalOdometerKm}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(summary.allKm)}
              </strong>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.extraKm(extraKmRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {fmtKm(summary.extraKm)} ({formatCurrency(summary.extraKmPay, language)})
              </strong>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.normalOt(otRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {formatExactDurationLocalized(summary.otMinutes / 60, language)} (
                {formatCurrency(summary.otPay, language)})
              </strong>
            </div>

            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-slate-600 dark:text-slate-400">
                {t.monthly.sunHoliday(holRateText)}
              </span>
              <strong className="font-mono-num text-slate-900 dark:text-white whitespace-nowrap">
                {formatExactDurationLocalized(summary.holMinutes / 60, language)} (
                {formatCurrency(summary.holPay, language)})
              </strong>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 text-base">
              <span className="font-bold text-slate-900 dark:text-white">
                {t.monthly.totalAdditionalPay}
              </span>
              <strong className="font-mono-num font-bold text-amber-600 dark:text-amber-300 whitespace-nowrap">
                {formatCurrency(summary.grandTotalPay, language)}
              </strong>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={onExportPdf}
              disabled={exportingPdf}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98] disabled:opacity-60"
            >
              <FileDown className="h-4 w-4 shrink-0" />
              <span>{exportingPdf ? t.monthly.generatingPdf : t.monthly.exportMonthlyPdf}</span>
            </button>
            <button
              type="button"
              onClick={onExportPng}
              disabled={exportingPng}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-[0.98] disabled:opacity-60 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <ImageDown className="h-4 w-4 shrink-0" />
              <span>{exportingPng ? t.monthly.generatingPng : t.monthly.exportSelectedDayPng}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Holidays & Day Offs Column */}
      <div className="space-y-4 lg:col-span-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.monthly.holidaysTitle}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.monthly.holidaysSubtitle}
          </p>

          {summary.holidayDates.length === 0 && summary.dayoffDates.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.monthly.noFlags(monthPrefix)}
            </p>
          ) : (
            <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
              {summary.holidayDates.map((d) => (
                <button
                  key={`hol-${d}`}
                  type="button"
                  onClick={() => onOpenDate(d)}
                  className="flex min-h-[46px] w-full items-center justify-between gap-2 py-2 text-left transition hover:opacity-80"
                >
                  <div>
                    <div className="font-mono-num text-sm font-semibold text-rose-700 dark:text-rose-400">
                      {d}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {t.monthly.publicHoliday} ·{' '}
                      {dayFlags[d]?.holidayNote || t.monthly.publicHoliday}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{t.monthly.open}</span>
                </button>
              ))}
              {summary.dayoffDates.map((d) => (
                <button
                  key={`off-${d}`}
                  type="button"
                  onClick={() => onOpenDate(d)}
                  className="flex min-h-[46px] w-full items-center justify-between gap-2 py-2 text-left transition hover:opacity-80"
                >
                  <div>
                    <div className="font-mono-num text-sm font-semibold text-sky-700 dark:text-sky-400">
                      {d}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {t.monthly.dayOff} · {dayFlags[d]?.dayoffNote || t.monthly.dayOff}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{t.monthly.open}</span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.monthly.vehicleInfoTitle}
          </h3>
          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500 dark:text-slate-400">{t.monthly.company}</dt>
              <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                {settings.companyName}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500 dark:text-slate-400">{t.monthly.vehicle}</dt>
              <dd className="font-mono-num font-medium text-slate-900 dark:text-slate-100">
                {settings.carNo} · {settings.carType}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500 dark:text-slate-400">{t.monthly.driver}</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">{settings.driver}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-500 dark:text-slate-400">{t.monthly.workHours}</dt>
              <dd className="font-mono-num font-medium text-slate-900 dark:text-slate-100">
                {settings.workStart} – {settings.workEnd}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
};
