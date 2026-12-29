import React, { useEffect, useRef, useState } from 'react';
import { Download, Moon, Sun, Trash2, Upload } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { AppLanguage, MileageSettings, ThemeMode } from '../types/mileage';
import { USAGE_PRESETS } from '../utils/storage';
import { PWAInstallButton } from './InstallSheet';
import { LanguageSwitcher } from './LanguageSwitcher';

interface SettingsViewProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  settings: MileageSettings;
  theme: ThemeMode;
  tripCount: number;
  onToggleTheme: (next: ThemeMode) => void;
  onSave: (next: MileageSettings) => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => void;
  onRequestClearData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  language,
  onChangeLanguage,
  settings,
  theme,
  tripCount,
  onToggleTheme,
  onSave,
  onExportBackup,
  onImportBackup,
  onRequestClearData,
}) => {
  const [draft, setDraft] = useState<MileageSettings>(settings);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const presetValue = (USAGE_PRESETS as readonly string[]).includes(draft.usageLabel)
    ? draft.usageLabel
    : 'custom';

  const update = <K extends keyof MileageSettings>(key: K, value: MileageSettings[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...draft,
      companyName: draft.companyName.trim() || 'CORPORATE FLEET MANAGEMENT',
      usageLabel: draft.usageLabel.trim() || 'Office Use',
      carNo: draft.carNo.trim() || '-',
      carType: draft.carType.trim() || '-',
      fuelType: draft.fuelType.trim() || '-',
      driver: draft.driver.trim() || '-',
      workStart: draft.workStart || '08:00',
      workEnd: draft.workEnd || '18:00',
      otRate: Number(draft.otRate) || 0,
      holidayRate: Number(draft.holidayRate) || 0,
      monthlyLimit: Number(draft.monthlyLimit) || 3000,
      extraKmRate: Number(draft.extraKmRate) || 0,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportBackup(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
      <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
        {/* Company & Vehicle Info */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.companySection}
          </h2>

          <div className="mt-3.5 space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.companyName}
              </label>
              <input
                type="text"
                value={draft.companyName}
                onChange={(e) => update('companyName', e.target.value)}
                placeholder={t.settings.companyPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.usagePreset}
                </label>
                <select
                  value={presetValue}
                  onChange={(e) => {
                    if (e.target.value !== 'custom') {
                      update('usageLabel', e.target.value);
                    }
                  }}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {USAGE_PRESETS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                  <option value="custom">{t.settings.usageCustomOption}</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.usageCustomLabel}
                </label>
                <input
                  type="text"
                  value={draft.usageLabel}
                  onChange={(e) => update('usageLabel', e.target.value)}
                  placeholder="e.g. CEO Use"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.carNo}
                </label>
                <input
                  type="text"
                  value={draft.carNo}
                  onChange={(e) => update('carNo', e.target.value)}
                  className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.carType}
                </label>
                <input
                  type="text"
                  value={draft.carType}
                  onChange={(e) => update('carType', e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.fuelType}
                </label>
                <input
                  type="text"
                  value={draft.fuelType}
                  onChange={(e) => update('fuelType', e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.settings.driverName}
                </label>
                <input
                  type="text"
                  value={draft.driver}
                  onChange={(e) => update('driver', e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Calculation & Export Toggles */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.calcToggles}
          </h2>
          <div className="mt-2 divide-y divide-slate-200 dark:divide-slate-800">
            <ToggleRow
              label={t.settings.toggleOT(draft.workEnd)}
              checked={draft.enableOT}
              onChange={(val) => update('enableOT', val)}
            />
            <ToggleRow
              label={t.settings.toggleHoliday}
              checked={draft.enableHoliday}
              onChange={(val) => update('enableHoliday', val)}
            />
            <ToggleRow
              label={t.settings.toggleExtraKm}
              checked={draft.enableExtraKm}
              onChange={(val) => update('enableExtraKm', val)}
            />
          </div>

          <h2 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
            {t.settings.exportToggles}
          </h2>
          <div className="mt-2 divide-y divide-slate-200 dark:divide-slate-800">
            <ToggleRow
              label={t.settings.showOTInPNG}
              checked={draft.showOTInPNG}
              onChange={(val) => update('showOTInPNG', val)}
            />
            <ToggleRow
              label={t.settings.showPriceInPNG}
              checked={draft.showPriceInPNG}
              onChange={(val) => update('showPriceInPNG', val)}
            />
            <ToggleRow
              label={t.settings.showSignaturesInPNG}
              checked={draft.showSignaturesInPNG}
              onChange={(val) => update('showSignaturesInPNG', val)}
            />
            <ToggleRow
              label={t.settings.showPriceInPDF}
              checked={draft.showPriceInPDF}
              onChange={(val) => update('showPriceInPDF', val)}
            />
          </div>
        </section>

        {/* Rates & Limits */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.ratesLimits}
          </h2>
          <div className="mt-3.5 grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.workStart}
              </label>
              <input
                type="time"
                value={draft.workStart}
                onChange={(e) => update('workStart', e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.workEnd}
              </label>
              <input
                type="time"
                value={draft.workEnd}
                onChange={(e) => update('workEnd', e.target.value)}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.otRate}
              </label>
              <input
                type="number"
                inputMode="numeric"
                value={draft.otRate}
                onChange={(e) => update('otRate', Number(e.target.value))}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.holidayRate}
              </label>
              <input
                type="number"
                inputMode="numeric"
                value={draft.holidayRate}
                onChange={(e) => update('holidayRate', Number(e.target.value))}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.monthlyLimit}
              </label>
              <input
                type="number"
                inputMode="numeric"
                value={draft.monthlyLimit}
                onChange={(e) => update('monthlyLimit', Number(e.target.value))}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.settings.extraKmRate}
              </label>
              <input
                type="number"
                inputMode="numeric"
                value={draft.extraKmRate}
                onChange={(e) => update('extraKmRate', Number(e.target.value))}
                className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 min-h-[48px] w-full rounded-xl bg-indigo-600 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
          >
            {t.settings.saveBtn}
          </button>
        </section>
      </form>

      {/* Side Column: Language, Install App, Appearance & Offline Backup */}
      <div className="space-y-4 lg:col-span-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.languageSection}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.settings.languageDesc}
          </p>
          <div className="mt-3">
            <LanguageSwitcher language={language} onChange={onChangeLanguage} variant="panel" />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.installSection}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.settings.installDesc}
          </p>
          <div className="mt-3.5">
            <PWAInstallButton language={language} />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.appearanceSection}
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {t.settings.appearanceDesc}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${
                theme === 'light'
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Sun className="h-4 w-4" />
              <span>{t.settings.light}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${
                theme === 'dark'
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Moon className="h-4 w-4" />
              <span>{t.settings.dark}</span>
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.backupSection}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.settings.backupDesc(tripCount)}
          </p>
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>{t.settings.backupBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Upload className="h-4 w-4 shrink-0" />
              <span>{t.settings.restoreBtn}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <button
            type="button"
            onClick={onRequestClearData}
            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
          >
            <Trash2 className="h-4 w-4 shrink-0" />
            <span>{t.settings.clearTripsBtn}</span>
          </button>
        </section>
      </div>
    </div>
  );
};

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ label, checked, onChange }) => (
  <label className="flex min-h-[48px] cursor-pointer items-center justify-between gap-4 py-2.5">
    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</span>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-5 w-5 shrink-0 rounded accent-indigo-600"
    />
  </label>
);
