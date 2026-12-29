import type { AppLanguage, DateStatus, OTType } from '../types/mileage';

export interface LanguageOption {
  id: AppLanguage;
  shortLabel: string;
  label: string;
  desc: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    id: 'mixed',
    shortLabel: 'MM/EN',
    label: 'Original (MM/EN)',
    desc: 'မူလ မြန်မာ + အင်္ဂလိပ် ရောနှောပုံစံ',
  },
  {
    id: 'my',
    shortLabel: 'မြန်မာ',
    label: 'မြန်မာ',
    desc: 'အက်ပ်တစ်ခုလုံး မြန်မာဘာသာဖြင့်',
  },
  {
    id: 'en',
    shortLabel: 'EN',
    label: 'English',
    desc: 'Full English interface across all screens',
  },
];

export interface TranslationDict {
  appTitle: string;
  nav: {
    today: string;
    trips: string;
    monthly: string;
    settings: string;
    install: string;
    openSettings: string;
    languageLabel: string;
    chooseLanguage: string;
  };
  offlineBanner: string;
  install: {
    buttonPrompt: string;
    buttonIOS: string;
    buttonDefault: string;
    modalTitle: string;
    modalDesc: string;
    iosHeading: string;
    iosStep1Prefix: string;
    iosStep1Mid: string;
    iosStep1Suffix: string;
    iosStep2Prefix: string;
    iosStep2Bold: string;
    iosStep3Prefix: string;
    iosStep3Bold: string;
    iosStep3Suffix: string;
    androidHeading: string;
    androidStep1: string;
    androidStep2Prefix: string;
    androidStep2Or: string;
    gotIt: string;
  };
  dayTypes: {
    normal: string;
    sunday: string;
    holiday: string;
    dayoff: string;
    holidayBtn: string;
    dayoffBtn: string;
    holidayPrefix: string;
    dayoffPrefix: string;
    yes: string;
    no: string;
  };
  vehicle: {
    carNo: string;
    carType: string;
    driver: string;
    fuelType: string;
  };
  today: {
    prevDay: string;
    nextDay: string;
    rangeLabel: (start: string, end: string, usage: string) => string;
    broughtForward: string;
    usageToday: (usage: string) => string;
    cumulative: string;
    sunHolidayHours: string;
    otHoursAfter: (time: string) => string;
    otHolidayPay: string;
    dailyPng: string;
    monthlyPdf: string;
    exporting: string;
    ongoingTrip: string;
    startMeta: string;
    endKmLabel: string;
    endTrip: string;
    cancel: string;
    startNewTrip: string;
    startKmLabel: string;
    departureLabel: string;
    departurePlaceholder: string;
    arrivalLabel: string;
    arrivalPlaceholder: string;
    includeUsage: (usage: string) => string;
    includeUsageHint: string;
    startTripBtn: string;
    tripHistoryToday: string;
    tripCount: (n: number) => string;
    emptyDayOff: string;
    emptyNoTrips: string;
    notCounted: string;
    editAria: string;
    deleteAria: string;
    editBtn: string;
    deleteBtn: string;
  };
  trips: {
    title: string;
    summaryCount: (count: number, km: string) => string;
    searchPlaceholder: string;
    filterAll: string;
    filterExcluded: string;
    allTime: string;
    emptyFiltered: string;
    excluded: string;
    holidayTag: string;
    dayoffTag: string;
  };
  monthly: {
    title: (month: string) => string;
    activeMeta: (month: string, days: number, trips: number) => string;
    prevMonth: string;
    nextMonth: string;
    limitProgress: (usage: string) => string;
    usageKmLimit: (usage: string, limit: string) => string;
    totalOdometerKm: string;
    extraKm: (rateText: string) => string;
    normalOt: (rateText: string) => string;
    sunHoliday: (rateText: string) => string;
    off: string;
    perKm: (rate: string) => string;
    perHr: (rate: string) => string;
    totalAdditionalPay: string;
    exportMonthlyPdf: string;
    exportSelectedDayPng: string;
    generatingPdf: string;
    generatingPng: string;
    holidaysTitle: string;
    holidaysSubtitle: string;
    noFlags: (month: string) => string;
    publicHoliday: string;
    dayOff: string;
    open: string;
    vehicleInfoTitle: string;
    company: string;
    vehicle: string;
    driver: string;
    workHours: string;
  };
  settings: {
    companySection: string;
    companyName: string;
    companyPlaceholder: string;
    usagePreset: string;
    usageCustomOption: string;
    usageCustomLabel: string;
    carNo: string;
    carType: string;
    fuelType: string;
    driverName: string;
    calcToggles: string;
    toggleOT: (workEnd: string) => string;
    toggleHoliday: string;
    toggleExtraKm: string;
    exportToggles: string;
    showOTInPNG: string;
    showPriceInPNG: string;
    showSignaturesInPNG: string;
    showPriceInPDF: string;
    ratesLimits: string;
    workStart: string;
    workEnd: string;
    otRate: string;
    holidayRate: string;
    monthlyLimit: string;
    extraKmRate: string;
    saveBtn: string;
    languageSection: string;
    languageDesc: string;
    installSection: string;
    installDesc: string;
    appearanceSection: string;
    appearanceDesc: string;
    light: string;
    dark: string;
    backupSection: string;
    backupDesc: (count: number) => string;
    backupBtn: string;
    restoreBtn: string;
    clearTripsBtn: string;
  };
  modals: {
    holidayTitle: string;
    dayoffTitle: string;
    flagDesc: (date: string, day: string, label: string, current: string) => string;
    flagNoteLabel: string;
    flagNotePlaceholder: string;
    flagYes: string;
    flagNo: string;
    editTripTitle: string;
    dateLabel: string;
    startTimeLabel: string;
    endTimeLabel: string;
    departureLabel: string;
    arrivalLabel: string;
    startKmLabel: string;
    endKmLabel: string;
    saveChanges: string;
    cancel: string;
    confirmDefault: string;
    cancelTripTitle: string;
    cancelTripMsg: string;
    cancelTripBtn: string;
    deleteTripTitle: string;
    deleteTripMsg: (route: string, km: number) => string;
    deleteTripBtn: string;
    clearTripsTitle: string;
    clearTripsMsg: string;
    clearTripsBtn: string;
  };
  toasts: {
    settingsSaved: string;
    flagSet: (date: string, label: string) => string;
    flagRemoved: (date: string) => string;
    tripStarted: string;
    tripSaved: (km: number) => string;
    tripCanceled: string;
    tripUpdated: string;
    tripDeleted: string;
    pngReady: string;
    pngDownloaded: string;
    pngError: string;
    pdfReady: string;
    pdfDownloaded: string;
    pdfError: string;
    backupDownloaded: string;
    backupRestored: (count: number) => string;
    backupError: string;
    tripsCleared: string;
    validationStart: string;
    validationEnd: (startKm: number) => string;
    validationEdit: string;
  };
  png: {
    reportTitle: string;
    dateLabel: string;
    statusLabel: string;
    statusNormal: string;
    statusSunday: string;
    statusHoliday: string;
    statusDayOff: string;
    carNo: string;
    carType: string;
    fuel: string;
    driver: string;
    prevKm: string;
    todayUsage: (usage: string) => string;
    cumulativeKm: string;
    otHolidayTime: string;
    otHolidayWithRate: (otRate: string, holRate: string) => string;
    colTime: string;
    colRoute: string;
    colOdometer: string;
    colDistance: string;
    colType: string;
    colOtHoliday: string;
    emptyDayOff: string;
    emptyNoTrips: string;
    excluded: string;
    driverSign: (driver: string) => string;
    checkedBy: string;
    monthlyLimit: (limit: string) => string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDict> = {
  mixed: {
    appTitle: 'Mileage & OT Log',
    nav: {
      today: 'Today',
      trips: 'Trips',
      monthly: 'Monthly',
      settings: 'Settings',
      install: 'Install',
      openSettings: 'Open settings',
      languageLabel: 'Language',
      chooseLanguage: 'ဘာသာစကား ရွေးရန် / Language',
    },
    offlineBanner: 'Offline mode — All trips, settings, PNG and PDF exports work on-device.',
    install: {
      buttonPrompt: 'Install App on Device',
      buttonIOS: 'How to Install on iPhone / iPad',
      buttonDefault: 'Install App (Android & iOS)',
      modalTitle: 'Install Mileage & OT Log',
      modalDesc:
        'Add this app to your home screen for full-screen native use and complete offline access without internet.',
      iosHeading: 'iPhone & iPad (Safari)',
      iosStep1Prefix: 'Open this page in Safari and tap the ',
      iosStep1Mid: 'Share',
      iosStep1Suffix: ' button.',
      iosStep2Prefix: 'Scroll down and select ',
      iosStep2Bold: 'Add to Home Screen',
      iosStep3Prefix: 'Tap ',
      iosStep3Bold: 'Add',
      iosStep3Suffix: ' — the app opens full-screen and works offline.',
      androidHeading: 'Android (Chrome / Edge)',
      androidStep1: 'Tap the menu button (⋮) in Chrome top-right corner.',
      androidStep2Prefix: 'Tap ',
      androidStep2Or: ' or ',
      gotIt: 'Got it',
    },
    dayTypes: {
      normal: 'Normal Workday',
      sunday: 'Sunday',
      holiday: 'အစိုးရရုံးပိတ်ရက် (Holiday)',
      dayoff: 'ပိတ်ရက် (Day Off)',
      holidayBtn: 'ရုံးပိတ်ရက်',
      dayoffBtn: 'ပိတ်ရက်',
      holidayPrefix: 'ရုံးပိတ်ရက်',
      dayoffPrefix: 'ပိတ်ရက်',
      yes: 'Yes',
      no: 'No',
    },
    vehicle: {
      carNo: 'Car Number',
      carType: 'Car Type',
      driver: 'Driver Name',
      fuelType: 'Fuel Type',
    },
    today: {
      prevDay: 'Previous day',
      nextDay: 'Next day',
      rangeLabel: (start, end, usage) => `ဒီလအတွင်း (${start} → ${end}) ${usage} KM`,
      broughtForward: 'မနေ့ကအထိ စုစုပေါင်း (Brought Forward)',
      usageToday: (usage) => `${usage} KM (Today)`,
      cumulative: 'Cumulative (မနေ့ + ဒီနေ့)',
      sunHolidayHours: 'Sun/Holiday Hours',
      otHoursAfter: (time) => `OT Hours (After ${time})`,
      otHolidayPay: 'OT / Holiday Pay',
      dailyPng: 'Daily PNG',
      monthlyPdf: 'Monthly PDF',
      exporting: 'Exporting...',
      ongoingTrip: 'ONGOING TRIP',
      startMeta: 'Start',
      endKmLabel: 'End KM (ရောက်ရှိ ကီလိုမီတာ)',
      endTrip: 'End Trip',
      cancel: 'Cancel',
      startNewTrip: 'Start New Trip',
      startKmLabel: 'Start KM (လက်ရှိ ကီလိုမီတာ)',
      departureLabel: 'Departure (စထွက်မည့်နေရာ)',
      departurePlaceholder: 'ဥပမာ - Home',
      arrivalLabel: 'Arrival (သွားမည့်နေရာ)',
      arrivalPlaceholder: 'ဥပမာ - Office',
      includeUsage: (usage) => `${usage} ထဲ ထည့်တွက်မည်`,
      includeUsageHint: 'အိမ် ↔ ကြိုရမည့်နေရာ/အပြန်လမ်း မတွက်လိုလျှင် အမှန်ခြစ်ဖြုတ်ပါ',
      startTripBtn: 'Start Trip (လက်ရှိအချိန်ဖြင့် စမည်)',
      tripHistoryToday: 'Trip History (Today)',
      tripCount: (n) => `${n} ${n === 1 ? 'trip' : 'trips'}`,
      emptyDayOff: 'ပိတ်ရက်အဖြစ် သတ်မှတ်ထားပါသည်။',
      emptyNoTrips: 'ဒီနေ့အတွက် မှတ်တမ်း မရှိသေးပါ။',
      notCounted: 'Not Counted',
      editAria: 'Edit trip',
      deleteAria: 'Delete trip',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
    },
    trips: {
      title: 'Trip History Log',
      summaryCount: (count, km) => `${count} trips · ${km}`,
      searchPlaceholder: 'Search route or date (YYYY-MM-DD)...',
      filterAll: 'All',
      filterExcluded: 'Excluded',
      allTime: 'All Time',
      emptyFiltered: 'No trips match your current filter.',
      excluded: 'Excluded',
      holidayTag: 'Holiday',
      dayoffTag: 'Day Off',
    },
    monthly: {
      title: (month) => `Monthly Summary (${month})`,
      activeMeta: (month, days, trips) => `${month} · ${days} active days · ${trips} trips`,
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      limitProgress: (usage) => `${usage} Limit Progress`,
      usageKmLimit: (usage, limit) => `${usage} KM (Limit: ${limit} KM)`,
      totalOdometerKm: 'Total Odometer KM (incl. Excluded)',
      extraKm: (rateText) => `Extra KM (${rateText})`,
      normalOt: (rateText) => `Normal OT (${rateText})`,
      sunHoliday: (rateText) => `Sun/Holiday (${rateText})`,
      off: 'OFF',
      perKm: (rate) => `${rate}/KM`,
      perHr: (rate) => `${rate}/hr`,
      totalAdditionalPay: 'Total Additional Pay',
      exportMonthlyPdf: 'Export Monthly PDF',
      exportSelectedDayPng: 'Export Selected Day PNG',
      generatingPdf: 'Generating PDF...',
      generatingPng: 'Generating PNG...',
      holidaysTitle: 'Public Holidays & Day Offs',
      holidaysSubtitle: 'Marked dates are highlighted in the Monthly PDF report.',
      noFlags: (month) => `No holidays or day offs marked in ${month}.`,
      publicHoliday: 'Public Holiday',
      dayOff: 'Day Off',
      open: 'Open',
      vehicleInfoTitle: 'Vehicle & Report Info',
      company: 'Company',
      vehicle: 'Vehicle',
      driver: 'Driver',
      workHours: 'Work Hours',
    },
    settings: {
      companySection: 'Company & Vehicle Info',
      companyName: 'ကုမ္ပဏီ / ဌာန အမည် (Company / Dept Name)',
      companyPlaceholder: 'e.g. Daily Vehicle Mileage Report',
      usagePreset: 'အသုံးပြုမှု အမည် (Usage Label Preset)',
      usageCustomOption: 'စိတ်ကြိုက် (Custom)',
      usageCustomLabel: 'စိတ်ကြိုက် အမည် (Custom Usage Label)',
      carNo: 'ကားနံပါတ် (Car Number)',
      carType: 'ကားအမျိုးအစား (Car Type)',
      fuelType: 'ဆီအမျိုးအစား (Fuel Type)',
      driverName: 'Driver Name',
      calcToggles: 'Calculation Toggles (On / Off)',
      toggleOT: (workEnd) => `OT တွက်ချက်မှု (${workEnd} ကျော်လျှင်)`,
      toggleHoliday: 'Sunday / အစိုးရရုံးပိတ်ရက် တွက်ချက်မှု',
      toggleExtraKm: 'တစ်လ ကီလိုကျော်ကြေး တွက်ချက်မှု',
      exportToggles: 'Export Settings',
      showOTInPNG: 'PNG ထုတ်ရာတွင် OT များ ထည့်သွင်းပြသမည်',
      showPriceInPNG: 'PNG ထုတ်ရာတွင် Price (ငွေပမာဏ) ထည့်သွင်းပြသမည်',
      showSignaturesInPNG: 'PNG ထုတ်ရာတွင် Signature (Driver / Checked) ထည့်မည်',
      showPriceInPDF: 'PDF ထုတ်ရာတွင် Price (ငွေပမာဏ) ထည့်သွင်းပြသမည်',
      ratesLimits: 'Rates & Limits (MMK)',
      workStart: 'Work Start (HH:MM)',
      workEnd: 'Work End (HH:MM)',
      otRate: 'OT Rate (per Hour)',
      holidayRate: 'Sun/Holiday (per Hour)',
      monthlyLimit: 'Monthly Limit (KM)',
      extraKmRate: 'Extra KM Rate (per KM)',
      saveBtn: 'Save Settings',
      languageSection: 'Language / ဘာသာစကား',
      languageDesc: 'Switch between Original (Myanmar/English), full Myanmar, or full English.',
      installSection: 'Android & iOS App Install',
      installDesc:
        'Install Mileage & OT Log onto your phone home screen. It launches full-screen and saves all logs, exports, and settings locally for offline use.',
      appearanceSection: 'Appearance',
      appearanceDesc: 'Switch between daylight Light mode and low-glare Dark mode.',
      light: 'Light',
      dark: 'Dark',
      backupSection: 'Offline Backup & Restore',
      backupDesc: (count) =>
        `All ${count} recorded trips are stored locally on this device. Export a JSON backup anytime to move your logs to another Android or iOS phone.`,
      backupBtn: 'Backup JSON',
      restoreBtn: 'Restore JSON',
      clearTripsBtn: 'Clear All Trips',
    },
    modals: {
      holidayTitle: 'အစိုးရရုံးပိတ်ရက် (Public Holiday)',
      dayoffTitle: 'ပိတ်ရက် (Day Off)',
      flagDesc: (date, day, label, current) =>
        `${date} (${day}) ကို ${label} အဖြစ် Monthly PDF မှတ်တမ်းထဲ ထည့်သွင်းမလား? (လက်ရှိ: ${current})`,
      flagNoteLabel: 'မှတ်ချက် / ပိတ်ရက်အမည် (Optional)',
      flagNotePlaceholder: 'ဥပမာ - Independence Day / Sunday Off',
      flagYes: 'Yes (မှတ်တမ်းထည့်မည်)',
      flagNo: 'No (ပယ်ဖျက်မည်)',
      editTripTitle: 'Edit Trip',
      dateLabel: 'Date',
      startTimeLabel: 'Start Time (HH:MM)',
      endTimeLabel: 'End Time (HH:MM)',
      departureLabel: 'Departure',
      arrivalLabel: 'Arrival',
      startKmLabel: 'Start KM',
      endKmLabel: 'End KM',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      confirmDefault: 'Confirm',
      cancelTripTitle: 'Cancel Ongoing Trip',
      cancelTripMsg: 'လက်ရှိ ခရီးစဉ်ကို ဖျက်သိမ်းမှာ သေချာပါသလား?',
      cancelTripBtn: 'Cancel Trip',
      deleteTripTitle: 'Delete Trip',
      deleteTripMsg: (route, km) =>
        `ဒီမှတ်တမ်း (${route}, ${km} KM) ကို ဖျက်မှာ သေချာပါသလား?`,
      deleteTripBtn: 'Delete',
      clearTripsTitle: 'Clear All Trips',
      clearTripsMsg:
        'This removes all saved trips and active trip from this device. Settings will remain saved.',
      clearTripsBtn: 'Clear Trips',
    },
    toasts: {
      settingsSaved: 'Settings saved locally.',
      flagSet: (date, label) => `${date} marked as ${label}.`,
      flagRemoved: (date) => `${date} flag removed.`,
      tripStarted: 'Trip started.',
      tripSaved: (km) => `Trip saved (${km} KM).`,
      tripCanceled: 'Ongoing trip canceled.',
      tripUpdated: 'Trip updated.',
      tripDeleted: 'Trip deleted.',
      pngReady: 'Daily PNG ready to share/save.',
      pngDownloaded: 'Daily PNG downloaded.',
      pngError: 'Could not generate Daily PNG. Please try again.',
      pdfReady: 'Monthly PDF ready to share/save.',
      pdfDownloaded: 'Monthly PDF downloaded.',
      pdfError: 'Could not generate Monthly PDF. Please try again.',
      backupDownloaded: 'Offline JSON backup downloaded.',
      backupRestored: (count) => `Restored ${count} trips from backup.`,
      backupError: 'Failed to restore backup file.',
      tripsCleared: 'All trip records cleared.',
      validationStart: 'Start KM၊ စထွက်မည့်နေရာ နှင့် သွားမည့်နေရာ အကုန်ဖြည့်ပေးပါ။',
      validationEnd: (startKm) =>
        `End KM သည် Start KM (${startKm}) ထက် ကြီးရပါမည် (သို့) တူညီရပါမည်။`,
      validationEdit: 'အချိန်၊ နေရာ နှင့် KM (End KM >= Start KM) ကို မှန်ကန်စွာ ဖြည့်ပေးပါ။',
    },
    png: {
      reportTitle: 'Daily Vehicle Mileage Report',
      dateLabel: 'Date:',
      statusLabel: 'Status:',
      statusNormal: 'NORMAL WORKDAY',
      statusSunday: 'SUNDAY',
      statusHoliday: 'PUBLIC HOLIDAY',
      statusDayOff: 'DAY OFF',
      carNo: 'Car No.',
      carType: 'Car Type',
      fuel: 'Fuel',
      driver: 'Driver',
      prevKm: 'Previous KM (B/F)',
      todayUsage: (usage) => `Today ${usage} KM`,
      cumulativeKm: 'Cumulative KM',
      otHolidayTime: 'OT / Holiday Time',
      otHolidayWithRate: (otRate, holRate) =>
        `OT / Holiday (Rate: OT ${otRate}/h, Sun/Hol ${holRate}/h)`,
      colTime: 'Time',
      colRoute: 'Route',
      colOdometer: 'Odometer',
      colDistance: 'Distance',
      colType: 'Type',
      colOtHoliday: 'OT / Holiday',
      emptyDayOff: 'Day Off (No Trips)',
      emptyNoTrips: 'No Trips Recorded',
      excluded: 'Excluded',
      driverSign: (driver) => `Driver Signature (${driver})`,
      checkedBy: 'Checked / Approved By',
      monthlyLimit: (limit) => `Monthly Limit: ${limit} KM`,
    },
  },

  my: {
    appTitle: 'ခရီးမိုင်နှင့် OT မှတ်တမ်း',
    nav: {
      today: 'ယနေ့',
      trips: 'ခရီးစဉ်များ',
      monthly: 'လစဉ်',
      settings: 'ဆက်တင်',
      install: 'ထည့်သွင်း',
      openSettings: 'ဆက်တင်ဖွင့်ရန်',
      languageLabel: 'ဘာသာစကား',
      chooseLanguage: 'ဘာသာစကား ရွေးချယ်ပါ',
    },
    offlineBanner:
      'အော့ဖ်လိုင်း မုဒ် — မှတ်တမ်း၊ ဆက်တင်၊ PNG နှင့် PDF အားလုံး အင်တာနက်မပါဘဲ အလုပ်လုပ်ပါသည်။',
    install: {
      buttonPrompt: 'ဖုန်းတွင် အက်ပ်ထည့်သွင်းမည်',
      buttonIOS: 'iPhone / iPad တွင် ထည့်သွင်းနည်း',
      buttonDefault: 'အက်ပ်ထည့်သွင်းမည် (Android & iOS)',
      modalTitle: 'ခရီးမိုင်နှင့် OT မှတ်တမ်း ထည့်သွင်းရန်',
      modalDesc:
        'အင်တာနက်မပါဘဲ မျက်နှာပြင်အပြည့် သုံးနိုင်ရန် သင့်ဖုန်း Home Screen ပေါ်တွင် ထည့်သွင်းထားနိုင်ပါသည်။',
      iosHeading: 'iPhone နှင့် iPad (Safari)',
      iosStep1Prefix: 'Safari ဖြင့် ဖွင့်ပြီး အောက်ခြေရှိ ',
      iosStep1Mid: 'Share',
      iosStep1Suffix: ' ခလုတ်ကို နှိပ်ပါ။',
      iosStep2Prefix: 'အောက်သို့ဆွဲချပြီး ',
      iosStep2Bold: 'Add to Home Screen',
      iosStep3Prefix: 'ထို့နောက် ',
      iosStep3Bold: 'Add',
      iosStep3Suffix: ' ကို နှိပ်ပါ — အော့ဖ်လိုင်းဖြင့် အသုံးပြုနိုင်ပါပြီ။',
      androidHeading: 'Android (Chrome / Edge)',
      androidStep1: 'Chrome ညာဘက်အပေါ်ထောင့်ရှိ မီနူးခလုတ် (⋮) ကို နှိပ်ပါ။',
      androidStep2Prefix: 'ထို့နောက် ',
      androidStep2Or: ' သို့မဟုတ် ',
      gotIt: 'နားလည်ပါပြီ',
    },
    dayTypes: {
      normal: 'ပုံမှန် အလုပ်ဖွင့်ရက်',
      sunday: 'တနင်္ဂနွေနေ့',
      holiday: 'အစိုးရရုံးပိတ်ရက်',
      dayoff: 'ပိတ်ရက်',
      holidayBtn: 'ရုံးပိတ်ရက်',
      dayoffBtn: 'ပိတ်ရက်',
      holidayPrefix: 'ရုံးပိတ်ရက်',
      dayoffPrefix: 'ပိတ်ရက်',
      yes: 'ဟုတ်',
      no: 'မဟုတ်',
    },
    vehicle: {
      carNo: 'ကားနံပါတ်',
      carType: 'ကားအမျိုးအစား',
      driver: 'ယာဉ်မောင်းအမည်',
      fuelType: 'ဆီအမျိုးအစား',
    },
    today: {
      prevDay: 'ယခင်နေ့',
      nextDay: 'နောက်နေ့',
      rangeLabel: (start, end, usage) => `ဒီလအတွင်း (${start} → ${end}) ${usage} ကီလို`,
      broughtForward: 'မနေ့ကအထိ စုစုပေါင်း',
      usageToday: (usage) => `ယနေ့ ${usage} ကီလို`,
      cumulative: 'စုစုပေါင်း (မနေ့ + ယနေ့)',
      sunHolidayHours: 'တနင်္ဂနွေ/ရုံးပိတ်ရက် နာရီ',
      otHoursAfter: (time) => `OT နာရီ (${time} နောက်ပိုင်း)`,
      otHolidayPay: 'OT / ပိတ်ရက် ငွေ',
      dailyPng: 'နေ့စဉ် PNG',
      monthlyPdf: 'လစဉ် PDF',
      exporting: 'ထုတ်နေသည်...',
      ongoingTrip: 'သွားလာနေဆဲ ခရီးစဉ်',
      startMeta: 'စတင်ချိန်',
      endKmLabel: 'ရောက်ရှိ ကီလိုမီတာ',
      endTrip: 'ခရီးစဉ် အဆုံးသတ်မည်',
      cancel: 'ပယ်ဖျက်မည်',
      startNewTrip: 'ခရီးစဉ်အသစ် စတင်ရန်',
      startKmLabel: 'လက်ရှိ ကီလိုမီတာ',
      departureLabel: 'စထွက်မည့်နေရာ',
      departurePlaceholder: 'ဥပမာ - အိမ်',
      arrivalLabel: 'သွားမည့်နေရာ',
      arrivalPlaceholder: 'ဥပမာ - ရုံး',
      includeUsage: (usage) => `${usage} ထဲ ထည့်တွက်မည်`,
      includeUsageHint: 'အိမ် ↔ ကြိုရမည့်နေရာ/အပြန်လမ်း မတွက်လိုလျှင် အမှန်ခြစ်ဖြုတ်ပါ',
      startTripBtn: 'လက်ရှိအချိန်ဖြင့် စတင်မည်',
      tripHistoryToday: 'ယနေ့ ခရီးစဉ်မှတ်တမ်း',
      tripCount: (n) => `${n} ကြောင်း`,
      emptyDayOff: 'ပိတ်ရက်အဖြစ် သတ်မှတ်ထားပါသည်။',
      emptyNoTrips: 'ဒီနေ့အတွက် မှတ်တမ်း မရှိသေးပါ။',
      notCounted: 'မတွက်ပါ',
      editAria: 'ခရီးစဉ် ပြင်ဆင်ရန်',
      deleteAria: 'ခရီးစဉ် ဖျက်ရန်',
      editBtn: 'ပြင်ရန်',
      deleteBtn: 'ဖျက်ရန်',
    },
    trips: {
      title: 'ခရီးစဉ် မှတ်တမ်းအားလုံး',
      summaryCount: (count, km) => `${count} ကြောင်း · ${km}`,
      searchPlaceholder: 'နေရာ သို့မဟုတ် ရက်စွဲ (YYYY-MM-DD) ရှာရန်...',
      filterAll: 'အားလုံး',
      filterExcluded: 'မတွက်သော',
      allTime: 'အချိန်အားလုံး',
      emptyFiltered: 'ရှာဖွေမှုနှင့် ကိုက်ညီသော ခရီးစဉ် မရှိပါ။',
      excluded: 'မတွက်ပါ',
      holidayTag: 'ရုံးပိတ်ရက်',
      dayoffTag: 'ပိတ်ရက်',
    },
    monthly: {
      title: (month) => `လစဉ် အကျဉ်းချုပ် (${month})`,
      activeMeta: (month, days, trips) => `${month} · သွားရက် ${days} ရက် · ${trips} ကြောင်း`,
      prevMonth: 'ယခင်လ',
      nextMonth: 'နောက်လ',
      limitProgress: (usage) => `${usage} သတ်မှတ်ချက်`,
      usageKmLimit: (usage, limit) => `${usage} ကီလို (ကန့်သတ်ချက်: ${limit} KM)`,
      totalOdometerKm: 'စုစုပေါင်း မိုင်တိုင် ကီလို (မတွက်သောအပါအဝင်)',
      extraKm: (rateText) => `ကီလိုကျော်ကြေး (${rateText})`,
      normalOt: (rateText) => `ပုံမှန် OT (${rateText})`,
      sunHoliday: (rateText) => `တနင်္ဂနွေ/ရုံးပိတ်ရက် (${rateText})`,
      off: 'ပိတ်',
      perKm: (rate) => `${rate}/KM`,
      perHr: (rate) => `${rate}/နာရီ`,
      totalAdditionalPay: 'စုစုပေါင်း အပိုကြေး',
      exportMonthlyPdf: 'လစဉ် PDF ထုတ်မည်',
      exportSelectedDayPng: 'ရွေးထားသောနေ့ PNG ထုတ်မည်',
      generatingPdf: 'PDF ထုတ်နေသည်...',
      generatingPng: 'PNG ထုတ်နေသည်...',
      holidaysTitle: 'အစိုးရရုံးပိတ်ရက်နှင့် ပိတ်ရက်များ',
      holidaysSubtitle: 'မှတ်သားထားသော ရက်များကို လစဉ် PDF တွင် အရောင်ဖြင့် ဖော်ပြပါမည်။',
      noFlags: (month) => `${month} တွင် မှတ်သားထားသော ပိတ်ရက် မရှိပါ။`,
      publicHoliday: 'အစိုးရရုံးပိတ်ရက်',
      dayOff: 'ပိတ်ရက်',
      open: 'ဖွင့်ရန်',
      vehicleInfoTitle: 'ယာဉ်နှင့် အစီရင်ခံစာ အချက်အလက်',
      company: 'ကုမ္ပဏီ',
      vehicle: 'ကား',
      driver: 'ယာဉ်မောင်း',
      workHours: 'အလုပ်ချိန်',
    },
    settings: {
      companySection: 'ကုမ္ပဏီနှင့် ယာဉ်အချက်အလက်',
      companyName: 'ကုမ္ပဏီ / ဌာန အမည်',
      companyPlaceholder: 'ဥပမာ - နေ့စဉ် ယာဉ်မိုင်တိုင် မှတ်တမ်း',
      usagePreset: 'အသုံးပြုမှု အမည် (ရွေးချယ်ရန်)',
      usageCustomOption: 'စိတ်ကြိုက်',
      usageCustomLabel: 'စိတ်ကြိုက် အမည်',
      carNo: 'ကားနံပါတ်',
      carType: 'ကားအမျိုးအစား',
      fuelType: 'ဆီအမျိုးအစား',
      driverName: 'ယာဉ်မောင်းအမည်',
      calcToggles: 'တွက်ချက်မှု အဖွင့်/အပိတ်',
      toggleOT: (workEnd) => `OT တွက်ချက်မှု (${workEnd} ကျော်လျှင်)`,
      toggleHoliday: 'တနင်္ဂနွေ / အစိုးရရုံးပိတ်ရက် တွက်ချက်မှု',
      toggleExtraKm: 'တစ်လ ကီလိုကျော်ကြေး တွက်ချက်မှု',
      exportToggles: 'အစီရင်ခံစာ ထုတ်ယူမှု ဆက်တင်',
      showOTInPNG: 'PNG ထုတ်ရာတွင် OT များ ထည့်သွင်းပြသမည်',
      showPriceInPNG: 'PNG ထုတ်ရာတွင် ငွေပမာဏ ထည့်သွင်းပြသမည်',
      showSignaturesInPNG: 'PNG ထုတ်ရာတွင် လက်မှတ်နေရာ ထည့်မည်',
      showPriceInPDF: 'PDF ထုတ်ရာတွင် ငွေပမာဏ ထည့်သွင်းပြသမည်',
      ratesLimits: 'နှုန်းထားနှင့် ကန့်သတ်ချက်များ (ကျပ်)',
      workStart: 'အလုပ်စချိန်',
      workEnd: 'အလုပ်ဆင်းချိန်',
      otRate: 'OT နှုန်း (တစ်နာရီ)',
      holidayRate: 'တနင်္ဂနွေ/ရုံးပိတ်ရက် (တစ်နာရီ)',
      monthlyLimit: 'တစ်လ ကီလိုကန့်သတ်ချက် (KM)',
      extraKmRate: 'ကီလိုကျော်ကြေး (တစ်ကီလို)',
      saveBtn: 'ဆက်တင် သိမ်းဆည်းမည်',
      languageSection: 'ဘာသာစကား ရွေးချယ်ရန်',
      languageDesc: 'မူလ (မြန်မာ/အင်္ဂလိပ်)၊ မြန်မာသီးသန့် သို့မဟုတ် အင်္ဂလိပ်သီးသန့် ပြောင်းနိုင်ပါသည်။',
      installSection: 'Android နှင့် iOS အက်ပ်ထည့်သွင်းရန်',
      installDesc:
        'ဤအက်ပ်ကို ဖုန်းမျက်နှာပြင်ပေါ်တွင် ထည့်သွင်းထားနိုင်ပြီး မှတ်တမ်းအားလုံးကို အင်တာနက်မပါဘဲ အသုံးပြုနိုင်ပါသည်။',
      appearanceSection: 'မျက်နှာပြင် အရောင်',
      appearanceDesc: 'နေ့အလင်းရောင်မုဒ် နှင့် ညအမှောင်မုဒ် ပြောင်းလဲနိုင်ပါသည်။',
      light: 'အလင်း',
      dark: 'အမှောင်',
      backupSection: 'အော့ဖ်လိုင်း အရန်သိမ်းနှင့် ပြန်ယူရန်',
      backupDesc: (count) =>
        `ခရီးစဉ်မှတ်တမ်း ${count} ကြောင်းကို ဤဖုန်းထဲတွင် သိမ်းထားပါသည်။ အခြားဖုန်းသို့ ပြောင်းရန် JSON ဖိုင်ဖြင့် သိမ်းထားနိုင်ပါသည်။`,
      backupBtn: 'JSON သိမ်းမည်',
      restoreBtn: 'JSON ပြန်ယူမည်',
      clearTripsBtn: 'မှတ်တမ်းအားလုံး ဖျက်မည်',
    },
    modals: {
      holidayTitle: 'အစိုးရရုံးပိတ်ရက် သတ်မှတ်ရန်',
      dayoffTitle: 'ပိတ်ရက် သတ်မှတ်ရန်',
      flagDesc: (date, day, label, current) =>
        `${date} (${day}) ကို ${label} အဖြစ် လစဉ် PDF မှတ်တမ်းထဲ ထည့်သွင်းမလား? (လက်ရှိ: ${current})`,
      flagNoteLabel: 'မှတ်ချက် / ပိတ်ရက်အမည် (ထည့်လိုက ထည့်ပါ)',
      flagNotePlaceholder: 'ဥပမာ - လွတ်လပ်ရေးနေ့ / တနင်္ဂနွေ ပိတ်ရက်',
      flagYes: 'ဟုတ် (မှတ်တမ်းထည့်မည်)',
      flagNo: 'မဟုတ် (ပယ်ဖျက်မည်)',
      editTripTitle: 'ခရီးစဉ် ပြင်ဆင်ရန်',
      dateLabel: 'ရက်စွဲ',
      startTimeLabel: 'စတင်ချိန်',
      endTimeLabel: 'ပြီးဆုံးချိန်',
      departureLabel: 'စထွက်မည့်နေရာ',
      arrivalLabel: 'သွားမည့်နေရာ',
      startKmLabel: 'စထွက် ကီလို',
      endKmLabel: 'ရောက်ရှိ ကီလို',
      saveChanges: 'ပြင်ဆင်ချက် သိမ်းမည်',
      cancel: 'မလုပ်ပါ',
      confirmDefault: 'အတည်ပြုမည်',
      cancelTripTitle: 'ခရီးစဉ် ပယ်ဖျက်ရန်',
      cancelTripMsg: 'လက်ရှိ ခရီးစဉ်ကို ဖျက်သိမ်းမှာ သေချာပါသလား?',
      cancelTripBtn: 'ပယ်ဖျက်မည်',
      deleteTripTitle: 'မှတ်တမ်း ဖျက်ရန်',
      deleteTripMsg: (route, km) =>
        `ဒီမှတ်တမ်း (${route}, ${km} KM) ကို ဖျက်မှာ သေချာပါသလား?`,
      deleteTripBtn: 'ဖျက်မည်',
      clearTripsTitle: 'မှတ်တမ်းအားလုံး ဖျက်ရန်',
      clearTripsMsg:
        'သိမ်းထားသော ခရီးစဉ်မှတ်တမ်းအားလုံးနှင့် သွားလာနေဆဲ ခရီးစဉ်ကို ဖျက်ပါမည်။ ဆက်တင်များ မပျက်ပါ။',
      clearTripsBtn: 'အားလုံးဖျက်မည်',
    },
    toasts: {
      settingsSaved: 'ဆက်တင်များကို သိမ်းဆည်းပြီးပါပြီ။',
      flagSet: (date, label) => `${date} ကို ${label} အဖြစ် မှတ်သားပြီးပါပြီ။`,
      flagRemoved: (date) => `${date} ပိတ်ရက်မှတ်သားမှု ဖြုတ်ပြီးပါပြီ။`,
      tripStarted: 'ခရီးစဉ် စတင်ပြီးပါပြီ။',
      tripSaved: (km) => `ခရီးစဉ် သိမ်းပြီးပါပြီ (${km} KM)။`,
      tripCanceled: 'ခရီးစဉ် ပယ်ဖျက်ပြီးပါပြီ။',
      tripUpdated: 'ခရီးစဉ် ပြင်ဆင်ပြီးပါပြီ။',
      tripDeleted: 'မှတ်တမ်း ဖျက်ပြီးပါပြီ။',
      pngReady: 'နေ့စဉ် PNG မျှဝေ/သိမ်းရန် အဆင်သင့်ဖြစ်ပါပြီ။',
      pngDownloaded: 'နေ့စဉ် PNG ဒေါင်းလုဒ်ပြီးပါပြီ။',
      pngError: 'နေ့စဉ် PNG ထုတ်မရပါ။ ပြန်ကြိုးစားပါ။',
      pdfReady: 'လစဉ် PDF မျှဝေ/သိမ်းရန် အဆင်သင့်ဖြစ်ပါပြီ။',
      pdfDownloaded: 'လစဉ် PDF ဒေါင်းလုဒ်ပြီးပါပြီ။',
      pdfError: 'လစဉ် PDF ထုတ်မရပါ။ ပြန်ကြိုးစားပါ။',
      backupDownloaded: 'JSON အရန်ဖိုင် ဒေါင်းလုဒ်ပြီးပါပြီ။',
      backupRestored: (count) => `အရန်ဖိုင်မှ ခရီးစဉ် ${count} ကြောင်း ပြန်ယူပြီးပါပြီ။`,
      backupError: 'အရန်ဖိုင် ဖတ်ယူမရပါ။',
      tripsCleared: 'ခရီးစဉ်မှတ်တမ်းအားလုံး ဖျက်ပြီးပါပြီ။',
      validationStart: 'လက်ရှိ ကီလို၊ စထွက်မည့်နေရာ နှင့် သွားမည့်နေရာ အကုန်ဖြည့်ပေးပါ။',
      validationEnd: (startKm) =>
        `ရောက်ရှိ ကီလိုသည် စထွက် ကီလို (${startKm}) ထက် ကြီးရပါမည် (သို့) တူညီရပါမည်။`,
      validationEdit: 'အချိန်၊ နေရာ နှင့် ကီလို (ရောက်ရှိ >= စထွက်) ကို မှန်ကန်စွာ ဖြည့်ပေးပါ။',
    },
    png: {
      reportTitle: 'နေ့စဉ် ယာဉ်မိုင်တိုင် အစီရင်ခံစာ',
      dateLabel: 'ရက်စွဲ -',
      statusLabel: 'အခြေအနေ -',
      statusNormal: 'ပုံမှန် အလုပ်ဖွင့်ရက်',
      statusSunday: 'တနင်္ဂနွေနေ့',
      statusHoliday: 'အစိုးရရုံးပိတ်ရက်',
      statusDayOff: 'ပိတ်ရက်',
      carNo: 'ကားနံပါတ်',
      carType: 'အမျိုးအစား',
      fuel: 'ဆီ',
      driver: 'ယာဉ်မောင်း',
      prevKm: 'မနေ့ကအထိ ကီလို',
      todayUsage: (usage) => `ယနေ့ ${usage} ကီလို`,
      cumulativeKm: 'စုစုပေါင်း ကီလို',
      otHolidayTime: 'OT / ပိတ်ရက် အချိန်',
      otHolidayWithRate: (otRate, holRate) =>
        `OT / ပိတ်ရက် (OT ${otRate}/နာရီ၊ ပိတ်ရက် ${holRate}/နာရီ)`,
      colTime: 'အချိန်',
      colRoute: 'လမ်းကြောင်း',
      colOdometer: 'မိုင်တိုင်',
      colDistance: 'အကွာအဝေး',
      colType: 'အမျိုးအစား',
      colOtHoliday: 'OT / ပိတ်ရက်',
      emptyDayOff: 'ပိတ်ရက် (ခရီးစဉ်မရှိပါ)',
      emptyNoTrips: 'ခရီးစဉ်မှတ်တမ်း မရှိသေးပါ',
      excluded: 'မတွက်ပါ',
      driverSign: (driver) => `ယာဉ်မောင်း လက်မှတ် (${driver})`,
      checkedBy: 'စစ်ဆေး/အတည်ပြုသူ',
      monthlyLimit: (limit) => `တစ်လ ကန့်သတ်ချက်: ${limit} KM`,
    },
  },

  en: {
    appTitle: 'Mileage & OT Log',
    nav: {
      today: 'Today',
      trips: 'Trips',
      monthly: 'Monthly',
      settings: 'Settings',
      install: 'Install',
      openSettings: 'Open settings',
      languageLabel: 'Language',
      chooseLanguage: 'Select Language',
    },
    offlineBanner: 'Offline mode — All trips, settings, PNG and PDF exports work on-device.',
    install: {
      buttonPrompt: 'Install App on Device',
      buttonIOS: 'How to Install on iPhone / iPad',
      buttonDefault: 'Install App (Android & iOS)',
      modalTitle: 'Install Mileage & OT Log',
      modalDesc:
        'Add this app to your home screen for full-screen native use and complete offline access without internet.',
      iosHeading: 'iPhone & iPad (Safari)',
      iosStep1Prefix: 'Open this page in Safari and tap the ',
      iosStep1Mid: 'Share',
      iosStep1Suffix: ' button.',
      iosStep2Prefix: 'Scroll down and select ',
      iosStep2Bold: 'Add to Home Screen',
      iosStep3Prefix: 'Tap ',
      iosStep3Bold: 'Add',
      iosStep3Suffix: ' — the app opens full-screen and works offline.',
      androidHeading: 'Android (Chrome / Edge)',
      androidStep1: 'Tap the menu button (⋮) in Chrome top-right corner.',
      androidStep2Prefix: 'Tap ',
      androidStep2Or: ' or ',
      gotIt: 'Got it',
    },
    dayTypes: {
      normal: 'Normal Workday',
      sunday: 'Sunday',
      holiday: 'Public Holiday',
      dayoff: 'Day Off',
      holidayBtn: 'Holiday',
      dayoffBtn: 'Day Off',
      holidayPrefix: 'Public Holiday',
      dayoffPrefix: 'Day Off',
      yes: 'Yes',
      no: 'No',
    },
    vehicle: {
      carNo: 'Car Number',
      carType: 'Car Type',
      driver: 'Driver Name',
      fuelType: 'Fuel Type',
    },
    today: {
      prevDay: 'Previous day',
      nextDay: 'Next day',
      rangeLabel: (start, end, usage) => `Month to date (${start} → ${end}) ${usage} KM`,
      broughtForward: 'Brought Forward (Previous Days)',
      usageToday: (usage) => `${usage} KM (Today)`,
      cumulative: 'Cumulative (Prev + Today)',
      sunHolidayHours: 'Sun/Holiday Hours',
      otHoursAfter: (time) => `OT Hours (After ${time})`,
      otHolidayPay: 'OT / Holiday Pay',
      dailyPng: 'Daily PNG',
      monthlyPdf: 'Monthly PDF',
      exporting: 'Exporting...',
      ongoingTrip: 'ONGOING TRIP',
      startMeta: 'Start',
      endKmLabel: 'End KM (Odometer Arrival)',
      endTrip: 'End Trip',
      cancel: 'Cancel',
      startNewTrip: 'Start New Trip',
      startKmLabel: 'Start KM (Current Odometer)',
      departureLabel: 'Departure',
      departurePlaceholder: 'e.g. Home',
      arrivalLabel: 'Arrival',
      arrivalPlaceholder: 'e.g. Office',
      includeUsage: (usage) => `Count toward ${usage}`,
      includeUsageHint: 'Uncheck for personal or excluded commute legs',
      startTripBtn: 'Start Trip (Use Current Time)',
      tripHistoryToday: 'Trip History (Today)',
      tripCount: (n) => `${n} ${n === 1 ? 'trip' : 'trips'}`,
      emptyDayOff: 'Marked as a Day Off.',
      emptyNoTrips: 'No trips recorded for this date.',
      notCounted: 'Not Counted',
      editAria: 'Edit trip',
      deleteAria: 'Delete trip',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
    },
    trips: {
      title: 'Trip History Log',
      summaryCount: (count, km) => `${count} ${count === 1 ? 'trip' : 'trips'} · ${km}`,
      searchPlaceholder: 'Search route or date (YYYY-MM-DD)...',
      filterAll: 'All',
      filterExcluded: 'Excluded',
      allTime: 'All Time',
      emptyFiltered: 'No trips match your current filter.',
      excluded: 'Excluded',
      holidayTag: 'Holiday',
      dayoffTag: 'Day Off',
    },
    monthly: {
      title: (month) => `Monthly Summary (${month})`,
      activeMeta: (month, days, trips) => `${month} · ${days} active days · ${trips} trips`,
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      limitProgress: (usage) => `${usage} Limit Progress`,
      usageKmLimit: (usage, limit) => `${usage} KM (Limit: ${limit} KM)`,
      totalOdometerKm: 'Total Odometer KM (incl. Excluded)',
      extraKm: (rateText) => `Extra KM (${rateText})`,
      normalOt: (rateText) => `Normal OT (${rateText})`,
      sunHoliday: (rateText) => `Sun/Holiday (${rateText})`,
      off: 'OFF',
      perKm: (rate) => `${rate}/KM`,
      perHr: (rate) => `${rate}/hr`,
      totalAdditionalPay: 'Total Additional Pay',
      exportMonthlyPdf: 'Export Monthly PDF',
      exportSelectedDayPng: 'Export Selected Day PNG',
      generatingPdf: 'Generating PDF...',
      generatingPng: 'Generating PNG...',
      holidaysTitle: 'Public Holidays & Day Offs',
      holidaysSubtitle: 'Marked dates are highlighted in the Monthly PDF report.',
      noFlags: (month) => `No holidays or day offs marked in ${month}.`,
      publicHoliday: 'Public Holiday',
      dayOff: 'Day Off',
      open: 'Open',
      vehicleInfoTitle: 'Vehicle & Report Info',
      company: 'Company',
      vehicle: 'Vehicle',
      driver: 'Driver',
      workHours: 'Work Hours',
    },
    settings: {
      companySection: 'Company & Vehicle Info',
      companyName: 'Company / Department Name',
      companyPlaceholder: 'e.g. Daily Vehicle Mileage Report',
      usagePreset: 'Usage Label Preset',
      usageCustomOption: 'Custom',
      usageCustomLabel: 'Custom Usage Label',
      carNo: 'Car Number',
      carType: 'Car Type',
      fuelType: 'Fuel Type',
      driverName: 'Driver Name',
      calcToggles: 'Calculation Toggles',
      toggleOT: (workEnd) => `Calculate OT (after ${workEnd})`,
      toggleHoliday: 'Calculate Sunday / Public Holiday OT',
      toggleExtraKm: 'Calculate Monthly Extra KM Charge',
      exportToggles: 'Export Settings',
      showOTInPNG: 'Show OT details in Daily PNG',
      showPriceInPNG: 'Show pay amounts in Daily PNG',
      showSignaturesInPNG: 'Show signature lines in Daily PNG',
      showPriceInPDF: 'Show pay amounts in Monthly PDF',
      ratesLimits: 'Rates & Limits (MMK)',
      workStart: 'Work Start',
      workEnd: 'Work End',
      otRate: 'OT Rate (per Hour)',
      holidayRate: 'Sun/Holiday Rate (per Hour)',
      monthlyLimit: 'Monthly Limit (KM)',
      extraKmRate: 'Extra KM Rate (per KM)',
      saveBtn: 'Save Settings',
      languageSection: 'Language',
      languageDesc: 'Choose Original (Myanmar/English), full Myanmar, or full English.',
      installSection: 'Android & iOS App Install',
      installDesc:
        'Install Mileage & OT Log onto your phone home screen. It launches full-screen and saves all logs, exports, and settings locally for offline use.',
      appearanceSection: 'Appearance',
      appearanceDesc: 'Switch between daylight Light mode and low-glare Dark mode.',
      light: 'Light',
      dark: 'Dark',
      backupSection: 'Offline Backup & Restore',
      backupDesc: (count) =>
        `All ${count} recorded trips are stored locally on this device. Export a JSON backup anytime to move your logs to another Android or iOS phone.`,
      backupBtn: 'Backup JSON',
      restoreBtn: 'Restore JSON',
      clearTripsBtn: 'Clear All Trips',
    },
    modals: {
      holidayTitle: 'Public Holiday',
      dayoffTitle: 'Day Off',
      flagDesc: (date, day, label, current) =>
        `Mark ${date} (${day}) as ${label} in the Monthly PDF report? (Current: ${current})`,
      flagNoteLabel: 'Note / Holiday Name (Optional)',
      flagNotePlaceholder: 'e.g. Independence Day / Sunday Off',
      flagYes: 'Yes (Mark Date)',
      flagNo: 'No (Remove Flag)',
      editTripTitle: 'Edit Trip',
      dateLabel: 'Date',
      startTimeLabel: 'Start Time',
      endTimeLabel: 'End Time',
      departureLabel: 'Departure',
      arrivalLabel: 'Arrival',
      startKmLabel: 'Start KM',
      endKmLabel: 'End KM',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      confirmDefault: 'Confirm',
      cancelTripTitle: 'Cancel Ongoing Trip',
      cancelTripMsg: 'Are you sure you want to discard the ongoing trip?',
      cancelTripBtn: 'Cancel Trip',
      deleteTripTitle: 'Delete Trip',
      deleteTripMsg: (route, km) => `Delete this trip (${route}, ${km} KM)?`,
      deleteTripBtn: 'Delete',
      clearTripsTitle: 'Clear All Trips',
      clearTripsMsg:
        'This removes all saved trips and active trip from this device. Settings will remain saved.',
      clearTripsBtn: 'Clear Trips',
    },
    toasts: {
      settingsSaved: 'Settings saved locally.',
      flagSet: (date, label) => `${date} marked as ${label}.`,
      flagRemoved: (date) => `${date} flag removed.`,
      tripStarted: 'Trip started.',
      tripSaved: (km) => `Trip saved (${km} KM).`,
      tripCanceled: 'Ongoing trip canceled.',
      tripUpdated: 'Trip updated.',
      tripDeleted: 'Trip deleted.',
      pngReady: 'Daily PNG ready to share/save.',
      pngDownloaded: 'Daily PNG downloaded.',
      pngError: 'Could not generate Daily PNG. Please try again.',
      pdfReady: 'Monthly PDF ready to share/save.',
      pdfDownloaded: 'Monthly PDF downloaded.',
      pdfError: 'Could not generate Monthly PDF. Please try again.',
      backupDownloaded: 'Offline JSON backup downloaded.',
      backupRestored: (count) => `Restored ${count} trips from backup.`,
      backupError: 'Failed to restore backup file.',
      tripsCleared: 'All trip records cleared.',
      validationStart: 'Please enter Start KM, Departure, and Arrival.',
      validationEnd: (startKm) => `End KM must be greater than or equal to Start KM (${startKm}).`,
      validationEdit: 'Please enter valid time, locations, and KM (End KM >= Start KM).',
    },
    png: {
      reportTitle: 'Daily Vehicle Mileage Report',
      dateLabel: 'Date:',
      statusLabel: 'Status:',
      statusNormal: 'NORMAL WORKDAY',
      statusSunday: 'SUNDAY',
      statusHoliday: 'PUBLIC HOLIDAY',
      statusDayOff: 'DAY OFF',
      carNo: 'Car No.',
      carType: 'Car Type',
      fuel: 'Fuel',
      driver: 'Driver',
      prevKm: 'Previous KM (B/F)',
      todayUsage: (usage) => `Today ${usage} KM`,
      cumulativeKm: 'Cumulative KM',
      otHolidayTime: 'OT / Holiday Time',
      otHolidayWithRate: (otRate, holRate) =>
        `OT / Holiday (Rate: OT ${otRate}/h, Sun/Hol ${holRate}/h)`,
      colTime: 'Time',
      colRoute: 'Route',
      colOdometer: 'Odometer',
      colDistance: 'Distance',
      colType: 'Type',
      colOtHoliday: 'OT / Holiday',
      emptyDayOff: 'Day Off (No Trips)',
      emptyNoTrips: 'No Trips Recorded',
      excluded: 'Excluded',
      driverSign: (driver) => `Driver Signature (${driver})`,
      checkedBy: 'Checked / Approved By',
      monthlyLimit: (limit) => `Monthly Limit: ${limit} KM`,
    },
  },
};

export function formatWeekday(status: DateStatus, lang: AppLanguage): string {
  if (lang === 'my') return status.dayNameMy;
  if (lang === 'en') return status.dayNameEn;
  return `${status.dayNameEn} (${status.dayNameMy})`;
}

export function formatOTType(type: OTType, lang: AppLanguage): string {
  if (lang !== 'my') return type;
  switch (type) {
    case 'OT':
      return 'OT';
    case 'Sunday':
      return 'တနင်္ဂနွေ';
    case 'Holiday':
      return 'ရုံးပိတ်ရက်';
    case 'Holiday(Off)':
      return 'ပိတ်ရက်';
    case 'Excluded':
      return 'မတွက်ပါ';
    default:
      return 'ပုံမှန်';
  }
}

export function formatCurrency(num: number, lang: AppLanguage): string {
  const unit = lang === 'my' ? 'ကျပ်' : 'MMK';
  return `${Math.round(num).toLocaleString('en-US')} ${unit}`;
}

export function formatExactDurationLocalized(hours: number, lang: AppLanguage): string {
  const totalMinutes = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (lang === 'my') {
    if (h > 0 && m > 0) return `${h} နာရီ ${m} မိနစ်`;
    if (h > 0) return `${h} နာရီ`;
    return `${m} မိနစ်`;
  }
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}
