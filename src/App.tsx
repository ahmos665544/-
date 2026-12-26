import { type ComponentType, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  Check,
  Globe,
  HelpCircle,
  MapPin,
  Moon,
  Square,
  Sun,
  Sunrise,
  Sunset,
  User,
  Volume2,
  X,
} from 'lucide-react';
import {
  ADHKAR_CATEGORIES,
  AdhkarCategory,
  DAILY_REFLECTION_VERSE,
  toArabicDigits,
} from './data/content';
import { GIFT_REWARDS, GiftReward } from './data/quiz';
import {
  AdhanSoundMode,
  playAdhanAudio,
  playTasbeehTick,
  stopAdhanAudio,
} from './lib/adhanAudio';
import { CatConfig } from './lib/catConfig';
import { getLocalizedGreeting, TRANSLATIONS } from './lib/i18n';
import {
  calculatePrayerSchedule,
  CITIES,
  getNextPrayer,
  PRAYER_LABELS_EN,
  PrayerId,
} from './lib/prayerTimes';
import {
  AdhkarCategoryId,
  AppPreferences,
  createEmptyDailyState,
  DailyState,
  getTodayKey,
  loadDailyState,
  loadPreferences,
  QuranMode,
  saveDailyState,
  savePreferences,
} from './lib/storage';
import { AdhkarModal } from './components/AdhkarModal';
import { CatGiftDelivery, GiftRevealModal } from './components/CatCompanion';
import { KhatamRosette } from './components/GeometricArt';
import { Header } from './components/Header';
import { OnboardingFlow } from './components/OnboardingFlow';
import { QuranSection } from './components/QuranSection';
import { QuizSection } from './components/QuizSection';

const ADHKAR_ICONS: Record<AdhkarCategoryId, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  morning: Sunrise,
  evening: Sunset,
  sleep: Moon,
  wake: Sun,
};

function formatLocalizedDates(now: Date, lang: 'ar' | 'en'): { hijri: string; gregorian: string } {
  let hijri = '';
  try {
    hijri = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-islamic' : 'en-US-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
  } catch {
    hijri = '';
  }

  let gregorian = '';
  try {
    gregorian = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
  } catch {
    gregorian = now.toLocaleDateString();
  }

  return { hijri, gregorian };
}

function formatPrayerTime(time24: string, lang: 'ar' | 'en'): string {
  const [hStr, mStr] = time24.split(':');
  const h24 = parseInt(hStr, 10);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const period = lang === 'ar' ? (h24 >= 12 ? 'م' : 'ص') : h24 >= 12 ? 'PM' : 'AM';
  return `${String(h12).padStart(2, '0')}:${mStr} ${period}`;
}

