import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, CalendarDays, ListChecks, Settings } from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { DailyPngTemplate } from './components/DailyPngTemplate';
import { DayFlagModal } from './components/DayFlagModal';
import { EditTripModal } from './components/EditTripModal';
import { PWAInstallButton } from './components/InstallSheet';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { MonthlyView } from './components/MonthlyView';
import { OfflineBanner } from './components/OfflineBanner';
import { SettingsView } from './components/SettingsView';
import { Toast, type ToastMessage } from './components/Toast';
import { TodayView } from './components/TodayView';
import { TripsView } from './components/TripsView';
import { formatWeekday, TRANSLATIONS } from './i18n/translations';
import type {
  ActiveTrip,
  AppLanguage,
  AppTab,
  DayFlagsMap,
  MileageSettings,
  ThemeMode,
  TripRecord,
} from './types/mileage';
import {
  calcTripOT,
  getBroughtForwardOfficeKm,
  getCurrentTime24,
  getDateStatus,
  getMonthlySummary,
  getTodayDateStr,
  shiftDateStr,
  shiftMonthStr,
} from './utils/calculations';
import {
  downloadJsonBackup,
  exportDailyPngFromElement,
  exportMonthlyPdf,
} from './utils/exports';
import {
  createBackupPayload,
  loadActiveTrip,
  loadDayFlags,
  loadLanguage,
  loadLocations,
  loadSettings,
  loadTheme,
  loadTrips,
  parseBackupPayload,
  requestPersistentStorage,
  saveActiveTrip,
  saveDayFlags,
  saveLanguage,
  saveLocations,
  saveSettings,
  saveTheme,
  saveTrips,
} from './utils/storage';

interface PendingConfirm {
  title: string;
  message: string;
  confirmLabel: string;
  destructive: boolean;
  onConfirm: () => void;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [selectedDate, setSelectedDate] = useState<string>(() => getTodayDateStr());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [language, setLanguage] = useState<AppLanguage>(() => loadLanguage());

  const [settings, setSettings] = useState<MileageSettings>(() => loadSettings());
  const [trips, setTrips] = useState<TripRecord[]>(() => loadTrips());
  const [activeTrip, setActiveTrip] = useState<ActiveTrip | null>(() => loadActiveTrip());
  const [locations, setLocations] = useState<string[]>(() => loadLocations());
  const [dayFlags, setDayFlags] = useState<DayFlagsMap>(() => loadDayFlags());

