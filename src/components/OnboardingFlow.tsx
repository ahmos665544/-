import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Gift, Globe, MoonStar } from 'lucide-react';
import { CAT_COLORS, CAT_STYLES, CatConfig } from '../lib/catConfig';
import { Language, TRANSLATIONS } from '../lib/i18n';
import { SvgCat } from './CatCompanion';

interface OnboardingFlowProps {
  visible: boolean;
  initialName: string;
  initialEmail: string;
  initialCatConfig: CatConfig;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onComplete: (profile: { name: string; email: string; catConfig: CatConfig }) => void;
}

const GUIDE_ICONS = [BookOpen, Clock, MoonStar, Gift];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  visible,
  initialName,
  initialEmail,
  initialCatConfig,
  language,
  onLanguageChange,
  onComplete,
}) => {
  const [step, setStep] = useState<'welcome' | 'customize' | 'signin' | 'guide'>('welcome');
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [catConfig, setCatConfig] = useState<CatConfig>(initialCatConfig);

  if (!visible) return null;

  const t = TRANSLATIONS[language].onboarding;
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const activeColor = CAT_COLORS.find((c) => c.id === catConfig.colorId) ?? CAT_COLORS[0];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('guide');
  };

  const handleFinish = () => {
    onComplete({
      name: name.trim(),
      email: email.trim(),
      catConfig: {
        ...catConfig,
        name: catConfig.name.trim(),
      },
    });
    setStep('welcome');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F7F6F1]/96 backdrop-blur-sm flex flex-col items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Language Switcher inside Onboarding */}
      <div className="fixed top-4 inset-x-4 flex items-center justify-between max-w-4xl mx-auto z-10">
        <span className="font-quran text-2xl font-bold text-[#144E3B]">
          {TRANSLATIONS[language].brand}
        </span>

        <button
          type="button"
          onClick={() => onLanguageChange(language === 'ar' ? 'en' : 'ar')}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg border border-[#DFDBD0] bg-white text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer"
        >
          <Globe className="w-4 h-4 text-[#144E3B]" />
          <span>{language === 'ar' ? 'English' : 'العربية'}</span>
        </button>
      </div>

      {/* STEP 1: Welcome Cat peeking from the corner waving its paw */}
      {step === 'welcome' && (
        <div className="w-full max-w-lg text-center py-12">
          <p className="text-xs font-medium text-[#5B5E57] mb-3">
            {language === 'ar' ? 'أهلاً بك في سكينة' : 'Welcome to Sakinah'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#171917] leading-snug text-balance">
            {t.catGreeting}
          </h1>
          <p className="text-sm sm:text-base text-[#5B5E57] mt-4 max-w-md mx-auto leading-relaxed">
            {language === 'ar'
              ? 'رفيقك للقرآن الكريم، مواقيت الصلاة والأذان، الأذكار اليومية، والأسئلة الدينية.'
              : 'Your companion for the Holy Quran, prayer times & Adhan, daily Adhkar, and Islamic quizzes.'}
          </p>

          <button
            type="button"
            onClick={() => setStep('customize')}
            className="mt-8 inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] text-sm font-semibold rounded-xl bg-[#144E3B] text-white hover:bg-[#0E3A2C] transition-colors cursor-pointer"
          >
            <span>{t.startBtn}</span>
            <ForwardArrow className="w-4 h-4" />
          </button>

          {/* Corner Waving Cat with speech bubble */}
          <div
            className={`fixed bottom-0 z-20 flex flex-col items-center animate-cat-peek pointer-events-none ${
              isRtl ? 'left-3 sm:left-10' : 'right-3 sm:right-10'
            }`}
          >
            <div className="animate-speech-pop mb-1 px-4 py-2 rounded-2xl bg-white border border-[#DFDBD0] shadow-sm text-xs sm:text-sm font-semibold text-[#144E3B] whitespace-nowrap">
              {t.catGreeting}
            </div>
            <SvgCat
              className="w-32 h-32 sm:w-40 sm:h-40 -mb-4"
              waving
              colorId={catConfig.colorId}
              styleId={catConfig.styleId}
            />
          </div>
        </div>
      )}

      {/* STEP 2: Customize Cat Companion (Color, Shape/Style & Name) */}
      {step === 'customize' && (
        <div className="w-full max-w-2xl bg-white border border-[#DFDBD0] rounded-2xl p-6 sm:p-8 my-auto mt-16 sm:mt-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Live Preview Column */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F7F6F1] border border-[#EFEDE6]">
              <SvgCat
                className="w-36 h-36 sm:w-44 sm:h-44"
                waving
                happy
                colorId={catConfig.colorId}
                styleId={catConfig.styleId}
              />
              <p className="mt-2 text-base font-bold text-[#144E3B] text-center truncate max-w-full">
                {catConfig.name.trim() || (language === 'ar' ? 'رفيقك القط' : 'Your Cat')}
              </p>
              <p className="text-xs text-[#5B5E57] mt-0.5">
                {language === 'ar' ? activeColor.labelAr : activeColor.labelEn}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {language === 'ar'
                  ? CAT_STYLES.find((s) => s.id === catConfig.styleId)?.labelAr
                  : CAT_STYLES.find((s) => s.id === catConfig.styleId)?.labelEn}
              </p>
            </div>

            {/* Customization Controls Column */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#171917]">{t.catCustomTitle}</h2>
                <p className="text-xs text-[#5B5E57] mt-1 leading-relaxed">{t.catCustomSubtitle}</p>
              </div>

              {/* Name Input */}
              <div>
                <label htmlFor="cat-name-input" className="block text-xs font-medium text-[#171917] mb-1.5">
                  {t.catNameLabel}
                </label>
                <input
                  id="cat-name-input"
                  type="text"
                  value={catConfig.name}
                  onChange={(e) => setCatConfig((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder={t.catNamePlaceholder}
                  maxLength={24}
                  className="w-full px-4 py-2.5 min-h-[42px] text-sm rounded-xl border border-[#DFDBD0] bg-[#FBFBF8] text-[#171917] focus:outline-none focus:border-[#144E3B]"
                />
              </div>

              {/* Coat Color Swatches */}
              <div>
                <p className="text-xs font-medium text-[#171917] mb-2">
                  {t.catColorLabel}:{' '}
                  <span className="font-normal text-[#5B5E57]">
                    {language === 'ar' ? activeColor.labelAr : activeColor.labelEn}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {CAT_COLORS.map((color) => {
                    const selected = catConfig.colorId === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setCatConfig((prev) => ({ ...prev, colorId: color.id }))}
                        aria-label={language === 'ar' ? color.labelAr : color.labelEn}
                        aria-pressed={selected}
                        className={`relative w-10 h-10 rounded-full border-2 flex items-center justify-center transition-transform cursor-pointer ${
                          selected
                            ? 'border-[#144E3B] scale-110 ring-2 ring-[#144E3B]/20'
                            : 'border-[#DFDBD0] hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.swatch }}
                      >
                        {selected && (
                          <Check className={`w-4 h-4 ${color.id === 'cream' ? 'text-[#171917]' : 'text-white'}`} strokeWidth={2.5} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cat Shape / Style Selector */}
              <div>
                <p className="text-xs font-medium text-[#171917] mb-2">{t.catStyleLabel}</p>
                <div className="grid grid-cols-4 gap-2">
                  {CAT_STYLES.map((styleOpt) => {
                    const selected = catConfig.styleId === styleOpt.id;
                    return (
                      <button
                        key={styleOpt.id}
                        type="button"
                        onClick={() => setCatConfig((prev) => ({ ...prev, styleId: styleOpt.id }))}
                        aria-pressed={selected}
                        className={`flex flex-col items-center p-2 rounded-xl border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#144E3B] bg-[#144E3B]/[0.06] text-[#144E3B]'
                            : 'border-[#DFDBD0] bg-[#FBFBF8] text-[#5B5E57] hover:border-[#144E3B]/40'
                        }`}
                      >
                        <SvgCat
                          className="w-11 h-11"
                          colorId={catConfig.colorId}
                          styleId={styleOpt.id}
                        />
                        <span className="text-[11px] font-medium mt-1 whitespace-nowrap">
                          {language === 'ar' ? styleOpt.labelAr : styleOpt.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 mt-7 pt-5 border-t border-[#EFEDE6]">
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#5B5E57] hover:text-[#171917] cursor-pointer"
            >
              {t.prevBtn}
            </button>
            <button
              type="button"
              onClick={() => setStep('signin')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-xl bg-[#144E3B] text-white hover:bg-[#0E3A2C] transition-colors cursor-pointer"
            >
              <span>{t.catNextBtn}</span>
              <ForwardArrow className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Name Entry & Optional Sign-In with Skip */}
      {step === 'signin' && (
        <div className="w-full max-w-md bg-white border border-[#DFDBD0] rounded-2xl p-6 sm:p-8 my-auto">
          <div className="flex items-center gap-3 mb-5">
            <SvgCat
              className="w-16 h-16 shrink-0"
              happy
              colorId={catConfig.colorId}
              styleId={catConfig.styleId}
            />
            <div>
              <h2 className="text-xl font-bold text-[#171917]">{t.signInTitle}</h2>
              <p className="text-xs text-[#5B5E57] mt-1 leading-relaxed">{t.signInSubtitle}</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label htmlFor="onboarding-name" className="block text-xs font-medium text-[#171917] mb-1.5">
                {t.nameLabel}
              </label>
              <input
                id="onboarding-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                maxLength={40}
                className="w-full px-4 py-2.5 min-h-[44px] text-sm rounded-xl border border-[#DFDBD0] bg-[#FBFBF8] text-[#171917] focus:outline-none focus:border-[#144E3B]"
              />
            </div>

            <div>
              <label htmlFor="onboarding-email" className="block text-xs font-medium text-[#171917] mb-1.5">
                {t.emailLabel}
              </label>
              <input
                id="onboarding-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                maxLength={80}
                dir="ltr"
                className="w-full px-4 py-2.5 min-h-[44px] text-sm rounded-xl border border-[#DFDBD0] bg-[#FBFBF8] text-[#171917] focus:outline-none focus:border-[#144E3B]"
              />
            </div>

            <p className="text-[11px] text-[#5B5E57]">{t.localNote}</p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 min-h-[44px] text-sm font-semibold rounded-xl bg-[#144E3B] text-white hover:bg-[#0E3A2C] transition-colors cursor-pointer"
              >
                {t.continueBtn}
              </button>
              <button
                type="button"
                onClick={() => setStep('guide')}
                className="px-5 py-3 min-h-[44px] text-sm font-medium rounded-xl border border-[#DFDBD0] text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.skipBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 4: Concise App Instructions Guide */}
      {step === 'guide' && (
        <div className="w-full max-w-2xl bg-white border border-[#DFDBD0] rounded-2xl p-6 sm:p-8 my-auto">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#171917]">{t.guideTitle}</h2>
              <p className="text-sm text-[#5B5E57] mt-1">{t.guideSubtitle}</p>
            </div>
            <SvgCat
              className="w-16 h-16 shrink-0 hidden sm:block"
              waving
              happy
              colorId={catConfig.colorId}
              styleId={catConfig.styleId}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.steps.map((item, idx) => {
              const Icon = GUIDE_ICONS[idx];
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#F7F6F1] border border-[#DFDBD0]"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#DFDBD0] text-[#144E3B] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-sm font-bold text-[#171917]">{item.title}</h3>
                  <p className="text-xs text-[#5B5E57] leading-relaxed mt-1.5">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 mt-7 pt-5 border-t border-[#EFEDE6]">
            <button
              type="button"
              onClick={() => setStep('signin')}
              className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#5B5E57] hover:text-[#171917] cursor-pointer"
            >
              {t.prevBtn}
            </button>
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-7 py-3 min-h-[46px] text-sm font-semibold rounded-xl bg-[#144E3B] text-white hover:bg-[#0E3A2C] transition-colors cursor-pointer"
            >
              <span>{t.enterApp}</span>
              <ForwardArrow className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
