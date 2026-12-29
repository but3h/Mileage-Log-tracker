export interface MileageSettings {
  companyName: string;
  usageLabel: string;
  carNo: string;
  carType: string;
  fuelType: string;
  driver: string;
  enableOT: boolean;
  enableHoliday: boolean;
  enableExtraKm: boolean;
  showOTInPNG: boolean;
  showPriceInPNG: boolean;
  showPriceInPDF: boolean;
  showSignaturesInPNG: boolean;
  workStart: string;
  workEnd: string;
  otRate: number;
  holidayRate: number;
  monthlyLimit: number;
  extraKmRate: number;
}

export interface TripRecord {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  departure: string;
  arrival: string;
  startKm: number;
  endKm: number;
  distance: number;
  isOfficeUse: boolean;
}

export interface ActiveTrip {
  date: string;
  startKm: number;
  departure: string;
  arrival: string;
  isOfficeUse: boolean;
  startTime: string;
}

export interface DayFlagRecord {
  holiday?: boolean;
  dayoff?: boolean;
  holidayNote?: string;
  dayoffNote?: string;
}

export type DayFlagsMap = Record<string, DayFlagRecord>;

export interface DateStatus {
  dayIdx: number;
  dayNameEn: string;
  dayNameMy: string;
  isSunday: boolean;
  isHoliday: boolean;
  isDayOff: boolean;
  holidayNote: string;
  dayoffNote: string;
}

export type OTType = 'Excluded' | 'Holiday(Off)' | 'Holiday' | 'Sunday' | 'Normal' | 'OT';

export interface OTCalcResult {
  otHours: number;
  otMinutes: number;
  otPay: number;
  rate: number;
  type: OTType;
}

export interface MonthlySummary {
  monthPrefix: string;
  officeKm: number;
  allKm: number;
  extraKm: number;
  extraKmPay: number;
  otMinutes: number;
  otHours: number;
  otPay: number;
  holMinutes: number;
  holHours: number;
  holPay: number;
  grandTotalPay: number;
  tripCount: number;
  activeDays: number;
  holidayDates: string[];
  dayoffDates: string[];
}

export type AppTab = 'today' | 'trips' | 'monthly' | 'settings';
export type ThemeMode = 'dark' | 'light';
export type AppLanguage = 'mixed' | 'my' | 'en';

export interface BackupPayload {
  version: number;
  exportedAt: string;
  settings: MileageSettings;
  trips: TripRecord[];
  activeTrip: ActiveTrip | null;
  locations: string[];
  dayFlags: DayFlagsMap;
}
