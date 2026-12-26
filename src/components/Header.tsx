import React from 'react';
import { BookOpen, Clock, HelpCircle, Home, MoonStar, Volume2, Square } from 'lucide-react';
import { Language, TRANSLATIONS } from '../lib/i18n';

interface HeaderProps {
  lang: Language;
  isAdhanPlaying: boolean;
  onToggleAdhanPreview: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  isAdhanPlaying,
  onToggleAdhanPreview,
  activeSection,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'quran', label: t.nav.quran, icon: BookOpen },
    { id: 'prayer', label: t.nav.prayer, icon: Clock },
    { id: 'adhkar', label: t.nav.adhkar, icon: MoonStar },
    { id: 'quiz', label: t.nav.quiz, icon: HelpCircle },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#F7F6F1]/92 backdrop-blur-md border-b border-[#DFDBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-quran text-2xl sm:text-[1.75rem] font-bold text-[#144E3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#144E3B] rounded"
          >
            {t.brand}
          </a>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#144E3B] rounded ${
                    isActive ? 'text-[#144E3B]' : 'text-[#5B5E57] hover:text-[#171917]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#144E3B] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onToggleAdhanPreview}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144E3B] ${
                isAdhanPlaying
                  ? 'bg-[#9A742B] text-white hover:bg-[#826122]'
                  : 'bg-[#144E3B] text-white hover:bg-[#0E3A2C]'
              }`}
            >
              {isAdhanPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>{t.header.stopAdhan}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>{t.header.listenAdhan}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar — compact h-16, 5 clean destinations */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-[#F7F6F1]/95 backdrop-blur-md border-t border-[#DFDBD0] grid grid-cols-5 items-center"
        aria-label={lang === 'ar' ? 'تنقل الجوال' : 'Mobile Navigation'}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer px-1 ${
                isActive ? 'text-[#144E3B]' : 'text-[#5B5E57]'
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={isActive ? 2.2 : 1.75} />
              <span className="text-[10px] font-medium whitespace-nowrap truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
