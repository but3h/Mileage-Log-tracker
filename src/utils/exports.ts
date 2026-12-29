import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { DayFlagsMap, MileageSettings, TripRecord } from '../types/mileage';
import {
  calcTripOT,
  formatAMPM,
  formatExactDuration,
  getDateStatus,
  getUsageLabel,
  sortTripsChronologically,
} from './calculations';

async function deliverBlob(blob: Blob, filename: string, mimeType: string): Promise<'shared' | 'downloaded'> {
  // Prefer native Share sheet on Android / iOS installed PWAs when file sharing is supported
  try {
    const file = new File([blob], filename, { type: mimeType });
    const nav = navigator as Navigator & {
      canShare?: (data: { files?: File[] }) => boolean;
    };
    const isTouchMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isTouchMobile && typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
      await nav.share({
        files: [file],
        title: filename,
      });
      return 'shared';
    }
  } catch (err) {
    // User canceled share sheet or share unsupported — fall through only if not AbortError
    if (err instanceof Error && err.name === 'AbortError') {
      return 'shared';
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'downloaded';
}

export async function exportDailyPngFromElement(
  element: HTMLElement,
  dateStr: string,
  dayNameEn: string
): Promise<'shared' | 'downloaded'> {
  const canvas = await html2canvas(element, {
    scale: 3,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
    width: 794,
  });

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error('Failed to create PNG image.'));
    }, 'image/png');
  });

  const filename = `Mileage_Report_${dateStr}_${dayNameEn}.png`;
  return deliverBlob(blob, filename, 'image/png');
}

