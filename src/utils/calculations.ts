import type {
  DateStatus,
  DayFlagsMap,
  MileageSettings,
  MonthlySummary,
  OTCalcResult,
  TripRecord,
} from '../types/mileage';

export const DAY_NAMES_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const DAY_NAMES_MY = [
  'တနင်္ဂနွေနေ့',
  'တနင်္လာနေ့',
  'အင်္ဂါနေ့',
  'ဗုဒ္ဓဟူးနေ့',
  'ကြာသပတေးနေ့',
  'သောကြာနေ့',
  'စနေနေ့',
];

export function getTodayDateStr(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().split('T')[0];
}

export function getCurrentTime24(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function shiftDateStr(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

export function shiftMonthStr(monthStr: string, delta: number): string {
  const [y, m] = monthStr.split('-').map(Number);
  const dt = new Date(y, m - 1 + delta, 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
}

export function formatMonthLabel(monthStr: string): string {
  const [y, m] = monthStr.split('-').map(Number);
  const dt = new Date(y, m - 1, 1);
  return dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function formatAMPM(time24: string): string {
  if (!time24) return '';
  const parts = time24.split(':');
  if (parts.length < 2) return time24;
  let h = parseInt(parts[0], 10);
  const mStr = parts[1];
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${ampm}`;
}

export function timeToMinutes(time24: string): number {
  const [h, m] = (time24 || '00:00').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function getDayIndex(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function getDateStatus(dateStr: string, dayFlags: DayFlagsMap): DateStatus {
  const dayIdx = getDayIndex(dateStr);
  const flags = dayFlags[dateStr] || {};
  return {
    dayIdx,
    dayNameEn: DAY_NAMES_EN[dayIdx] || '',
    dayNameMy: DAY_NAMES_MY[dayIdx] || '',
    isSunday: dayIdx === 0,
    isHoliday: !!flags.holiday,
    isDayOff: !!flags.dayoff,
    holidayNote: flags.holidayNote || '',
    dayoffNote: flags.dayoffNote || '',
  };
}

export function formatExactDuration(hours: number): string {
  const totalMinutes = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

export function getUsageLabel(settings: MileageSettings): string {
  const lbl = (settings?.usageLabel ? String(settings.usageLabel) : '').trim();
  return lbl || 'Office Use';
}

export function fmtMMK(num: number): string {
  return `${Math.round(num).toLocaleString('en-US')} MMK`;
}

export function fmtKm(num: number): string {
  return `${+num.toFixed(1)} KM`;
}

export function calcTripOT(
  trip: TripRecord,
  settings: MileageSettings,
  dayFlags: DayFlagsMap
): OTCalcResult {
  if (!trip.isOfficeUse) {
    return { otHours: 0, otMinutes: 0, otPay: 0, rate: 0, type: 'Excluded' };
  }

  const status = getDateStatus(trip.date, dayFlags);
  const startM = timeToMinutes(trip.startTime);
  let endM = timeToMinutes(trip.endTime);
  if (endM < startM) endM += 24 * 60;

  const durationMinutes = Math.max(0, endM - startM);

  if (status.isSunday || status.isHoliday) {
    if (!settings.enableHoliday) {
      return { otHours: 0, otMinutes: 0, otPay: 0, rate: 0, type: 'Holiday(Off)' };
    }
    const rate = settings.holidayRate || 0;
    const exactHours = durationMinutes / 60;
    return {
      otHours: exactHours,
      otMinutes: durationMinutes,
      otPay: Math.round(exactHours * rate),
      rate,
      type: status.isHoliday ? 'Holiday' : 'Sunday',
    };
  }

  if (!settings.enableOT) {
    return { otHours: 0, otMinutes: 0, otPay: 0, rate: 0, type: 'Normal' };
  }

  const workEndM = timeToMinutes(settings.workEnd);
  if (endM <= workEndM) {
    return { otHours: 0, otMinutes: 0, otPay: 0, rate: 0, type: 'Normal' };
  }

  const otStartM = Math.max(startM, workEndM);
  const otMinutes = Math.max(0, endM - otStartM);
  const exactHours = otMinutes / 60;
  const rate = settings.otRate || 0;
  return {
    otHours: exactHours,
    otMinutes,
    otPay: Math.round(exactHours * rate),
    rate,
    type: 'OT',
  };
}

export function getBroughtForwardOfficeKm(allTrips: TripRecord[], selectedDate: string): number {
  const monthPrefix = selectedDate.slice(0, 7);
  return allTrips
    .filter((t) => t.date.startsWith(monthPrefix) && t.date < selectedDate && t.isOfficeUse)
    .reduce((sum, t) => sum + t.distance, 0);
}

export function sortTripsChronologically(trips: TripRecord[]): TripRecord[] {
  return [...trips].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      (a.startTime || '').localeCompare(b.startTime || '') ||
      (a.endTime || '').localeCompare(b.endTime || '') ||
      (a.id || 0) - (b.id || 0)
  );
}

export function getMonthlySummary(
  allTrips: TripRecord[],
  monthPrefix: string,
  settings: MileageSettings,
  dayFlags: DayFlagsMap
): MonthlySummary {
  const monthTrips = allTrips.filter((t) => t.date.startsWith(monthPrefix));
  let officeKm = 0;
  let allKm = 0;
  let otMinutes = 0;
  let otPay = 0;
  let holMinutes = 0;
  let holPay = 0;
  const activeDaySet = new Set<string>();

  monthTrips.forEach((t) => {
    allKm += t.distance;
    activeDaySet.add(t.date);
    if (t.isOfficeUse) officeKm += t.distance;
    const ot = calcTripOT(t, settings, dayFlags);
    if (ot.type === 'Sunday' || ot.type === 'Holiday') {
      holMinutes += ot.otMinutes;
      holPay += ot.otPay;
    } else if (ot.type === 'OT') {
      otMinutes += ot.otMinutes;
      otPay += ot.otPay;
    }
  });

  const extraKm =
    settings.enableExtraKm && officeKm > settings.monthlyLimit
      ? +(officeKm - settings.monthlyLimit).toFixed(1)
      : 0;
  const extraKmPay = Math.round(extraKm * (settings.extraKmRate || 0));

  const holidayDates = Object.keys(dayFlags)
    .filter((d) => d.startsWith(monthPrefix) && dayFlags[d]?.holiday)
    .sort();
  const dayoffDates = Object.keys(dayFlags)
    .filter((d) => d.startsWith(monthPrefix) && dayFlags[d]?.dayoff)
    .sort();

  return {
    monthPrefix,
    officeKm: +officeKm.toFixed(1),
    allKm: +allKm.toFixed(1),
    extraKm,
    extraKmPay,
    otMinutes,
    otHours: +(otMinutes / 60).toFixed(2),
    otPay,
    holMinutes,
    holHours: +(holMinutes / 60).toFixed(2),
    holPay,
    grandTotalPay: otPay + holPay + extraKmPay,
    tripCount: monthTrips.length,
    activeDays: activeDaySet.size,
    holidayDates,
    dayoffDates,
  };
}

export function getLatestEndKm(allTrips: TripRecord[]): string {
  if (allTrips.length === 0) return '';
  const last = allTrips[allTrips.length - 1];
  return Number.isFinite(last?.endKm) ? String(last.endKm) : '';
}

export function getElapsedSinceTime24(startTime: string, startDate: string): string {
  const now = new Date();
  const [y, m, d] = startDate.split('-').map(Number);
  const [hh, mm] = (startTime || '00:00').split(':').map(Number);
  const start = new Date(y, m - 1, d, hh || 0, mm || 0, 0);
  const diffMin = Math.max(0, Math.floor((now.getTime() - start.getTime()) / 60000));
  const h = Math.floor(diffMin / 60);
  const rem = diffMin % 60;
  if (h > 0) return `${h}h ${rem}m`;
  return `${rem}m`;
}
