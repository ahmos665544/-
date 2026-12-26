import React, { useEffect } from 'react';
import { Check, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { AdhkarCategory, toArabicDigits } from '../data/content';
import { Language, TRANSLATIONS } from '../lib/i18n';

interface AdhkarModalProps {
  lang: Language;
  category: AdhkarCategory | null;
  progress: Record<string, number>;
  tasbeehSoundEnabled: boolean;
  onToggleTasbeehSound: () => void;
  onIncrement: (dhikrId: string, maxCount: number) => void;
  onResetCategory: (category: AdhkarCategory) => void;
  onClose: () => void;
}

export const AdhkarModal: React.FC<AdhkarModalProps> = ({
  lang,
  category,
  progress,
  tasbeehSoundEnabled,
  onToggleTasbeehSound,
  onIncrement,
  onResetCategory,
  onClose,
}) => {
  useEffect(() => {
    if (!category) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [category, onClose]);

  if (!category) return null;

  const t = TRANSLATIONS[lang].adhkar;
  const fmt = (n: number) => (lang === 'ar' ? toArabicDigits(n) : String(n));
  const completedCount = category.items.filter(
    (item) => (progress[item.id] ?? 0) >= item.count
  ).length;
  const allDone = completedCount === category.items.length;
  const title = lang === 'ar' ? category.title : category.titleEn;
  const timeHint = lang === 'ar' ? category.timeHint : category.timeHintEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#171917]/50 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="adhkar-modal-title"
    >
      <div
        className="w-full sm:max-w-2xl max-h-[88vh] bg-[#F7F6F1] border border-[#DFDBD0] rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab affordance */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#DFDBD0]" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-6 py-5 border-b border-[#DFDBD0] bg-white flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#5B5E57] mb-1 tabular-nums">
              {timeHint} · {fmt(completedCount)} / {fmt(category.items.length)}
            </p>
            <h2 id="adhkar-modal-title" className="text-xl sm:text-2xl font-bold text-[#171917]">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTasbeehSound}
              aria-label={tasbeehSoundEnabled ? 'Mute counter' : 'Unmute counter'}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer"
            >
              {tasbeehSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onResetCategory(category)}
              aria-label={t.reset}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thin progress line */}
        <div className="h-[3px] w-full bg-[#EFEDE6]">
          <div
            className="h-full bg-[#144E3B] transition-all duration-300"
            style={{ width: `${(completedCount / category.items.length) * 100}%` }}
          />
        </div>

        {/* Scrollable Dhikr items */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {allDone && (
            <div className="p-4 rounded-xl bg-[#144E3B] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Check className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">
                  {t.doneMsg} {title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onResetCategory(category)}
                className="text-xs underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.reset}
              </button>
            </div>
          )}

          {category.items.map((item) => {
            const current = progress[item.id] ?? 0;
            const done = current >= item.count;
            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!done) onIncrement(item.id, item.count);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (!done && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onIncrement(item.id, item.count);
                  }
                }}
                className={`p-5 rounded-xl border transition-colors duration-150 ${
                  done
                    ? 'bg-[#EFEDE6]/60 border-[#DFDBD0] cursor-default'
                    : 'bg-white border-[#DFDBD0] hover:border-[#144E3B]/45 cursor-pointer active:scale-[0.995]'
                }`}
              >
                <p
                  dir="rtl"
                  className={`font-quran text-xl sm:text-[1.4rem] leading-[2] text-right ${
                    done ? 'text-[#5B5E57]' : 'text-[#171917]'
                  }`}
                >
                  {item.text}
                </p>

                <div className="mt-4 pt-3 border-t border-[#EFEDE6] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#5B5E57]">
                    {lang === 'ar' ? (item.virtue ?? t.tapToCount) : t.tapToCount}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg tabular-nums whitespace-nowrap shrink-0 ${
                      done
                        ? 'bg-[#144E3B]/10 text-[#144E3B]'
                        : 'bg-[#144E3B] text-white'
                    }`}
                  >
                    {done ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.doneBtn}</span>
                      </>
                    ) : (
                      <span>
                        {fmt(current)} / {fmt(item.count)}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
