import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Check,
  Eye,
  EyeOff,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { QURAN_PASSAGES, toArabicDigits } from '../data/content';
import { Language, TRANSLATIONS } from '../lib/i18n';
import { DailyState, QuranMode } from '../lib/storage';
import { ProgressRing } from './GeometricArt';

interface QuranSectionProps {
  lang: Language;
  mode: QuranMode;
  onModeChange: (mode: QuranMode) => void;
  activeSurahId: string;
  onSurahChange: (surahId: string) => void;
  bookmarkSurahId: string;
  onToggleBookmark: (surahId: string) => void;
  fontSize: number;
  onFontSizeChange: (nextSize: number) => void;
  dailyState: DailyState;
  onMarkReadingComplete: () => void;
  onToggleMemorized: (surahId: string) => void;
  onToggleReviewed: (surahId: string) => void;
}

export const QuranSection: React.FC<QuranSectionProps> = ({
  lang,
  mode,
  onModeChange,
  activeSurahId,
  onSurahChange,
  bookmarkSurahId,
  onToggleBookmark,
  fontSize,
  onFontSizeChange,
  dailyState,
  onMarkReadingComplete,
  onToggleMemorized,
  onToggleReviewed,
}) => {
  const [hideAyahs, setHideAyahs] = useState(false);
  const [revealedAyahs, setRevealedAyahs] = useState<number[]>([]);
  const [reviewReps, setReviewReps] = useState(0);

  const t = TRANSLATIONS[lang].quran;
  const surah = QURAN_PASSAGES.find((s) => s.id === activeSurahId) ?? QURAN_PASSAGES[0];
  const isBookmarked = bookmarkSurahId === surah.id;
  const isMemorized = dailyState.memorizedSurahs.includes(surah.id);
  const isReviewed = dailyState.reviewedSurahs.includes(surah.id);

  const modeOptions: { id: QuranMode; label: string; hint: string }[] = [
    { id: 'reading', label: t.modes.reading, hint: t.hints.reading },
    { id: 'memorization', label: t.modes.memorization, hint: t.hints.memorization },
    { id: 'review', label: t.modes.review, hint: t.hints.review },
  ];

  useEffect(() => {
    setRevealedAyahs([]);
    setHideAyahs(mode === 'memorization');
    setReviewReps(0);
  }, [activeSurahId, mode]);

  const toggleRevealAyah = (num: number) => {
    setRevealedAyahs((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const totalSurahs = QURAN_PASSAGES.length;
  const memorizedCount = dailyState.memorizedSurahs.length;
  const reviewedCount = dailyState.reviewedSurahs.length;
  const modeMeta = modeOptions.find((m) => m.id === mode) ?? modeOptions[0];
  const fmt = (n: number) => (lang === 'ar' ? toArabicDigits(n) : String(n));

  const handleReviewTap = () => {
    setReviewReps((prev) => {
      const next = Math.min(3, prev + 1);
      if (next === 3 && !isReviewed) {
        onToggleReviewed(surah.id);
      }
      return next;
    });
  };

  const bookmarkedSurah = QURAN_PASSAGES.find((s) => s.id === bookmarkSurahId) ?? QURAN_PASSAGES[0];

  return (
    <section id="quran" className="scroll-mt-24 py-12 lg:py-16 border-t border-[#DFDBD0]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-medium text-[#5B5E57] mb-2">{t.kicker}</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171917] text-balance">
            {t.title}
          </h2>
          <p className="text-sm text-[#5B5E57] mt-1.5">{modeMeta.hint}</p>
        </div>

        {/* Interactive segmented mode selector */}
        <div
          className="inline-flex items-center p-1 bg-[#EFEDE6] border border-[#DFDBD0] rounded-xl self-start md:self-auto"
          role="tablist"
          aria-label={t.kicker}
        >
          {modeOptions.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onModeChange(opt.id)}
                className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#144E3B] ${
                  active
                    ? 'bg-white text-[#144E3B] shadow-xs'
                    : 'text-[#5B5E57] hover:text-[#171917]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric editorial grid: 70% Mushaf card + 30% Progress rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-[#DFDBD0] rounded-2xl overflow-hidden">
          {/* Surah quick selector tabs */}
          <div className="px-5 py-3.5 border-b border-[#DFDBD0] flex items-center gap-2 overflow-x-auto bg-[#FBFBF8]">
            {QURAN_PASSAGES.map((item) => {
              const selected = item.id === surah.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSurahChange(item.id)}
                  className={`px-3 py-1.5 min-h-[36px] text-xs sm:text-sm rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#144E3B] text-white font-medium'
                      : 'text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6]'
                  }`}
                >
                  {lang === 'ar' ? item.name : item.nameEn}
                </button>
              );
            })}
          </div>

          {/* Mushaf Header & Controls */}
          <div className="px-5 sm:px-8 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#EFEDE6]">
            <div>
              <h3 className={`${lang === 'ar' ? 'font-quran text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} font-bold text-[#171917]`}>
                {lang === 'ar' ? surah.name : `${surah.nameEn} · ${surah.name}`}
              </h3>
              <p className="text-xs text-[#5B5E57] mt-1">
                {lang === 'ar'
                  ? `${surah.type} · ${surah.ayahCountLabel} · ${surah.juzLabel}`
                  : `${surah.typeEn} · ${surah.ayahCountLabelEn} · ${surah.juzLabelEn}`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {mode === 'memorization' && (
                <button
                  type="button"
                  onClick={() => {
                    setHideAyahs((prev) => !prev);
                    setRevealedAyahs([]);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#144E3B] bg-[#EFEDE6] hover:bg-[#E4E1D7] rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {hideAyahs ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>{hideAyahs ? t.showAll : t.hideAll}</span>
                </button>
              )}

              <div className="inline-flex items-center border border-[#DFDBD0] rounded-lg bg-[#FBFBF8]">
                <button
                  type="button"
                  onClick={() => onFontSizeChange(Math.max(22, fontSize - 2))}
                  aria-label={lang === 'ar' ? 'تصغير الخط' : 'Decrease font size'}
                  className="w-9 h-9 flex items-center justify-center text-[#5B5E57] hover:text-[#171917] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-px h-4 bg-[#DFDBD0]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onFontSizeChange(Math.min(34, fontSize + 2))}
                  aria-label={lang === 'ar' ? 'تكبير الخط' : 'Increase font size'}
                  className="w-9 h-9 flex items-center justify-center text-[#5B5E57] hover:text-[#171917] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(surah.id)}
                aria-label={isBookmarked ? t.bookmarked : t.bookmark}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-[#9A742B] bg-[#9A742B]/10 text-[#7A5B1D]'
                    : 'border-[#DFDBD0] text-[#5B5E57] hover:text-[#171917]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">{isBookmarked ? t.bookmarked : t.bookmark}</span>
              </button>
            </div>
          </div>

          {/* Quranic Verses Canvas (Always sacred Arabic RTL text) */}
          <div className="px-6 sm:px-10 py-8 sm:py-10 bg-white" dir="rtl">
            {surah.showBasmalah && (
              <p className="font-quran text-center text-2xl text-[#144E3B] mb-6 select-none">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            )}

            <div className="max-w-2xl mx-auto space-y-5 text-center">
              {surah.ayahs.map((ayah) => {
                const isHidden =
                  mode === 'memorization' && hideAyahs && !revealedAyahs.includes(ayah.number);

                return (
                  <div
                    key={ayah.number}
                    onClick={() => {
                      if (mode === 'memorization' && hideAyahs) {
                        toggleRevealAyah(ayah.number);
                      }
                    }}
                    role={mode === 'memorization' && hideAyahs ? 'button' : undefined}
                    tabIndex={mode === 'memorization' && hideAyahs ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (
                        mode === 'memorization' &&
                        hideAyahs &&
                        (e.key === 'Enter' || e.key === ' ')
                      ) {
                        e.preventDefault();
                        toggleRevealAyah(ayah.number);
                      }
                    }}
                    className={`rounded-xl px-3 py-2 transition-colors ${
                      mode === 'memorization' && hideAyahs
                        ? 'cursor-pointer hover:bg-[#F7F6F1]'
                        : ''
                    }`}
                  >
                    <p
                      className={`font-quran leading-[2.15] text-[#171917] transition-[filter,opacity] duration-200 ${
                        isHidden ? 'blur-md opacity-40 select-none' : ''
                      }`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {ayah.text}
                      <span className="inline-flex items-center justify-center mr-2.5 text-sm font-sans text-[#9A742B] tabular-nums align-middle">
                        ﴿{toArabicDigits(ayah.number)}﴾
                      </span>
                    </p>
                    {isHidden && (
                      <p className="text-xs text-[#5B5E57] mt-1" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                        {t.tapReveal} {fmt(ayah.number)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="px-5 sm:px-8 py-4 border-t border-[#EFEDE6] bg-[#FBFBF8] flex flex-wrap items-center justify-between gap-4">
            {mode === 'reading' && (
              <>
                <span className="text-xs text-[#5B5E57] tabular-nums">
                  {t.readingSessions}: {fmt(dailyState.readingSessionsCompleted)}
                </span>
                <button
                  type="button"
                  onClick={onMarkReadingComplete}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium bg-[#144E3B] text-white rounded-lg hover:bg-[#0E3A2C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{t.markRead}</span>
                </button>
              </>
            )}

            {mode === 'memorization' && (
              <>
                <span className="text-xs text-[#5B5E57]">
                  {isMemorized ? t.memDoneHint : t.memTodoHint}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleMemorized(surah.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isMemorized
                      ? 'bg-[#EFEDE6] text-[#144E3B] hover:bg-[#E4E1D7]'
                      : 'bg-[#144E3B] text-white hover:bg-[#0E3A2C]'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{isMemorized ? t.memUndo : t.memConfirm}</span>
                </button>
              </>
            )}

            {mode === 'review' && (
              <>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReviewTap}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] text-sm font-medium bg-[#EFEDE6] text-[#171917] hover:bg-[#E4E1D7] rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums"
                  >
                    <span>
                      {t.repeat} ({fmt(reviewReps)} / {fmt(3)})
                    </span>
                  </button>
                  {reviewReps > 0 && (
                    <button
                      type="button"
                      onClick={() => setReviewReps(0)}
                      aria-label={t.repeat}
                      className="p-2.5 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#5B5E57] hover:text-[#171917] rounded-lg cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleReviewed(surah.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isReviewed
                      ? 'bg-[#EFEDE6] text-[#144E3B] hover:bg-[#E4E1D7]'
                      : 'bg-[#144E3B] text-white hover:bg-[#0E3A2C]'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{isReviewed ? t.reviewDone : t.reviewConfirm}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Side Summary Rail */}
        <aside className="lg:col-span-4 space-y-6 lg:pt-2">
          <div className="pb-6 border-b border-[#DFDBD0]">
            <h3 className="text-base font-semibold text-[#171917] mb-1">{t.summaryTitle}</h3>
            <p className="text-xs text-[#5B5E57]">{t.summarySub}</p>
          </div>

          <div className="flex items-center gap-4 pb-6 border-b border-[#DFDBD0]">
            <ProgressRing
              progress={memorizedCount / totalSurahs}
              label={`${fmt(memorizedCount)}/${fmt(totalSurahs)}`}
            />
            <div>
              <p className="text-sm font-semibold text-[#171917]">{t.newMem}</p>
              <p className="text-xs text-[#5B5E57] mt-0.5 tabular-nums">
                {memorizedCount === 0
                  ? t.memEmpty
                  : `${fmt(memorizedCount)} ${t.completedOf} ${fmt(totalSurahs)} ${t.passages}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-6 border-b border-[#DFDBD0]">
            <ProgressRing
              progress={reviewedCount / totalSurahs}
              label={`${fmt(reviewedCount)}/${fmt(totalSurahs)}`}
            />
            <div>
              <p className="text-sm font-semibold text-[#171917]">{t.reviewMem}</p>
              <p className="text-xs text-[#5B5E57] mt-0.5 tabular-nums">
                {reviewedCount === 0
                  ? t.reviewEmpty
                  : `${fmt(reviewedCount)} ${t.completedOf} ${fmt(totalSurahs)} ${t.passages}`}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5B5E57]">{t.bookmarkLabel}</span>
              <button
                type="button"
                onClick={() => {
                  onSurahChange(bookmarkSurahId);
                  onModeChange('reading');
                }}
                className="font-semibold text-[#144E3B] hover:underline cursor-pointer"
              >
                {lang === 'ar' ? bookmarkedSurah.name : bookmarkedSurah.nameEn}
              </button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5B5E57]">{t.readingSessions}</span>
              <span className="font-semibold text-[#171917] tabular-nums">
                {fmt(dailyState.readingSessionsCompleted)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
