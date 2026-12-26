export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface CityConfig {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  lat: number;
  lng: number;
  utcOffset: number; // Standard UTC offset in hours
  fajrAngle: number;
  ishaAngle: number;
  ishaFixedMinutes?: number; // e.g., Umm al-Qura uses 90 mins after Maghrib
}

export const CITIES: CityConfig[] = [
  { id: 'makkah', name: 'مكة المكرمة', nameEn: 'Makkah', country: 'السعودية', lat: 21.4225, lng: 39.8262, utcOffset: 3, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMinutes: 90 },
  { id: 'madinah', name: 'المدينة المنورة', nameEn: 'Madinah', country: 'السعودية', lat: 24.4672, lng: 39.6111, utcOffset: 3, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMinutes: 90 },
  { id: 'riyadh', name: 'الرياض', nameEn: 'Riyadh', country: 'السعودية', lat: 24.7136, lng: 46.6753, utcOffset: 3, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMinutes: 90 },
  { id: 'jeddah', name: 'جدة', nameEn: 'Jeddah', country: 'السعودية', lat: 21.4858, lng: 39.1925, utcOffset: 3, fajrAngle: 18.5, ishaAngle: 0, ishaFixedMinutes: 90 },
  { id: 'cairo', name: 'القاهرة', nameEn: 'Cairo', country: 'مصر', lat: 30.0444, lng: 31.2357, utcOffset: 2, fajrAngle: 19.5, ishaAngle: 17.5 },
  { id: 'amman', name: 'عمّان', nameEn: 'Amman', country: 'الأردن', lat: 31.9454, lng: 35.9284, utcOffset: 3, fajrAngle: 18, ishaAngle: 17 },
  { id: 'baghdad', name: 'بغداد', nameEn: 'Baghdad', country: 'العراق', lat: 33.3152, lng: 44.3661, utcOffset: 3, fajrAngle: 18, ishaAngle: 17 },
  { id: 'dubai', name: 'دبي', nameEn: 'Dubai', country: 'الإمارات', lat: 25.2048, lng: 55.2708, utcOffset: 4, fajrAngle: 18.2, ishaAngle: 18.2 },
  { id: 'doha', name: 'الدوحة', nameEn: 'Doha', country: 'قطر', lat: 25.2854, lng: 51.531, utcOffset: 3, fajrAngle: 18, ishaAngle: 0, ishaFixedMinutes: 90 },
  { id: 'kuwait', name: 'الكويت', nameEn: 'Kuwait', country: 'الكويت', lat: 29.3759, lng: 47.9774, utcOffset: 3, fajrAngle: 18, ishaAngle: 17.5 },
  { id: 'casablanca', name: 'الدار البيضاء', nameEn: 'Casablanca', country: 'المغرب', lat: 33.5731, lng: -7.5898, utcOffset: 1, fajrAngle: 18, ishaAngle: 17 },
  { id: 'istanbul', name: 'إسطنبول', nameEn: 'Istanbul', country: 'تركيا', lat: 41.0082, lng: 28.9784, utcOffset: 3, fajrAngle: 18, ishaAngle: 17 },
];

export interface PrayerScheduleItem {
  id: PrayerId;
  name: string;
  timeMinutes: number; // minutes from midnight (0..1439)
  timeFormatted: string; // e.g., "04:52 ص"
  time24: string; // e.g., "04:52"
  date: Date;
}

export const PRAYER_LABELS: Record<PrayerId, string> = {
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

export const PRAYER_LABELS_EN: Record<PrayerId, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
};

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

function fixAngle(angle: number): number {
  let a = angle - 360 * Math.floor(angle / 360);
  return a < 0 ? a + 360 : a;
}

function fixHour(hour: number): number {
  let h = hour - 24 * Math.floor(hour / 24);
  return h < 0 ? h + 24 : h;
}

