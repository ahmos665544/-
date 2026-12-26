import { AdhanSoundMode } from './adhanAudio';
import { CatConfig, DEFAULT_CAT_CONFIG } from './catConfig';
import { Language } from './i18n';
import { PrayerId } from './prayerTimes';

export type QuranMode = 'reading' | 'memorization' | 'review';
export type AdhkarCategoryId = 'morning' | 'evening' | 'sleep' | 'wake';

export interface UnlockedGiftRecord {
  giftId: string;
  questionId: string;
  unlockedAt: string;
}

export interface DailyState {
  dateKey: string;
  adhkarProgress: Record<string, number>; // dhikrId -> current count
  reviewedSurahs: string[];
  memorizedSurahs: string[];
  readingSessionsCompleted: number;
  lastTriggeredPrayerKey: string;
  answeredQuizIds: string[];
}

export interface AppPreferences {
  language: Language;
  userName: string;
  userEmail: string;
  hasCompletedOnboarding: boolean;
  catConfig: CatConfig;
  unlockedGifts: UnlockedGiftRecord[];
  cityId: string;
  adhanEnabled: boolean;
  adhanSoundMode: AdhanSoundMode;
  adhanVolume: number;
  prayerAlerts: Record<PrayerId, boolean>;
  bookmarkSurahId: string;
  quranFontSize: number; // px (22..34)
  tasbeehSoundEnabled: boolean;
}

const PREFS_KEY = 'sakinah_prefs_v1';
const DAILY_KEY = 'sakinah_daily_v1';

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_PREFS: AppPreferences = {
  language: 'ar',
  userName: '',
  userEmail: '',
  hasCompletedOnboarding: false,
  catConfig: DEFAULT_CAT_CONFIG,
  unlockedGifts: [],
  cityId: 'makkah',
  adhanEnabled: true,
  adhanSoundMode: 'hijaz',
  adhanVolume: 0.75,
  prayerAlerts: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true,
  },
  bookmarkSurahId: 'fatihah',
  quranFontSize: 26,
  tasbeehSoundEnabled: true,
};

export function createEmptyDailyState(): DailyState {
  return {
    dateKey: getTodayKey(),
    adhkarProgress: {},
    reviewedSurahs: [],
    memorizedSurahs: [],
    readingSessionsCompleted: 0,
    lastTriggeredPrayerKey: '',
    answeredQuizIds: [],
  };
}

export function loadPreferences(): AppPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<AppPreferences>;
    return {
      ...DEFAULT_PREFS,
      ...parsed,
      prayerAlerts: {
        ...DEFAULT_PREFS.prayerAlerts,
        ...(parsed.prayerAlerts ?? {}),
      },
      catConfig: {
        ...DEFAULT_CAT_CONFIG,
        ...(parsed.catConfig ?? {}),
      },
      unlockedGifts: Array.isArray(parsed.unlockedGifts) ? parsed.unlockedGifts : [],
      language: parsed.language === 'en' ? 'en' : 'ar',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: AppPreferences): void {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDailyState(): DailyState {
  try {
    const raw = window.localStorage.getItem(DAILY_KEY);
    if (!raw) return createEmptyDailyState();
    const parsed = JSON.parse(raw) as Partial<DailyState>;
    if (parsed.dateKey !== getTodayKey()) {
      return createEmptyDailyState();
    }
    return {
      ...createEmptyDailyState(),
      ...parsed,
      adhkarProgress: parsed.adhkarProgress ?? {},
      reviewedSurahs: Array.isArray(parsed.reviewedSurahs) ? parsed.reviewedSurahs : [],
      memorizedSurahs: Array.isArray(parsed.memorizedSurahs) ? parsed.memorizedSurahs : [],
      answeredQuizIds: Array.isArray(parsed.answeredQuizIds) ? parsed.answeredQuizIds : [],
    };
  } catch {
    return createEmptyDailyState();
  }
}

export function saveDailyState(state: DailyState): void {
  try {
    window.localStorage.setItem(DAILY_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
