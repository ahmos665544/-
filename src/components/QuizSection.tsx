import React, { useState } from 'react';
import { Check, Gift, RefreshCw, XCircle } from 'lucide-react';
import { toArabicDigits } from '../data/content';
import {
  DAILY_QUIZ_QUESTIONS,
  getTodayQuizIndex,
  GIFT_REWARDS,
  GiftReward,
} from '../data/quiz';
import { CatConfig, DEFAULT_CAT_CONFIG } from '../lib/catConfig';
import { Language, TRANSLATIONS } from '../lib/i18n';
import { UnlockedGiftRecord } from '../lib/storage';
import { GiftBadgeIcon, SvgCat } from './CatCompanion';

interface QuizSectionProps {
  lang: Language;
  catConfig?: CatConfig;
  answeredQuizIds: string[];
  unlockedGifts: UnlockedGiftRecord[];
  onCorrectAnswer: (questionId: string) => void;
  onSelectSavedGift: (gift: GiftReward) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  lang,
  catConfig = DEFAULT_CAT_CONFIG,
  answeredQuizIds,
  unlockedGifts,
  onCorrectAnswer,
  onSelectSavedGift,
}) => {
  const todayIdx = getTodayQuizIndex();
  const [questionIdx, setQuestionIdx] = useState(todayIdx);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const t = TRANSLATIONS[lang].quiz;
  const question = DAILY_QUIZ_QUESTIONS[questionIdx];
  const isToday = questionIdx === todayIdx;
  const alreadySolved = answeredQuizIds.includes(question.id);

  const promptText = lang === 'ar' ? question.questionAr : question.questionEn;
  const options = lang === 'ar' ? question.optionsAr : question.optionsEn;
  const explanation = lang === 'ar' ? question.explanationAr : question.explanationEn;

  const isCorrectSelection = selectedIdx === question.correctIndex;
  const isWrongSelection = selectedIdx !== null && selectedIdx !== question.correctIndex;

  const handleChooseOption = (idx: number) => {
    if (alreadySolved) return;
    setSelectedIdx(idx);
    if (idx === question.correctIndex) {
      onCorrectAnswer(question.id);
    }
  };

  const handleNextQuestion = () => {
    setSelectedIdx(null);
    setQuestionIdx((prev) => (prev + 1) % DAILY_QUIZ_QUESTIONS.length);
  };

  const handleBackToToday = () => {
    setSelectedIdx(null);
    setQuestionIdx(todayIdx);
  };

  const formatNum = (n: number) => (lang === 'ar' ? toArabicDigits(n) : String(n));

  return (
    <section id="quiz" className="scroll-mt-24 py-12 lg:py-16 border-t border-[#DFDBD0]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#5B5E57] mb-2">{t.kicker}</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171917] text-balance">
            {t.title}
          </h2>
          <p className="text-sm text-[#5B5E57] mt-1.5 max-w-2xl">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isToday && (
            <button
              type="button"
              onClick={handleBackToToday}
              className="px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg border border-[#DFDBD0] bg-white text-[#171917] hover:bg-[#EFEDE6] cursor-pointer whitespace-nowrap"
            >
              {t.todayQuestion}
            </button>
          )}
          <button
            type="button"
            onClick={handleNextQuestion}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg bg-[#EFEDE6] text-[#171917] hover:bg-[#E4E1D7] cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t.nextQuestion}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Daily Question Card */}
        <div className="lg:col-span-8 bg-white border border-[#DFDBD0] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 mb-4 text-xs text-[#5B5E57]">
            <span>{isToday ? t.questionLabel : t.practiceLabel}</span>
            <span className="tabular-nums">
              {formatNum(questionIdx + 1)} / {formatNum(DAILY_QUIZ_QUESTIONS.length)}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[#171917] leading-snug mb-6">
            {promptText}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt, idx) => {
              const chosen = selectedIdx === idx;
              const isAnswer = idx === question.correctIndex;
              let stateClass =
                'bg-[#FBFBF8] border-[#DFDBD0] text-[#171917] hover:border-[#144E3B]/50 hover:bg-[#F3F1EA]';

              if (alreadySolved && isAnswer) {
                stateClass = 'bg-[#144E3B] border-[#144E3B] text-white';
              } else if (chosen && isAnswer) {
                stateClass = 'bg-[#144E3B] border-[#144E3B] text-white';
              } else if (chosen && !isAnswer) {
                stateClass = 'bg-[#9A742B]/12 border-[#9A742B] text-[#6B4E14]';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChooseOption(idx)}
                  disabled={alreadySolved}
                  className={`px-4 py-3.5 min-h-[52px] rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors duration-150 ${stateClass} ${
                    alreadySolved ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className={lang === 'ar' ? 'text-right' : 'text-left'}>{opt}</span>
                  {(alreadySolved && isAnswer) || (chosen && isAnswer) ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : chosen && !isAnswer ? (
                    <XCircle className="w-4 h-4 shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Feedback message */}
          {(alreadySolved || isCorrectSelection) && (
            <div className="mt-6 p-4 rounded-xl bg-[#144E3B]/[0.06] border border-[#144E3B]/20">
              <p className="text-sm font-semibold text-[#144E3B]">{t.correctTitle}</p>
              <p className="text-xs text-[#171917]/80 mt-1.5 leading-relaxed">
                {t.sourcePrefix} {explanation}
              </p>
              {isCorrectSelection && (
                <p className="text-xs font-medium text-[#9A742B] mt-2">{t.correctGiftHint}</p>
              )}
            </div>
          )}

          {isWrongSelection && !alreadySolved && (
            <div className="mt-6 p-4 rounded-xl bg-[#9A742B]/[0.08] border border-[#9A742B]/25">
              <p className="text-sm font-medium text-[#6B4E14]">{t.wrongTitle}</p>
            </div>
          )}
        </div>

        {/* Unlocked Gifts Shelf */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-white border border-[#DFDBD0] flex items-center gap-3">
            <SvgCat
              className="w-12 h-12 shrink-0"
              colorId={catConfig.colorId}
              styleId={catConfig.styleId}
              happy={unlockedGifts.length > 0}
            />
            <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
              <p className="text-sm font-bold text-[#171917]">
                {catConfig.name.trim() || (lang === 'ar' ? 'رفيقك القط' : 'Your Cat')}
              </p>
              <p className="text-xs text-[#5B5E57]">
                {lang === 'ar' ? 'يجلب لك الهدايا عند الإجابة الصحيحة' : 'Brings gifts for correct answers'}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-[#DFDBD0]">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#9A742B]" />
              <h3 className="text-base font-semibold text-[#171917]">{t.giftsShelfTitle}</h3>
            </div>
            <span className="text-xs text-[#5B5E57] tabular-nums">
              {formatNum(unlockedGifts.length)} {t.giftsCount}
            </span>
          </div>

          {unlockedGifts.length === 0 ? (
            <p className="text-sm text-[#5B5E57] leading-relaxed py-2">
              {t.giftsShelfEmpty}
            </p>
          ) : (
            <div className="space-y-2.5">
              {unlockedGifts.slice(0, 5).map((rec, idx) => {
                const gift = GIFT_REWARDS.find((g) => g.id === rec.giftId);
                if (!gift) return null;
                return (
                  <button
                    key={`${rec.giftId}-${rec.questionId}-${idx}`}
                    type="button"
                    onClick={() => onSelectSavedGift(gift)}
                    className="w-full p-3.5 rounded-xl bg-white border border-[#DFDBD0] hover:border-[#144E3B]/45 flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#144E3B]/10 text-[#144E3B] flex items-center justify-center shrink-0">
                      <GiftBadgeIcon type={gift.badgeType} className="w-5 h-5" />
                    </div>
                    <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                      <p className="text-sm font-semibold text-[#171917]">
                        {lang === 'ar' ? gift.titleAr : gift.titleEn}
                      </p>
                      <p className="text-xs text-[#5B5E57]">
                        {lang === 'ar' ? gift.subtitleAr : gift.subtitleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
};