function julianDate(year: number, month: number, day: number): number {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const a = Math.floor(year / 100);
  const b = 2 - a + Math.floor(a / 4);
  return (
    Math.floor(365.25 * (year + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    day +
    b -
    1524.5
  );
}

function sunPosition(jd: number): { declination: number; equationOfTime: number } {
  const d = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const l = fixAngle(q + 1.915 * Math.sin(g * DEG) + 0.02 * Math.sin(2 * g * DEG));
  const e = 23.439 - 0.00000036 * d;

  const ra = Math.atan2(Math.cos(e * DEG) * Math.sin(l * DEG), Math.cos(l * DEG)) * RAD / 15;
  const declination = Math.asin(Math.sin(e * DEG) * Math.sin(l * DEG)) * RAD;
  const equationOfTime = q / 15 - fixHour(ra);

  return { declination, equationOfTime };
}

function computeHourAngle(angleDeg: number, latDeg: number, declDeg: number): number {
  const cosH =
    (-Math.sin(angleDeg * DEG) - Math.sin(latDeg * DEG) * Math.sin(declDeg * DEG)) /
    (Math.cos(latDeg * DEG) * Math.cos(declDeg * DEG));
  const clamped = Math.max(-1, Math.min(1, cosH));
  return (Math.acos(clamped) * RAD) / 15;
}

function computeAsrHourAngle(shadowFactor: number, latDeg: number, declDeg: number): number {
  const angle = -Math.atan(1 / (shadowFactor + Math.tan(Math.abs(latDeg - declDeg) * DEG))) * RAD;
  return computeHourAngle(angle, latDeg, declDeg);
}

export function formatMinutesArabic(totalMinutes: number): { timeFormatted: string; time24: string } {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  const period = h24 >= 12 ? 'م' : 'ص';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return {
    timeFormatted: `${pad(h12)}:${pad(m)} ${period}`,
    time24: `${pad(h24)}:${pad(m)}`,
  };
}

export function calculatePrayerSchedule(city: CityConfig, baseDate: Date = new Date()): PrayerScheduleItem[] {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth() + 1;
  const day = baseDate.getDate();

  const jd = julianDate(year, month, day) - city.lng / (15 * 24);
  const { declination, equationOfTime } = sunPosition(jd + 0.5);

  const dhuhrHour = fixHour(12 + city.utcOffset - city.lng / 15 - equationOfTime);
  const fajrHour = dhuhrHour - computeHourAngle(city.fajrAngle, city.lat, declination);
  const asrHour = dhuhrHour + computeAsrHourAngle(1, city.lat, declination);
  const maghribHour = dhuhrHour + computeHourAngle(0.833, city.lat, declination);
  const ishaHour = city.ishaFixedMinutes
    ? maghribHour + city.ishaFixedMinutes / 60
    : dhuhrHour + computeHourAngle(city.ishaAngle, city.lat, declination);

  const raw: { id: PrayerId; hours: number }[] = [
    { id: 'fajr', hours: fajrHour },
    { id: 'dhuhr', hours: dhuhrHour + 1 / 60 },
    { id: 'asr', hours: asrHour },
    { id: 'maghrib', hours: maghribHour },
    { id: 'isha', hours: ishaHour },
  ];

  return raw.map(({ id, hours }) => {
    const mins = ((Math.round(hours * 60) % 1440) + 1440) % 1440;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const date = new Date(year, month - 1, day, h, m, 0, 0);
    const { timeFormatted, time24 } = formatMinutesArabic(mins);
    return {
      id,
      name: PRAYER_LABELS[id],
      timeMinutes: mins,
      timeFormatted,
      time24,
      date,
    };
  });
}

export interface NextPrayerInfo {
  prayer: PrayerScheduleItem;
  remainingSeconds: number;
  countdownFormatted: string;
  isTomorrow: boolean;
}

export function getNextPrayer(schedule: PrayerScheduleItem[], now: Date = new Date()): NextPrayerInfo {
  const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  for (const item of schedule) {
    const itemSec = item.timeMinutes * 60;
    if (itemSec > nowSec) {
      const remaining = itemSec - nowSec;
      return {
        prayer: item,
        remainingSeconds: remaining,
        countdownFormatted: formatCountdown(remaining),
        isTomorrow: false,
      };
    }
  }

  // Next is tomorrow's Fajr
  const fajr = schedule[0];
  const remaining = 86400 - nowSec + fajr.timeMinutes * 60;
  return {
    prayer: fajr,
    remainingSeconds: remaining,
    countdownFormatted: formatCountdown(remaining),
    isTomorrow: true,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}