export async function exportMonthlyPdf(params: {
  monthPrefix: string;
  settings: MileageSettings;
  trips: TripRecord[];
  dayFlags: DayFlagsMap;
}): Promise<'shared' | 'downloaded'> {
  const { monthPrefix, settings: s, trips, dayFlags } = params;
  const doc = new jsPDF({ orientation: 'landscape' });

  const monthTrips = sortTripsChronologically(trips.filter((t) => t.date.startsWith(monthPrefix)));

  let mOfficeKm = 0;
  let mOtPay = 0;
  let mHolPay = 0;
  let mOtMinutes = 0;
  let mHolMinutes = 0;

  const rowHighlights: Array<'holiday' | 'dayoff' | null> = [];
  const rows: string[][] = [];

  const tripDates = new Set(monthTrips.map((t) => t.date));
  const flagOnlyDates = Object.keys(dayFlags)
    .filter((d) => d.startsWith(monthPrefix) && !tripDates.has(d))
    .filter((d) => dayFlags[d]?.holiday || dayFlags[d]?.dayoff);

  const combinedDates = Array.from(new Set([...tripDates, ...flagOnlyDates])).sort();
  const usageLabel = getUsageLabel(s);
  const showPricePDF = s.showPriceInPDF !== false;

  combinedDates.forEach((d) => {
    const st = getDateStatus(d, dayFlags);
    const f = dayFlags[d] || {};
    const dayFlagLabels: string[] = [];
    if (f.holiday) dayFlagLabels.push(`Public Holiday${f.holidayNote ? ` (${f.holidayNote})` : ''}`);
    if (f.dayoff) dayFlagLabels.push(`Day Off${f.dayoffNote ? ` (${f.dayoffNote})` : ''}`);
    const dayFlagText = dayFlagLabels.join(' / ');
    const highlightType: 'holiday' | 'dayoff' | null = f.holiday
      ? 'holiday'
      : f.dayoff
        ? 'dayoff'
        : null;

    const dTrips = monthTrips.filter((t) => t.date === d);
    if (dTrips.length === 0) {
      rows.push([
        `${d}\n(${st.dayNameEn.slice(0, 3)})`,
        '-',
        dayFlagText || 'Day Off',
        '-',
        '0 KM',
        f.holiday ? 'Public Holiday' : 'Day Off',
        dayFlagText,
      ]);
      rowHighlights.push(highlightType);
    } else {
      dTrips.forEach((t) => {
        if (t.isOfficeUse) mOfficeKm += t.distance;
        const ot = calcTripOT(t, s, dayFlags);
        if (ot.type === 'Sunday' || ot.type === 'Holiday') {
          mHolPay += ot.otPay;
          mHolMinutes += ot.otMinutes || 0;
        } else if (ot.type === 'OT') {
          mOtPay += ot.otPay;
          mOtMinutes += ot.otMinutes || 0;
        }

        const otCol =
          [
            ot.otHours > 0
              ? showPricePDF
                ? `${ot.type}: ${formatExactDuration(ot.otHours)} @ ${ot.rate.toLocaleString()}/h (${ot.otPay.toLocaleString()} MMK)`
                : `${ot.type}: ${formatExactDuration(ot.otHours)}`
              : '-',
            dayFlagText,
          ]
            .filter((x) => x && x !== '-')
            .join(' | ') || '-';

        rows.push([
          `${t.date}\n(${st.dayNameEn.slice(0, 3)})`,
          `${formatAMPM(t.startTime)} - ${formatAMPM(t.endTime)}`,
          `${t.departure} -> ${t.arrival}`,
          `${t.startKm} - ${t.endKm}`,
          `${t.distance} KM`,
          t.isOfficeUse ? usageLabel : 'Excluded',
          otCol,
        ]);
        rowHighlights.push(highlightType);
      });
    }
  });

  const extraKm =
    s.enableExtraKm && mOfficeKm > s.monthlyLimit ? +(mOfficeKm - s.monthlyLimit).toFixed(1) : 0;
  const extraKmPay = Math.round(extraKm * (s.extraKmRate || 0));
  const grandTotal = mOtPay + mHolPay + extraKmPay;
  const totalOtMinutes = mOtMinutes + mHolMinutes;

  // Dark slate corporate header banner
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(14, 9, 269, 17, 2, 2, 'F');

  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text(`${s.companyName} — Monthly Mileage & OT Report (${monthPrefix})`, 18, 16.5);

  doc.setFontSize(9.2);
  doc.setTextColor(255, 255, 255);
  doc.text(
    `Car: ${s.carNo} (${s.carType})   |   Fuel: ${s.fuelType}   |   Driver: ${s.driver}`,
    18,
    22.8
  );

  doc.setTextColor(15, 23, 42);

  const summaryHead = showPricePDF
    ? [['Summary Item', 'Quantity / Hours', 'Rate', 'Amount (MMK)']]
    : [['Summary Item', 'Quantity / Hours', 'Notes']];

  const summaryBody = showPricePDF
    ? [
        [
          `${usageLabel} KM (Monthly Limit: ${s.monthlyLimit.toLocaleString()} KM)`,
          `${+mOfficeKm.toFixed(1)} KM`,
          '-',
          '-',
        ],
        [
          'Extra KM Over Limit',
          `${extraKm} KM`,
          `${s.extraKmRate.toLocaleString()} MMK / KM`,
          `${extraKmPay.toLocaleString()} MMK`,
        ],
        [
          'Normal OT (After Work Hours)',
          formatExactDuration(mOtMinutes / 60),
          `${s.otRate.toLocaleString()} MMK / hr`,
          `${mOtPay.toLocaleString()} MMK`,
        ],
        [
          'Sunday / Public Holiday OT',
          formatExactDuration(mHolMinutes / 60),
          `${s.holidayRate.toLocaleString()} MMK / hr`,
          `${mHolPay.toLocaleString()} MMK`,
        ],
        [
          'TOTAL PAYABLE (OT + Holiday + Extra KM)',
          formatExactDuration(totalOtMinutes / 60),
          '-',
          `${grandTotal.toLocaleString()} MMK`,
        ],
      ]
    : [
        [`${usageLabel} KM`, `${+mOfficeKm.toFixed(1)} KM`, `Monthly Limit: ${s.monthlyLimit.toLocaleString()} KM`],
        ['Extra KM Over Limit', `${extraKm} KM`, '-'],
        ['Normal OT (After Work Hours)', formatExactDuration(mOtMinutes / 60), '-'],
        ['Sunday / Public Holiday OT', formatExactDuration(mHolMinutes / 60), '-'],
        ['TOTAL OT / HOLIDAY TIME', formatExactDuration(totalOtMinutes / 60), '-'],
      ];

  autoTable(doc, {
    startY: 28,
    head: summaryHead,
    body: summaryBody,
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontSize: 9, cellPadding: 3 },
    styles: { fontSize: 8.8, cellPadding: 3, textColor: [15, 23, 42] },
    didParseCell: (data) => {
      if (data.section === 'body' && data.row.index === summaryBody.length - 1) {
        data.cell.styles.fillColor = [241, 245, 249];
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  const lastY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 76;

  autoTable(doc, {
    startY: lastY + 8,
    head: [['Date (Day)', 'Time (AM/PM)', 'Route', 'Odometer', 'Distance', 'Type', 'OT / Holiday / Day Off']],
    body: rows.length ? rows : [['-', '-', 'No trips recorded', '-', '0 KM', '-', '-']],
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontSize: 8.5, cellPadding: 3 },
    styles: { fontSize: 8.3, cellPadding: 2.8 },
    didParseCell: (data) => {
      if (data.section === 'body') {
        const hl = rowHighlights[data.row.index];
        if (hl === 'holiday') {
          data.cell.styles.fillColor = [254, 226, 226];
          data.cell.styles.textColor = [153, 27, 27];
          if (data.column.index === 6 || data.column.index === 5) {
            data.cell.styles.fontStyle = 'bold';
          }
        } else if (hl === 'dayoff') {
          data.cell.styles.fillColor = [224, 242, 254];
          data.cell.styles.textColor = [7, 89, 133];
          if (data.column.index === 6 || data.column.index === 5) {
            data.cell.styles.fontStyle = 'bold';
          }
        }
      }
    },
  });

  const blob = doc.output('blob');
  return deliverBlob(blob, `Mileage_OT_Report_${monthPrefix}.pdf`, 'application/pdf');
}

export function downloadJsonBackup(jsonText: string, filename: string): void {
  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
