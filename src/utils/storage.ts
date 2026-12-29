import type {
  ActiveTrip,
  AppLanguage,
  BackupPayload,
  DayFlagsMap,
  MileageSettings,
  ThemeMode,
  TripRecord,
} from '../types/mileage';

export const KEY_SETTINGS = 'ml_settings_v3';
export const KEY_SETTINGS_V2 = 'ml_settings_v2';
export const KEY_TRIPS = 'ml_trips_v2';
export const KEY_ACTIVE = 'ml_active_trip_v2';
export const KEY_LOCATIONS = 'ml_locations_v2';
export const KEY_DAY_FLAGS = 'ml_day_flags_v2';
export const KEY_THEME = 'ml_theme_v1';
export const KEY_LANG = 'ml_lang_v1';

export const USAGE_PRESETS = ['Office Use', 'CEO Use', 'MD Use', 'Client Use'] as const;

export const defaultSettings: MileageSettings = {
  companyName: 'CORPORATE FLEET MANAGEMENT',
  usageLabel: 'Office Use',
  carNo: '7N/9571',
  carType: 'Hyundai H1',
  fuelType: 'Diesel',
  driver: 'ZARNI MAUNG',
  enableOT: true,
  enableHoliday: true,
  enableExtraKm: true,
  showOTInPNG: true,
  showPriceInPNG: false,
  showPriceInPDF: true,
  showSignaturesInPNG: true,
  workStart: '08:00',
  workEnd: '18:00',
  otRate: 8000,
  holidayRate: 15000,
  monthlyLimit: 3000,
  extraKmRate: 1000,
};

function safeReadJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function safeWriteJSON(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadSettings(): MileageSettings {
  const savedV3 = safeReadJSON<Partial<MileageSettings>>(KEY_SETTINGS);
  const savedV2 = safeReadJSON<Partial<MileageSettings>>(KEY_SETTINGS_V2);
  return {
    ...defaultSettings,
    ...(savedV2 || {}),
    ...(savedV3 || {}),
  };
}

export function saveSettings(settings: MileageSettings): boolean {
  return safeWriteJSON(KEY_SETTINGS, settings);
}

export function loadTrips(): TripRecord[] {
  const data = safeReadJSON<TripRecord[]>(KEY_TRIPS);
  return Array.isArray(data) ? data : [];
}

export function saveTrips(trips: TripRecord[]): boolean {
  return safeWriteJSON(KEY_TRIPS, trips);
}

export function loadActiveTrip(): ActiveTrip | null {
  return safeReadJSON<ActiveTrip>(KEY_ACTIVE);
}

export function saveActiveTrip(active: ActiveTrip | null): boolean {
  try {
    if (!active) {
      localStorage.removeItem(KEY_ACTIVE);
      return true;
    }
    return safeWriteJSON(KEY_ACTIVE, active);
  } catch {
    return false;
  }
}

export function loadLocations(): string[] {
  const data = safeReadJSON<string[]>(KEY_LOCATIONS);
  return Array.isArray(data) && data.length > 0 ? data : ['Home', 'Office'];
}

export function saveLocations(locations: string[]): boolean {
  return safeWriteJSON(KEY_LOCATIONS, locations);
}

export function loadDayFlags(): DayFlagsMap {
  const data = safeReadJSON<DayFlagsMap>(KEY_DAY_FLAGS);
  return data && typeof data === 'object' ? data : {};
}

export function saveDayFlags(flags: DayFlagsMap): boolean {
  return safeWriteJSON(KEY_DAY_FLAGS, flags);
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(KEY_THEME);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(KEY_THEME, theme);
  } catch {
    // ignore storage errors
  }
}

export function loadLanguage(): AppLanguage {
  try {
    const saved = localStorage.getItem(KEY_LANG);
    if (saved === 'my' || saved === 'en' || saved === 'mixed') return saved;
    return 'mixed';
  } catch {
    return 'mixed';
  }
}

export function saveLanguage(lang: AppLanguage): void {
  try {
    localStorage.setItem(KEY_LANG, lang);
  } catch {
    // ignore storage errors
  }
}

export function createBackupPayload(data: {
  settings: MileageSettings;
  trips: TripRecord[];
  activeTrip: ActiveTrip | null;
  locations: string[];
  dayFlags: DayFlagsMap;
}): BackupPayload {
  return {
    version: 3,
    exportedAt: new Date().toISOString(),
    ...data,
  };
}

export function parseBackupPayload(raw: string): BackupPayload {
  const parsed = JSON.parse(raw) as Partial<BackupPayload>;
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.trips)) {
    throw new Error('Invalid backup file format. Expected a Mileage & OT Log JSON export.');
  }
  return {
    version: typeof parsed.version === 'number' ? parsed.version : 3,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
    settings: { ...defaultSettings, ...(parsed.settings || {}) },
    trips: parsed.trips,
    activeTrip: parsed.activeTrip || null,
    locations: Array.isArray(parsed.locations) && parsed.locations.length > 0 ? parsed.locations : ['Home', 'Office'],
    dayFlags: parsed.dayFlags && typeof parsed.dayFlags === 'object' ? parsed.dayFlags : {},
  };
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
      const already = await navigator.storage.persisted();
      if (already) return true;
      return await navigator.storage.persist();
    }
  } catch {
    // ignore unsupported browsers
  }
  return false;
}