export default function App() {
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadPreferences());
  const [dailyState, setDailyState] = useState<DailyState>(() => loadDailyState());
  const [now, setNow] = useState<Date>(() => new Date());

  const [activeSection, setActiveSection] = useState<string>('home');
  const [quranMode, setQuranMode] = useState<QuranMode>('reading');
  const [activeSurahId, setActiveSurahId] = useState<string>(prefs.bookmarkSurahId || 'fatihah');
  const [openAdhkarId, setOpenAdhkarId] = useState<AdhkarCategoryId | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => !loadPreferences().hasCompletedOnboarding);

  const [adhanPlaying, setAdhanPlaying] = useState(false);
  const [adhanBanner, setAdhanBanner] = useState<{ prayerId: PrayerId; prayerName: string; isPreview: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Cat Gift Delivery & Reveal State
  const [pendingGift, setPendingGift] = useState<{ gift: GiftReward; questionId: string } | null>(null);
  const [revealedGift, setRevealedGift] = useState<GiftReward | null>(null);

  const dailyRef = useRef(dailyState);
  dailyRef.current = dailyState;
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  const lang = prefs.language;
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const fmt = (n: number) => (lang === 'ar' ? toArabicDigits(n) : String(n));

  // Sync HTML lang & dir whenever language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'سكينة — القرآن الكريم والأذان والأذكار'
        : 'Sakinah — Quran, Adhan & Adhkar';
  }, [lang, isRtl]);

  // Persist preferences & daily state
  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    saveDailyState(dailyState);
  }, [dailyState]);

  const currentCity = useMemo(
    () => CITIES.find((c) => c.id === prefs.cityId) ?? CITIES[0],
    [prefs.cityId]
  );

  const schedule = useMemo(
    () => calculatePrayerSchedule(currentCity, now),
    [currentCity, now.getFullYear(), now.getMonth(), now.getDate()]
  );

  const nextPrayerInfo = useMemo(() => getNextPrayer(schedule, now), [schedule, now]);
  const dates = useMemo(
    () => formatLocalizedDates(now, lang),
    [now.getFullYear(), now.getMonth(), now.getDate(), lang]
  );

  // Live clock + automatic Adhan trigger check
  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = new Date();
      setNow(current);

      const todayKey = getTodayKey();
      if (dailyRef.current.dateKey !== todayKey) {
        setDailyState(createEmptyDailyState());
      }

      const activePrefs = prefsRef.current;
      if (!activePrefs.adhanEnabled) return;

      const city = CITIES.find((c) => c.id === activePrefs.cityId) ?? CITIES[0];
      const todaysPrayers = calculatePrayerSchedule(city, current);
      const hh = String(current.getHours()).padStart(2, '0');
      const mm = String(current.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;

      const matched = todaysPrayers.find(
        (p) => p.time24 === currentHHMM && activePrefs.prayerAlerts[p.id]
      );

      if (matched) {
        const triggerKey = `${todayKey}_${city.id}_${matched.id}`;
        if (dailyRef.current.lastTriggeredPrayerKey !== triggerKey) {
          setDailyState((prev) => ({
            ...prev,
            lastTriggeredPrayerKey: triggerKey,
          }));
          setAdhanBanner({
            prayerId: matched.id,
            prayerName: matched.name,
            isPreview: false,
          });
          const started = playAdhanAudio(
            activePrefs.adhanSoundMode,
            activePrefs.adhanVolume,
            () => setAdhanPlaying(false)
          );
          if (started) setAdhanPlaying(true);
        }
      }
    }, 1000);

    return () => {
      window.clearInterval(timer);
      stopAdhanAudio();
    };
  }, []);

  // Scroll spy for header active link
  useEffect(() => {
    const ids = ['home', 'prayer', 'quran', 'adhkar', 'quiz'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleAdhanPreview = () => {
    if (adhanPlaying) {
      stopAdhanAudio();
      setAdhanPlaying(false);
      setAdhanBanner(null);
      return;
    }
    const started = playAdhanAudio(prefs.adhanSoundMode, prefs.adhanVolume, () => {
      setAdhanPlaying(false);
    });
    if (started) {
      setAdhanPlaying(true);
      setAdhanBanner({
        prayerId: nextPrayerInfo.prayer.id,
        prayerName: nextPrayerInfo.prayer.name,
        isPreview: true,
      });
    }
  };

  const handleTogglePrayerAlert = (prayerId: PrayerId) => {
    setPrefs((prev) => ({
      ...prev,
      prayerAlerts: {
        ...prev.prayerAlerts,
        [prayerId]: !prev.prayerAlerts[prayerId],
      },
    }));
  };

  const handleToggleBookmark = (surahId: string) => {
    setPrefs((prev) => ({
      ...prev,
      bookmarkSurahId: surahId,
    }));
  };

  const handleMarkReadingComplete = () => {
    setDailyState((prev) => ({
      ...prev,
      readingSessionsCompleted: prev.readingSessionsCompleted + 1,
    }));
  };

  const handleToggleMemorized = (surahId: string) => {
    setDailyState((prev) => {
      const exists = prev.memorizedSurahs.includes(surahId);
      return {
        ...prev,
        memorizedSurahs: exists
          ? prev.memorizedSurahs.filter((id) => id !== surahId)
          : [...prev.memorizedSurahs, surahId],
      };
    });
  };

  const handleToggleReviewed = (surahId: string) => {
    setDailyState((prev) => {
      const exists = prev.reviewedSurahs.includes(surahId);
      return {
        ...prev,
        reviewedSurahs: exists
          ? prev.reviewedSurahs.filter((id) => id !== surahId)
          : [...prev.reviewedSurahs, surahId],
      };
    });
  };

  const handleIncrementDhikr = (dhikrId: string, maxCount: number) => {
    if (prefs.tasbeehSoundEnabled) {
      playTasbeehTick();
    }
    setDailyState((prev) => {
      const current = prev.adhkarProgress[dhikrId] ?? 0;
      if (current >= maxCount) return prev;
      return {
        ...prev,
        adhkarProgress: {
          ...prev.adhkarProgress,
          [dhikrId]: current + 1,
        },
      };
    });
  };

  const handleResetAdhkarCategory = (category: AdhkarCategory) => {
    setDailyState((prev) => {
      const nextProgress = { ...prev.adhkarProgress };
      category.items.forEach((item) => {
        delete nextProgress[item.id];
      });
      return {
        ...prev,
        adhkarProgress: nextProgress,
      };
    });
  };

  const handleCorrectQuizAnswer = (questionId: string) => {
    if (!dailyState.answeredQuizIds.includes(questionId)) {
      setDailyState((prev) => ({
        ...prev,
        answeredQuizIds: [...prev.answeredQuizIds, questionId],
      }));
    }

    // Pick next gift reward cyclically so user gets fresh rewards!
    const nextGift = GIFT_REWARDS[prefs.unlockedGifts.length % GIFT_REWARDS.length];
    setPendingGift({ gift: nextGift, questionId });
  };

  const handleOpenPendingGift = () => {
    if (!pendingGift) return;
    const { gift, questionId } = pendingGift;
    setPendingGift(null);
    setRevealedGift(gift);

    setPrefs((prev) => {
      const alreadySaved = prev.unlockedGifts.some((g) => g.questionId === questionId);
      if (alreadySaved) return prev;
      return {
        ...prev,
        unlockedGifts: [
          {
            giftId: gift.id,
            questionId,
            unlockedAt: new Date().toISOString(),
          },
          ...prev.unlockedGifts,
        ],
      };
    });
  };

  const handleCompleteOnboarding = (profile: {
    name: string;
    email: string;
    catConfig: CatConfig;
  }) => {
    setPrefs((prev) => ({
      ...prev,
      userName: profile.name,
      userEmail: profile.email,
      catConfig: profile.catConfig,
      hasCompletedOnboarding: true,
    }));
    setShowOnboarding(false);
  };

  const handleResetToday = () => {
    setDailyState(createEmptyDailyState());
    setConfirmReset(false);
  };

  const activeAdhkarCategory = useMemo(
    () => ADHKAR_CATEGORIES.find((c) => c.id === openAdhkarId) ?? null,
    [openAdhkarId]
  );

  const greeting = getLocalizedGreeting(now.getHours(), lang, prefs.userName);
  const currentTimeFormatted = useMemo(() => {
    const h = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    const period = lang === 'ar' ? (h >= 12 ? 'م' : 'ص') : h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${String(h12).padStart(2, '0')}:${m} ${period}`;
  }, [now.getHours(), now.getMinutes(), lang]);

  const totalAdhkarDoneCount = useMemo(() => {
    let completed = 0;
    ADHKAR_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item) => {
        if ((dailyState.adhkarProgress[item.id] ?? 0) >= item.count) {
          completed += 1;
        }
      });
    });
    return completed;
  }, [dailyState.adhkarProgress]);

  const totalAdhkarItemsCount = useMemo(
    () => ADHKAR_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0),
    []
  );

  const getPrayerLabel = (id: PrayerId, arName: string) =>
    lang === 'ar' ? arName : PRAYER_LABELS_EN[id];

  const getCityLabel = (city: (typeof CITIES)[number]) =>
    lang === 'ar' ? city.name : city.nameEn;

  return (
    <div className="min-h-screen bg-[#F7F6F1] text-[#171917] pb-20 md:pb-0">
      <Header
        lang={lang}
        isAdhanPlaying={adhanPlaying}
        onToggleAdhanPreview={handleToggleAdhanPreview}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Live Adhan Banner */}
      {adhanBanner && (
        <div
          role="status"
          aria-live="polite"
          className="sticky top-16 z-20 bg-[#144E3B] text-white border-b border-[#0E3A2C]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm">
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>
                {adhanBanner.isPreview
                  ? `${t.prayer.bannerPreview} (${prefs.adhanSoundMode === 'hijaz' ? t.prayer.toneHijaz : t.prayer.toneChime})`
                  : `${t.prayer.bannerNow} ${getPrayerLabel(adhanBanner.prayerId, adhanBanner.prayerName)} ${t.prayer.bannerCityPrefix} ${getCityLabel(currentCity)}`}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {adhanPlaying && (
                <button
                  type="button"
                  onClick={() => {
                    stopAdhanAudio();
                    setAdhanPlaying(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/15 hover:bg-white/25 rounded-md whitespace-nowrap cursor-pointer"
                >
                  <Square className="w-3 h-3 fill-current" />
                  <span>{t.prayer.stop}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  stopAdhanAudio();
                  setAdhanPlaying(false);
                  setAdhanBanner(null);
                }}
                aria-label="Close alert"
                className="p-1.5 hover:bg-white/15 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quiet Utility Row below header: Language Switcher + Profile/Guide */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#5B5E57] tabular-nums">
            <span>{greeting}</span>
            {dates.hijri && (
              <>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{dates.hijri}</span>
              </>
            )}
            <span className="mx-2 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline">{dates.gregorian}</span>
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-[#DFDBD0] bg-white text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              <span>{prefs.userName || t.hero.signInOptional}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              aria-label={t.hero.guideBtn}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border border-[#DFDBD0] bg-white text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.hero.guideBtn}</span>
            </button>

            <div className="inline-flex items-center p-0.5 bg-[#EFEDE6] border border-[#DFDBD0] rounded-lg">
              <button
                type="button"
                onClick={() => setPrefs((prev) => ({ ...prev, language: 'ar' }))}
                className={`px-2.5 py-1 min-h-[32px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'ar' ? 'bg-white text-[#144E3B] shadow-2xs' : 'text-[#5B5E57] hover:text-[#171917]'
                }`}
              >
                عربي
              </button>
              <button
                type="button"
                onClick={() => setPrefs((prev) => ({ ...prev, language: 'en' }))}
                className={`inline-flex items-center gap-1 px-2.5 py-1 min-h-[32px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en' ? 'bg-white text-[#144E3B] shadow-2xs' : 'text-[#5B5E57] hover:text-[#171917]'
                }`}
              >
                <Globe className="w-3 h-3" />
                <span>EN</span>
              </button>
            </div>
          </div>
        </div>

        {/* HERO SECTION: Balanced 2-Column Editorial Split */}
        <section id="home" className="scroll-mt-20 pt-6 sm:pt-8 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Editorial Welcome & Verse Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-1">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#171917] leading-[1.28] text-balance">
                  {t.hero.headline}
                </h1>

                <p className="text-base text-[#5B5E57] leading-relaxed mt-4 max-w-xl">
                  {t.hero.subtitle}
                </p>

                {/* Primary & Secondary Hero Actions */}
                <div className="flex flex-wrap items-center gap-3 mt-7">
                  <button
                    type="button"
                    onClick={() => handleNavigate('quran')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold bg-[#144E3B] text-white rounded-xl hover:bg-[#0E3A2C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span>{t.hero.continueWird}</span>
                    <ForwardArrow className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('adhkar')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-medium text-[#171917] border border-[#DFDBD0] bg-white hover:bg-[#EFEDE6] rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums"
                  >
                    <span>
                      {t.hero.browseAdhkar} ({fmt(totalAdhkarDoneCount)}/{fmt(totalAdhkarItemsCount)})
                    </span>
                  </button>
                </div>
              </div>

              {/* Quiet Verse of Reflection framed by top hairline */}
              <div className="mt-10 pt-6 pb-2 border-t border-[#DFDBD0]">
                <p
                  dir="rtl"
                  className={`font-quran text-2xl sm:text-[1.75rem] text-[#144E3B] leading-relaxed ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  ﴿ {DAILY_REFLECTION_VERSE.text} ﴾
                </p>
                {lang === 'en' && (
                  <p className="text-sm text-[#5B5E57] mt-1.5 italic">
                    “{DAILY_REFLECTION_VERSE.translationEn}”
                  </p>
                )}
                <p className="text-xs text-[#5B5E57] mt-2">
                  {t.hero.verseLabel} · {lang === 'ar' ? DAILY_REFLECTION_VERSE.source : DAILY_REFLECTION_VERSE.sourceEn}
                </p>
              </div>
            </div>

            {/* Live Next Prayer & Adhan Sanctuary Panel */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-[#144E3B] text-white p-6 sm:p-8 flex flex-col justify-between">
              <KhatamRosette className={`absolute -bottom-14 w-64 h-64 text-white opacity-[0.07] pointer-events-none ${isRtl ? '-left-14' : '-right-14'}`} />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-white/75 tracking-wide">
                    {t.prayer.nextPrayer}{nextPrayerInfo.isTomorrow ? ` (${t.prayer.tomorrow})` : ''}
                  </span>
                  <span className="text-xs text-white/80 tabular-nums">
                    {t.prayer.now} {currentTimeFormatted}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className={`${lang === 'ar' ? 'font-quran text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'} font-bold text-white`}>
                    {getPrayerLabel(nextPrayerInfo.prayer.id, nextPrayerInfo.prayer.name)}
                  </h2>
                  <span className="text-lg sm:text-xl font-medium text-[#E8D5A8] tabular-nums whitespace-nowrap">
                    {formatPrayerTime(nextPrayerInfo.prayer.time24, lang)}
                  </span>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="text-xs text-white/75 mb-1.5">{t.prayer.remaining}</p>
                  <p className="text-3xl sm:text-4xl font-semibold tracking-wider tabular-nums text-white" dir="ltr">
                    {nextPrayerInfo.countdownFormatted}
                  </p>
                </div>
              </div>

              {/* Integrated Adhan Controls */}
              <div className="relative z-10 mt-7 pt-5 border-t border-white/15 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="city-select" className="inline-flex items-center gap-1.5 text-xs text-white/80 shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.prayer.city}</span>
                  </label>
                  <select
                    id="city-select"
                    value={prefs.cityId}
                    onChange={(e) => setPrefs((prev) => ({ ...prev, cityId: e.target.value }))}
                    className="bg-white/12 hover:bg-white/18 text-white text-xs sm:text-sm rounded-lg px-3 py-2 min-h-[38px] border border-white/15 outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5A8] cursor-pointer"
                  >
                    {CITIES.map((city) => (
                      <option key={city.id} value={city.id} className="text-[#171917] bg-white">
                        {getCityLabel(city)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-white/80 shrink-0">{t.prayer.tone}</span>
                  <div className="inline-flex items-center p-0.5 bg-white/10 rounded-lg border border-white/15">
                    {(
                      [
                        { id: 'hijaz', label: t.prayer.toneHijaz },
                        { id: 'chime', label: t.prayer.toneChime },
                      ] as { id: AdhanSoundMode; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPrefs((prev) => ({ ...prev, adhanSoundMode: opt.id }))}
                        className={`px-2.5 py-1 text-xs rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                          prefs.adhanSoundMode === opt.id
                            ? 'bg-white text-[#144E3B] font-semibold'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setPrefs((prev) => ({ ...prev, adhanEnabled: !prev.adhanEnabled }))}
                    className="inline-flex items-center gap-2 text-xs text-white/90 hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    {prefs.adhanEnabled ? (
                      <Bell className="w-4 h-4 text-[#E8D5A8]" />
                    ) : (
                      <BellOff className="w-4 h-4 text-white/55" />
                    )}
                    <span>{prefs.adhanEnabled ? t.prayer.enabled : t.prayer.disabled}</span>
                  </button>

                  <div className="flex items-center gap-2 flex-1 max-w-[140px]">
                    <Volume2 className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    <input
                      type="range"
                      min={0.1}
                      max={1}
                      step={0.05}
                      value={prefs.adhanVolume}
                      onChange={(e) =>
                        setPrefs((prev) => ({ ...prev, adhanVolume: parseFloat(e.target.value) }))
                      }
                      aria-label={t.prayer.tone}
                      className="w-full accent-[#E8D5A8] cursor-pointer"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleAdhanPreview}
                  className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-xl bg-white text-[#144E3B] hover:bg-[#F1EFE7] transition-colors cursor-pointer"
                >
                  {adhanPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>{t.prayer.stopTestBtn}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>{t.prayer.testBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* OPERATIONAL 5-PRAYER TIMES STRIP */}
        <section id="prayer" className="scroll-mt-24 pb-12">
          <div className="bg-white border border-[#DFDBD0] rounded-2xl overflow-hidden">
            <div className={`grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x ${isRtl ? 'sm:divide-x-reverse' : ''} divide-[#EFEDE6]`}>
              {schedule.map((item) => {
                const isNext = item.id === nextPrayerInfo.prayer.id && !nextPrayerInfo.isTomorrow;
                const alertOn = prefs.prayerAlerts[item.id];
                return (
                  <div
                    key={item.id}
                    className={`p-4 sm:p-5 flex flex-col items-center text-center transition-colors ${
                      isNext ? 'bg-[#144E3B]/[0.05]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#171917]">
                      <span>{getPrayerLabel(item.id, item.name)}</span>
                      {isNext && (
                        <span className="text-[11px] font-medium text-[#144E3B]">· {t.prayer.upcoming}</span>
                      )}
                    </div>

                    <p className="text-lg font-semibold text-[#171917] tabular-nums mt-2">
                      {formatPrayerTime(item.time24, lang)}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleTogglePrayerAlert(item.id)}
                      className={`mt-3 inline-flex items-center gap-1 px-2.5 py-1 min-h-[32px] text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        alertOn && prefs.adhanEnabled
                          ? 'text-[#144E3B] hover:bg-[#144E3B]/10'
                          : 'text-[#5B5E57] hover:bg-[#EFEDE6]'
                      }`}
                    >
                      {alertOn && prefs.adhanEnabled ? (
                        <>
                          <Bell className="w-3.5 h-3.5" />
                          <span>{t.prayer.alertOn}</span>
                        </>
                      ) : (
                        <>
                          <BellOff className="w-3.5 h-3.5" />
                          <span>{t.prayer.alertOff}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-[#5B5E57] mt-3">
            {t.prayer.calcNote} {getCityLabel(currentCity)} {t.prayer.calcNoteEnd}
          </p>
        </section>

        {/* QURAN WORKSPACE: Reading / Memorization / Review */}
        <QuranSection
          lang={lang}
          mode={quranMode}
          onModeChange={setQuranMode}
          activeSurahId={activeSurahId}
          onSurahChange={setActiveSurahId}
          bookmarkSurahId={prefs.bookmarkSurahId}
          onToggleBookmark={handleToggleBookmark}
          fontSize={prefs.quranFontSize}
          onFontSizeChange={(nextSize) => setPrefs((prev) => ({ ...prev, quranFontSize: nextSize }))}
          dailyState={dailyState}
          onMarkReadingComplete={handleMarkReadingComplete}
          onToggleMemorized={handleToggleMemorized}
          onToggleReviewed={handleToggleReviewed}
        />

        {/* FOUR ADHKAR COLLECTIONS GRID */}
        <section id="adhkar" className="scroll-mt-24 py-12 lg:py-16 border-t border-[#DFDBD0]">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#5B5E57] mb-2">{t.adhkar.kicker}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171917] text-balance">
              {t.adhkar.title}
            </h2>
            <p className="text-sm text-[#5B5E57] mt-1.5">{t.adhkar.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ADHKAR_CATEGORIES.map((category) => {
              const Icon = ADHKAR_ICONS[category.id];
              const doneItems = category.items.filter(
                (item) => (dailyState.adhkarProgress[item.id] ?? 0) >= item.count
              ).length;
              const totalItems = category.items.length;
              const pct = totalItems > 0 ? (doneItems / totalItems) * 100 : 0;
              const isComplete = doneItems === totalItems;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setOpenAdhkarId(category.id)}
                  className={`group ${isRtl ? 'text-right' : 'text-left'} p-6 bg-white border border-[#DFDBD0] hover:border-[#144E3B]/50 rounded-2xl transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E3B]`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#EFEDE6] text-[#144E3B] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5B5E57] tabular-nums">
                        {isComplete ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#144E3B]" />
                            <span className="text-[#144E3B]">{t.adhkar.completedToday}</span>
                          </>
                        ) : (
                          <span>
                            {fmt(doneItems)} / {fmt(totalItems)}
                          </span>
                        )}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#171917] mt-5">
                      {lang === 'ar' ? category.title : category.titleEn}
                    </h3>
                    <p className="text-sm text-[#5B5E57] mt-1.5 leading-relaxed">
                      {lang === 'ar' ? category.subtitle : category.subtitleEn}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="h-[3px] w-full bg-[#EFEDE6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#144E3B] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-[#5B5E57]">
                        {lang === 'ar' ? category.timeHint : category.timeHintEn}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#144E3B] group-hover:gap-2 transition-all">
                        <span>{t.adhkar.open}</span>
                        <ForwardArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* DAILY RELIGIOUS QUIZ & CAT GIFTS */}
        <QuizSection
          lang={lang}
          catConfig={prefs.catConfig}
          answeredQuizIds={dailyState.answeredQuizIds}
          unlockedGifts={prefs.unlockedGifts}
          onCorrectAnswer={handleCorrectQuizAnswer}
          onSelectSavedGift={(gift) => setRevealedGift(gift)}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DFDBD0] bg-[#F7F6F1] mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-[#5B5E57] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-quran text-base font-bold text-[#144E3B]">{t.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.local}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setShowOnboarding(true)}
              className="text-xs text-[#5B5E57] hover:text-[#171917] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {t.footer.showGuide}
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#5B5E57]">{t.footer.resetConfirm}</span>
                <button
                  type="button"
                  onClick={handleResetToday}
                  className="px-3 py-1.5 rounded-lg bg-[#9A742B] text-white font-medium hover:bg-[#826122] cursor-pointer"
                >
                  {t.footer.confirm}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg border border-[#DFDBD0] text-[#5B5E57] hover:text-[#171917] cursor-pointer"
                >
                  {t.footer.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs text-[#5B5E57] hover:text-[#171917] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {t.footer.resetBtn}
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Distraction-Free Adhkar Reader Modal */}
      <AdhkarModal
        lang={lang}
        category={activeAdhkarCategory}
        progress={dailyState.adhkarProgress}
        tasbeehSoundEnabled={prefs.tasbeehSoundEnabled}
        onToggleTasbeehSound={() =>
          setPrefs((prev) => ({ ...prev, tasbeehSoundEnabled: !prev.tasbeehSoundEnabled }))
        }
        onIncrement={handleIncrementDhikr}
        onResetCategory={handleResetAdhkarCategory}
        onClose={() => setOpenAdhkarId(null)}
      />

      {/* First-Time Corner Cat Welcome + Cat Customizer + Optional Sign-In + Instructions Flow */}
      <OnboardingFlow
        visible={showOnboarding}
        initialName={prefs.userName}
        initialEmail={prefs.userEmail}
        initialCatConfig={prefs.catConfig}
        language={lang}
        onLanguageChange={(nextLang) => setPrefs((prev) => ({ ...prev, language: nextLang }))}
        onComplete={handleCompleteOnboarding}
      />

      {/* Animated Cat Gift Delivery Overlay (triggers on correct quiz answer) */}
      <CatGiftDelivery
        visible={Boolean(pendingGift)}
        lang={lang}
        catConfig={prefs.catConfig}
        onOpenGift={handleOpenPendingGift}
      />

      {/* Gift Reveal Modal (when user taps the gift box or any saved gift) */}
      <GiftRevealModal
        gift={revealedGift}
        lang={lang}
        onClose={() => setRevealedGift(null)}
      />
    </div>
  );
}
