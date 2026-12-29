import React from 'react';
import {
  formatCurrency,
  formatExactDurationLocalized,
  formatOTType,
  formatWeekday,
  TRANSLATIONS,
} from '../i18n/translations';
import type {
  AppLanguage,
  DateStatus,
  DayFlagsMap,
  MileageSettings,
  TripRecord,
} from '../types/mileage';
import { calcTripOT, formatAMPM, getUsageLabel } from '../utils/calculations';

interface DailyPngTemplateProps {
  language: AppLanguage;
  containerRef: React.RefObject<HTMLDivElement | null>;
  dateStr: string;
  status: DateStatus;
  settings: MileageSettings;
  dayTrips: TripRecord[];
  dayFlags: DayFlagsMap;
  prevOfficeKm: number;
  dailyOfficeKm: number;
  cumulativeKm: number;
  dailyOtHours: number;
  dailyOtPay: number;
}

export const DailyPngTemplate: React.FC<DailyPngTemplateProps> = ({
  language,
  containerRef,
  dateStr,
  status,
  settings: s,
  dayTrips,
  dayFlags,
  prevOfficeKm,
  dailyOfficeKm,
  cumulativeKm,
  dailyOtHours,
  dailyOtPay,
}) => {
  const t = TRANSLATIONS[language];
  const usageLabel = getUsageLabel(s);
  const showOT = s.showOTInPNG;
  const showPricePNG = !!s.showPriceInPNG;

  let badgeLabel = t.png.statusNormal;
  if (status.isDayOff) badgeLabel = t.png.statusDayOff;
  else if (status.isHoliday) badgeLabel = t.png.statusHoliday;
  else if (status.isSunday) badgeLabel = t.png.statusSunday;

  const sortedTrips = [...dayTrips]
    .filter((tr) => tr.date === dateStr)
    .sort(
      (a, b) =>
        (a.startTime || '').localeCompare(b.startTime || '') ||
        (a.endTime || '').localeCompare(b.endTime || '') ||
        (a.id || 0) - (b.id || 0)
    );

  return (
    <div id="pngExportContainer" ref={containerRef} aria-hidden="true">
      <div className="a4-sheet">
        <div className="a4-top">
          <div>
            <h2>{t.png.reportTitle}</h2>
            <p>{s.companyName}</p>
          </div>
          <div className="a4-date">
            <div>
              <strong>{t.png.dateLabel}</strong> {dateStr} ({formatWeekday(status, language)})
            </div>
            <div>
              <strong>{t.png.statusLabel}</strong> {badgeLabel}
            </div>
          </div>
        </div>

        <table className="a4-info-table">
          <tbody>
            <tr>
              <th>{t.png.carNo}</th>
              <td>{s.carNo}</td>
              <th>{t.png.carType}</th>
              <td>{s.carType}</td>
              <th>{t.png.fuel}</th>
              <td>{s.fuelType}</td>
              <th>{t.png.driver}</th>
              <td>{s.driver}</td>
            </tr>
          </tbody>
        </table>

        <table className="a4-info-table">
          <tbody>
            <tr>
              <th>{t.png.prevKm}</th>
              <td>{+prevOfficeKm.toFixed(1)} KM</td>
              <th>{t.png.todayUsage(usageLabel)}</th>
              <td>{+dailyOfficeKm.toFixed(1)} KM</td>
              <th>{t.png.cumulativeKm}</th>
              <td>{+cumulativeKm.toFixed(1)} KM</td>
              {showOT &&
                (showPricePNG ? (
                  <>
                    <th>
                      {t.png.otHolidayWithRate(
                        s.otRate.toLocaleString(),
                        s.holidayRate.toLocaleString()
                      )}
                    </th>
                    <td>
                      {formatExactDurationLocalized(dailyOtHours, language)} (
                      {formatCurrency(dailyOtPay, language)})
                    </td>
                  </>
                ) : (
                  <>
                    <th>{t.png.otHolidayTime}</th>
                    <td>{formatExactDurationLocalized(dailyOtHours, language)}</td>
                  </>
                ))}
            </tr>
          </tbody>
        </table>

        <table className="a4-grid-table">
          <thead>
            <tr>
              <th style={{ width: '34px' }}>#</th>
              <th>{t.png.colTime}</th>
              <th>{t.png.colRoute}</th>
              <th>{t.png.colOdometer}</th>
              <th>{t.png.colDistance}</th>
              <th>{t.png.colType}</th>
              {showOT && <th>{t.png.colOtHoliday}</th>}
            </tr>
          </thead>
          <tbody>
            {sortedTrips.length === 0 ? (
              <tr>
                <td colSpan={showOT ? 7 : 6} style={{ textAlign: 'center', padding: '14px' }}>
                  {status.isDayOff ? t.png.emptyDayOff : t.png.emptyNoTrips}
                </td>
              </tr>
            ) : (
              sortedTrips.map((tr, idx) => {
                const ot = calcTripOT(tr, s, dayFlags);
                return (
                  <tr key={tr.id}>
                    <td>{idx + 1}</td>
                    <td>
                      {formatAMPM(tr.startTime)} - {formatAMPM(tr.endTime)}
                    </td>
                    <td>
                      {tr.departure} → {tr.arrival}
                    </td>
                    <td>
                      {tr.startKm} - {tr.endKm}
                    </td>
                    <td>{tr.distance} KM</td>
                    <td>{tr.isOfficeUse ? usageLabel : t.png.excluded}</td>
                    {showOT && (
                      <td>
                        {ot.otHours > 0 ? (
                          showPricePNG ? (
                            <>
                              {formatOTType(ot.type, language)}{' '}
                              {formatExactDurationLocalized(ot.otHours, language)} @{' '}
                              {ot.rate.toLocaleString()}/h
                              <br />
                              {formatCurrency(ot.otPay, language)}
                            </>
                          ) : (
                            `${formatOTType(ot.type, language)}: ${formatExactDurationLocalized(
                              ot.otHours,
                              language
                            )}`
                          )
                        ) : (
                          '-'
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {s.showSignaturesInPNG !== false && (
          <div className="a4-signs">
            <div className="a4-sign-line">{t.png.driverSign(s.driver)}</div>
            <div className="a4-sign-line">{t.png.checkedBy}</div>
          </div>
        )}

        <div className="a4-foot">
          <span>{t.png.monthlyLimit(s.monthlyLimit.toLocaleString())}</span>
          <span>{new Date().toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