  const [flagModalType, setFlagModalType] = useState<'holiday' | 'dayoff' | null>(null);
  const [editingTrip, setEditingTrip] = useState<TripRecord | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [exportingPng, setExportingPng] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);

  const pngContainerRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[language];

  const navItems: Array<{ id: AppTab; label: string; Icon: React.FC<{ className?: string }> }> = [
    { id: 'today', label: t.nav.today, Icon: CalendarDays },
    { id: 'trips', label: t.nav.trips, Icon: ListChecks },
    { id: 'monthly', label: t.nav.monthly, Icon: BarChart3 },
    { id: 'settings', label: t.nav.settings, Icon: Settings },
  ];

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  // Sync light/dark theme class and browser theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0f172a' : '#f8fafc');
    }
    saveTheme(theme);
  }, [theme]);

  // Sync html lang attribute and persist selected language
  useEffect(() => {
    document.documentElement.lang = language === 'my' ? 'my' : 'en';
    saveLanguage(language);
  }, [language]);

  // Ask browser to keep offline local storage persistent
  useEffect(() => {
    void requestPersistentStorage();
  }, []);

  const addLocations = useCallback((items: string[]) => {
    setLocations((prev) => {
      const next = [...prev];
      let changed = false;
      items.forEach((raw) => {
        const clean = raw.trim();
        if (clean && !next.includes(clean)) {
          next.push(clean);
          changed = true;
        }
      });
      if (changed) {
        saveLocations(next);
        return next;
      }
      return prev;
    });
  }, []);

  const dateStatus = useMemo(
    () => getDateStatus(selectedDate, dayFlags),
    [selectedDate, dayFlags]
  );

  const dayTrips = useMemo(
    () =>
      trips
        .filter((tr) => tr.date === selectedDate)
        .sort(
          (a, b) =>
            (a.startTime || '').localeCompare(b.startTime || '') ||
            (a.endTime || '').localeCompare(b.endTime || '') ||
            (a.id || 0) - (b.id || 0)
        ),
    [trips, selectedDate]
  );

  const prevOfficeKm = useMemo(
    () => getBroughtForwardOfficeKm(trips, selectedDate),
    [trips, selectedDate]
  );

  const dailyTotals = useMemo(() => {
    let officeKm = 0;
    let otHours = 0;
    let otPay = 0;
    dayTrips.forEach((tr) => {
      if (tr.isOfficeUse) officeKm += tr.distance;
      const ot = calcTripOT(tr, settings, dayFlags);
      otHours += ot.otHours;
      otPay += ot.otPay;
    });
    return {
      officeKm: +officeKm.toFixed(1),
      cumulativeKm: +(prevOfficeKm + officeKm).toFixed(1),
      otHours,
      otPay,
    };
  }, [dayTrips, settings, dayFlags, prevOfficeKm]);

  const monthPrefix = selectedDate.slice(0, 7);
  const monthlySummary = useMemo(
    () => getMonthlySummary(trips, monthPrefix, settings, dayFlags),
    [trips, monthPrefix, settings, dayFlags]
  );

  const handleSaveSettings = (next: MileageSettings) => {
    setSettings(next);
    saveSettings(next);
    showToast(t.toasts.settingsSaved, 'success');
  };

  const handleConfirmDayFlag = (yes: boolean, note: string) => {
    if (!flagModalType) return;
    const current = { ...(dayFlags[selectedDate] || {}) };
    if (yes) {
      current[flagModalType] = true;
      current[`${flagModalType}Note`] =
        note || (flagModalType === 'holiday' ? 'Public Holiday' : 'Day Off');
    } else {
      current[flagModalType] = false;
      delete current[`${flagModalType}Note`];
    }
    const nextFlags: DayFlagsMap = { ...dayFlags, [selectedDate]: current };
    setDayFlags(nextFlags);
    saveDayFlags(nextFlags);
    setFlagModalType(null);
    const label = flagModalType === 'holiday' ? t.monthly.publicHoliday : t.monthly.dayOff;
    showToast(
      yes ? t.toasts.flagSet(selectedDate, label) : t.toasts.flagRemoved(selectedDate),
      'info'
    );
  };

  const handleStartTrip = (payload: {
    startKm: number;
    departure: string;
    arrival: string;
    isOfficeUse: boolean;
  }) => {
    addLocations([payload.departure, payload.arrival]);
    const active: ActiveTrip = {
      date: selectedDate,
      startKm: payload.startKm,
      departure: payload.departure,
      arrival: payload.arrival,
      isOfficeUse: payload.isOfficeUse,
      startTime: getCurrentTime24(),
    };
    setActiveTrip(active);
    saveActiveTrip(active);
    showToast(t.toasts.tripStarted, 'success');
  };

  const handleEndTrip = (endKm: number) => {
    if (!activeTrip) return;
    const newTrip: TripRecord = {
      id: Date.now(),
      date: activeTrip.date,
      startTime: activeTrip.startTime,
      endTime: getCurrentTime24(),
      departure: activeTrip.departure,
      arrival: activeTrip.arrival,
      startKm: activeTrip.startKm,
      endKm,
      distance: +(endKm - activeTrip.startKm).toFixed(1),
      isOfficeUse: activeTrip.isOfficeUse,
    };
    const nextTrips = [...trips, newTrip];
    setTrips(nextTrips);
    saveTrips(nextTrips);
    setActiveTrip(null);
    saveActiveTrip(null);
    showToast(t.toasts.tripSaved(newTrip.distance), 'success');
  };

  const handleCancelActiveTrip = () => {
    setPendingConfirm({
      title: t.modals.cancelTripTitle,
      message: t.modals.cancelTripMsg,
      confirmLabel: t.modals.cancelTripBtn,
      destructive: true,
      onConfirm: () => {
        setActiveTrip(null);
        saveActiveTrip(null);
        setPendingConfirm(null);
        showToast(t.toasts.tripCanceled, 'info');
      },
    });
  };

  const handleSaveEditedTrip = (updated: TripRecord) => {
    addLocations([updated.departure, updated.arrival]);
    const nextTrips = trips.map((tr) => (tr.id === updated.id ? updated : tr));
    setTrips(nextTrips);
    saveTrips(nextTrips);
    setEditingTrip(null);
    showToast(t.toasts.tripUpdated, 'success');
  };

  const handleDeleteTrip = (trip: TripRecord) => {
    setPendingConfirm({
      title: t.modals.deleteTripTitle,
      message: t.modals.deleteTripMsg(`${trip.departure} → ${trip.arrival}`, trip.distance),
      confirmLabel: t.modals.deleteTripBtn,
      destructive: true,
      onConfirm: () => {
        const nextTrips = trips.filter((tr) => tr.id !== trip.id);
        setTrips(nextTrips);
        saveTrips(nextTrips);
        setPendingConfirm(null);
        showToast(t.toasts.tripDeleted, 'info');
      },
    });
  };

  const handleExportPng = async () => {
    if (!pngContainerRef.current || exportingPng) return;
    setExportingPng(true);
    try {
      const mode = await exportDailyPngFromElement(
        pngContainerRef.current,
        selectedDate,
        dateStatus.dayNameEn
      );
      showToast(mode === 'shared' ? t.toasts.pngReady : t.toasts.pngDownloaded, 'success');
    } catch {
      showToast(t.toasts.pngError, 'error');
    } finally {
      setExportingPng(false);
    }
  };

  const handleExportPdf = async () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    try {
      const mode = await exportMonthlyPdf({
        monthPrefix,
        settings,
        trips,
        dayFlags,
      });
      showToast(mode === 'shared' ? t.toasts.pdfReady : t.toasts.pdfDownloaded, 'success');
    } catch {
      showToast(t.toasts.pdfError, 'error');
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportBackup = () => {
    const payload = createBackupPayload({
      settings,
      trips,
      activeTrip,
      locations,
      dayFlags,
    });
    const stamp = getTodayDateStr();
    downloadJsonBackup(JSON.stringify(payload, null, 2), `MileageLog_Backup_${stamp}.json`);
    showToast(t.toasts.backupDownloaded, 'success');
  };

  const handleImportBackup = (rawJson: string) => {
    try {
      const payload = parseBackupPayload(rawJson);
      setSettings(payload.settings);
      saveSettings(payload.settings);
      setTrips(payload.trips);
      saveTrips(payload.trips);
      setActiveTrip(payload.activeTrip);
      saveActiveTrip(payload.activeTrip);
      setLocations(payload.locations);
      saveLocations(payload.locations);
      setDayFlags(payload.dayFlags);
      saveDayFlags(payload.dayFlags);
      showToast(t.toasts.backupRestored(payload.trips.length), 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.toasts.backupError, 'error');
    }
  };

  const handleRequestClearData = () => {
    setPendingConfirm({
      title: t.modals.clearTripsTitle,
      message: t.modals.clearTripsMsg,
      confirmLabel: t.modals.clearTripsBtn,
      destructive: true,
      onConfirm: () => {
        setTrips([]);
        saveTrips([]);
        setActiveTrip(null);
        saveActiveTrip(null);
        setPendingConfirm(null);
        showToast(t.toasts.tripsCleared, 'info');
      },
    });
  };

  const handleShiftMonth = (delta: number) => {
    const nextMonth = shiftMonthStr(monthPrefix, delta);
    setSelectedDate(`${nextMonth}-01`);
  };

  const flagInitialNote =
    flagModalType === 'holiday'
      ? dayFlags[selectedDate]?.holidayNote || ''
      : dayFlags[selectedDate]?.dayoffNote || '';

  const flagIsCurrentlySet =
    flagModalType === 'holiday'
      ? !!dayFlags[selectedDate]?.holiday
      : !!dayFlags[selectedDate]?.dayoff;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Shared datalist for route autocomplete */}
      <datalist id="shared-location-list">
        {locations.map((loc) => (
          <option key={loc} value={loc} />
        ))}
      </datalist>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 pt-safe backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            {t.appTitle}
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === id
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {label}
                {activeTab === id && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-indigo-600 dark:bg-indigo-400" />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher language={language} onChange={setLanguage} variant="header" />
            <PWAInstallButton language={language} compact />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pb-safe-nav pt-4 sm:px-6 lg:pb-10 lg:pt-6">
        <OfflineBanner language={language} />

        {activeTab === 'today' && (
          <TodayView
            language={language}
            selectedDate={selectedDate}
            onChangeDate={setSelectedDate}
            onShiftDate={(delta) => setSelectedDate((d) => shiftDateStr(d, delta))}
            dateStatus={dateStatus}
            settings={settings}
            allTrips={trips}
            dayTrips={dayTrips}
            dayFlags={dayFlags}
            monthlySummary={monthlySummary}
            activeTrip={activeTrip}
            locations={locations}
            prevOfficeKm={prevOfficeKm}
            dailyOfficeKm={dailyTotals.officeKm}
            cumulativeKm={dailyTotals.cumulativeKm}
            dailyOtHours={dailyTotals.otHours}
            dailyOtPay={dailyTotals.otPay}
            exportingPng={exportingPng}
            exportingPdf={exportingPdf}
            onOpenFlagModal={(type) => setFlagModalType(type)}
            onStartTrip={handleStartTrip}
            onEndTrip={handleEndTrip}
            onCancelActiveTrip={handleCancelActiveTrip}
            onEditTrip={setEditingTrip}
            onDeleteTrip={handleDeleteTrip}
            onExportPng={handleExportPng}
            onExportPdf={handleExportPdf}
            onValidationError={(msg) => showToast(msg, 'error')}
          />
        )}

        {activeTab === 'trips' && (
          <TripsView
            language={language}
            trips={trips}
            settings={settings}
            dayFlags={dayFlags}
            selectedMonth={monthPrefix}
            onSelectDateAndOpenToday={(date) => {
              setSelectedDate(date);
              setActiveTab('today');
            }}
            onEditTrip={setEditingTrip}
            onDeleteTrip={handleDeleteTrip}
          />
        )}

        {activeTab === 'monthly' && (
          <MonthlyView
            language={language}
            monthPrefix={monthPrefix}
            onShiftMonth={handleShiftMonth}
            summary={monthlySummary}
            settings={settings}
            dayFlags={dayFlags}
            exportingPng={exportingPng}
            exportingPdf={exportingPdf}
            onExportPdf={handleExportPdf}
            onExportPng={handleExportPng}
            onOpenDate={(date) => {
              setSelectedDate(date);
              setActiveTab('today');
            }}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            language={language}
            onChangeLanguage={setLanguage}
            settings={settings}
            theme={theme}
            tripCount={trips.length}
            onToggleTheme={setTheme}
            onSave={handleSaveSettings}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onRequestClearData={handleRequestClearData}
          />
        )}
      </main>

      {/* Fixed Mobile Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 pb-safe backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 lg:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          {navItems.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                  active
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate max-w-[82px] text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Hidden A4 Template for Daily PNG Export */}
      <DailyPngTemplate
        language={language}
        containerRef={pngContainerRef}
        dateStr={selectedDate}
        status={dateStatus}
        settings={settings}
        dayTrips={dayTrips}
        dayFlags={dayFlags}
        prevOfficeKm={prevOfficeKm}
        dailyOfficeKm={dailyTotals.officeKm}
        cumulativeKm={dailyTotals.cumulativeKm}
        dailyOtHours={dailyTotals.otHours}
        dailyOtPay={dailyTotals.otPay}
      />

      {/* Modals & Feedback */}
      <DayFlagModal
        language={language}
        open={flagModalType !== null}
        flagType={flagModalType}
        dateStr={selectedDate}
        dayName={formatWeekday(dateStatus, language)}
        isCurrentlySet={flagIsCurrentlySet}
        initialNote={flagInitialNote}
        onConfirm={handleConfirmDayFlag}
        onClose={() => setFlagModalType(null)}
      />

      <EditTripModal
        language={language}
        trip={editingTrip}
        usageLabel={settings.usageLabel || 'Office Use'}
        locations={locations}
        onSave={handleSaveEditedTrip}
        onError={(msg) => showToast(msg, 'error')}
        onClose={() => setEditingTrip(null)}
      />

      <ConfirmDialog
        language={language}
        open={pendingConfirm !== null}
        title={pendingConfirm?.title || ''}
        message={pendingConfirm?.message || ''}
        confirmLabel={pendingConfirm?.confirmLabel}
        destructive={pendingConfirm?.destructive}
        onConfirm={() => pendingConfirm?.onConfirm()}
        onCancel={() => setPendingConfirm(null)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
