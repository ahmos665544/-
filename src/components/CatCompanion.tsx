import React, { useEffect, useState } from 'react';
import { BookOpen, Feather, Heart, Moon, Sparkles, Star, X } from 'lucide-react';
import { GiftReward } from '../data/quiz';
import { CatColorId, CatConfig, CatStyleId, DEFAULT_CAT_CONFIG, getCatColorPalette } from '../lib/catConfig';
import { Language, TRANSLATIONS } from '../lib/i18n';

interface SvgCatProps {
  className?: string;
  waving?: boolean;
  happy?: boolean;
  colorId?: CatColorId;
  styleId?: CatStyleId;
}

/**
 * Handcrafted inline SVG Cat companion supporting 5 coat colors and 4 distinct shapes/styles.
 */
export const SvgCat: React.FC<SvgCatProps> = ({
  className = 'w-32 h-32',
  waving = false,
  happy = false,
  colorId = 'ginger',
  styleId = 'classic',
}) => {
  const palette = getCatColorPalette(colorId);
  const isDarkCoat = colorId === 'charcoal';
  const eyeColor = isDarkCoat ? '#F5ECD7' : '#2B241D';
  const pupilColor = isDarkCoat ? '#1E2023' : '#FFFFFF';
  const mouthColor = isDarkCoat ? '#E0D6C6' : '#5A4636';
  const whiskerColor = isDarkCoat ? '#9BA0A6' : '#B68A5C';

  const isFluffy = styleId === 'fluffy';
  const isSleepy = styleId === 'sleepy';
  const isRoyal = styleId === 'royal';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tail */}
      <path
        d={
          isFluffy
            ? 'M126 138C154 134 166 112 152 92C146 84 135 88 139 98C144 110 135 123 122 126'
            : 'M128 136C148 132 158 116 150 98C146 90 138 92 140 100C143 111 136 122 124 125'
        }
        stroke={palette.accent}
        strokeWidth={isFluffy ? 18 : 12}
        strokeLinecap="round"
      />

      {/* Body */}
      <ellipse
        cx="90"
        cy="134"
        rx={isFluffy ? 48 : 44}
        ry={isFluffy ? 40 : 38}
        fill={palette.coat}
      />
      {/* Calico amber body patch */}
      {palette.hasPatches && (
        <ellipse cx="116" cy="138" rx="18" ry="15" fill={palette.accent} opacity="0.88" />
      )}
      {/* Belly */}
      <ellipse cx="90" cy="141" rx="26" ry="26" fill={palette.belly} />

      {/* Fluffy neck ruff */}
      {isFluffy && (
        <path
          d="M52 108C58 122 72 128 80 120C86 128 94 128 100 120C108 128 122 122 128 108C114 116 66 116 52 108Z"
          fill={palette.belly}
        />
      )}

      {/* Collar */}
      <path
        d="M57 107C72 117 108 117 123 107"
        stroke="#144E3B"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Style-specific Collar Charm */}
      {isRoyal ? (
        <g>
          {/* Emerald Royal Bow Tie */}
          <path d="M90 115L72 107V123L90 115Z" fill="#144E3B" stroke="#0C3125" strokeWidth="1.2" />
          <path d="M90 115L108 107V123L90 115Z" fill="#144E3B" stroke="#0C3125" strokeWidth="1.2" />
          <circle cx="90" cy="115" r="5" fill="#D4AE58" stroke="#8F6A1E" strokeWidth="1.2" />
        </g>
      ) : isSleepy ? (
        <g>
          {/* Tiny Brass Crescent Charm */}
          <path
            d="M92.5 114.5C90.2 113.8 87.8 115.2 87.5 117.7C87.2 120.2 89 122.4 91.5 122.5C92.8 122.6 93.9 122.1 94.6 121.3C92.4 121.4 90.6 119.7 90.6 117.5C90.6 116.2 91.4 115.1 92.5 114.5Z"
            fill="#D4AE58"
            stroke="#8F6A1E"
            strokeWidth="1"
          />
        </g>
      ) : (
        <g>
          {/* Classic Brass Bell */}
          <circle cx="90" cy="117" r="7" fill="#C9A24B" stroke="#8F6A1E" strokeWidth="1.5" />
          <circle cx="90" cy="118.5" r="1.5" fill="#5D420D" />
        </g>
      )}

      {/* Ears vary by style */}
      {isSleepy ? (
        <>
          {/* Soft folded Scottish-fold style ears */}
          <path d="M51 64C42 52 44 42 56 44L72 52Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M129 64C138 52 136 42 124 44L108 52Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
        </>
      ) : isRoyal ? (
        <>
          {/* Tall regal pointed ears */}
          <path d="M49 67L41 20L76 47Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M53 60L48 31L68 49Z" fill={palette.innerEar} />
          <path d="M131 67L139 20L104 47Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M127 60L132 31L112 49Z" fill={palette.innerEar} />
        </>
      ) : isFluffy ? (
        <>
          {/* Cozy rounded fluffy ears */}
          <path d="M49 66Q43 29 76 48Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M54 59Q51 39 69 50Z" fill={palette.innerEar} />
          <path d="M131 66Q137 29 104 48Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M126 59Q129 39 111 50Z" fill={palette.innerEar} />
        </>
      ) : (
        <>
          {/* Classic pointed ears */}
          <path d="M51 66L45 31L75 49Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M54 60L51 39L68 50Z" fill={palette.innerEar} />
          <path d="M129 66L135 31L105 49Z" fill={palette.coat} stroke={palette.accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M126 60L129 39L112 50Z" fill={palette.innerEar} />
        </>
      )}

      {/* Fluffy cheek tufts */}
      {isFluffy && (
        <>
          <path d="M45 78L35 83L47 90L39 95L56 97" fill={palette.coat} />
          <path d="M135 78L145 83L133 90L141 95L124 97" fill={palette.coat} />
        </>
      )}

      {/* Head */}
      <ellipse cx="90" cy="76" rx="46" ry="38" fill={palette.coat} />

      {/* Calico forehead patch */}
      {palette.hasPatches && (
        <path d="M52 58C60 41 81 38 92 48C86 60 66 64 52 58Z" fill={palette.accent} opacity="0.9" />
      )}

      {/* Forehead tabby stripes (hidden on calico patches) */}
      {!palette.hasPatches && (
        <path
          d="M83 43L85 52M90 41L90 51M97 43L95 52"
          stroke={palette.stripe}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}

      {/* Cheeks */}
      <circle cx="62" cy="83" r="6" fill="#F2BEB2" opacity={isDarkCoat ? 0.35 : 0.7} />
      <circle cx="118" cy="83" r="6" fill="#F2BEB2" opacity={isDarkCoat ? 0.35 : 0.7} />

      {/* Eyes */}
      {happy ? (
        <>
          <path d="M64 73C67 67 74 67 77 73" stroke={eyeColor} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M103 73C106 67 113 67 116 73" stroke={eyeColor} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : isSleepy ? (
        <>
          <path d="M64 74C67 78 74 78 77 74" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
          <path d="M103 74C106 78 113 78 116 74" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="71" cy="73" r="5.5" fill={eyeColor} />
          <circle cx="73" cy="71" r="1.8" fill={pupilColor} />
          <circle cx="109" cy="73" r="5.5" fill={eyeColor} />
          <circle cx="111" cy="71" r="1.8" fill={pupilColor} />
        </>
      )}

      {/* Tiny brass star badge on royal forehead */}
      {isRoyal && (
        <circle cx="90" cy="54" r="2.6" fill="#D4AE58" stroke="#8F6A1E" strokeWidth="0.9" />
      )}

      {/* Nose & Smile */}
      <path d="M86 81L94 81L90 86Z" fill={palette.nose} />
      <path
        d="M82 89C85 93 88.5 92 90 88.5C91.5 92 95 93 98 89"
        stroke={mouthColor}
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Whiskers */}
      <path
        d="M48 79L60 81M47 86L60 85M132 79L120 81M133 86L120 85"
        stroke={whiskerColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Resting paw */}
      <ellipse cx="108" cy="160" rx="12" ry="9" fill={palette.belly} stroke={palette.accent} strokeWidth="1.2" />

      {/* Left waving or resting paw */}
      <g className={waving ? 'animate-cat-wave' : ''}>
        <path
          d="M54 134C44 128 36 116 39 102"
          stroke={palette.coat}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <ellipse cx="39" cy="100" rx="10" ry="10" fill={palette.belly} stroke={palette.accent} strokeWidth="1.2" />
        <circle cx="39" cy="101" r="3" fill={palette.innerEar} />
        <circle cx="34" cy="96" r="1.6" fill={palette.innerEar} />
        <circle cx="39" cy="94.5" r="1.6" fill={palette.innerEar} />
        <circle cx="44" cy="96" r="1.6" fill={palette.innerEar} />
      </g>
    </svg>
  );
};

export const GiftBoxSvg: React.FC<{ className?: string; lidPopped?: boolean }> = ({
  className = 'w-20 h-20',
  lidPopped = false,
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Box Base */}
    <rect x="18" y="42" width="64" height="46" rx="6" fill="#144E3B" />
    <rect x="44" y="42" width="12" height="46" fill="#C9A24B" />
    <rect x="18" y="61" width="64" height="6" fill="#1E664E" opacity="0.55" />

    {/* Box Lid */}
    <g className={lidPopped ? 'animate-gift-lid-pop' : ''}>
      <rect x="13" y="29" width="74" height="15" rx="4" fill="#1B6049" />
      <rect x="44" y="29" width="12" height="15" fill="#D4AE58" />
      {/* Bow */}
      <path d="M50 29C42 15 26 16 30 27C33 32 45 30 50 29Z" fill="#D4AE58" stroke="#9A742B" strokeWidth="1.5" />
      <path d="M50 29C58 15 74 16 70 27C67 32 55 30 50 29Z" fill="#D4AE58" stroke="#9A742B" strokeWidth="1.5" />
      <circle cx="50" cy="29" r="4.5" fill="#E8D5A8" stroke="#9A742B" strokeWidth="1.2" />
    </g>
  </svg>
);

export const GiftBadgeIcon: React.FC<{ type: GiftReward['badgeType']; className?: string }> = ({
  type,
  className = 'w-6 h-6',
}) => {
  switch (type) {
    case 'lantern':
      return <Sparkles className={className} strokeWidth={1.75} />;
    case 'book':
      return <BookOpen className={className} strokeWidth={1.75} />;
    case 'moon':
      return <Moon className={className} strokeWidth={1.75} />;
    case 'feather':
      return <Feather className={className} strokeWidth={1.75} />;
    case 'star':
      return <Star className={className} strokeWidth={1.75} />;
    case 'heart':
      return <Heart className={className} strokeWidth={1.75} />;
  }
};

interface CatGiftDeliveryProps {
  visible: boolean;
  lang: Language;
  catConfig?: CatConfig;
  onOpenGift: () => void;
}

export const CatGiftDelivery: React.FC<CatGiftDeliveryProps> = ({
  visible,
  lang,
  catConfig = DEFAULT_CAT_CONFIG,
  onOpenGift,
}) => {
  const [phase, setPhase] = useState<'delivering' | 'waiting'>('delivering');

  useEffect(() => {
    if (!visible) {
      setPhase('delivering');
      return;
    }
    setPhase('delivering');
    const timer = window.setTimeout(() => {
      setPhase('waiting');
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  const t = TRANSLATIONS[lang].quiz;
  const isRtl = lang === 'ar';
  const catName = catConfig.name.trim();
  const deliveringLabel = catName
    ? lang === 'ar'
      ? `وصلتك هدية من ${catName}!`
      : `A gift from ${catName} arrived!`
    : t.giftReadyLabel;

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 z-40 flex items-end gap-3 ${
        isRtl ? 'left-4 sm:left-8' : 'right-4 sm:right-8'
      }`}
    >
      {/* Gift Box left behind by the cat */}
      <button
        type="button"
        onClick={onOpenGift}
        className="animate-gift-drop group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#144E3B] rounded-2xl"
      >
        <div className="mb-2 px-3 py-1.5 rounded-xl bg-white border border-[#DFDBD0] shadow-sm text-xs font-semibold text-[#144E3B] whitespace-nowrap">
          {phase === 'delivering' ? deliveringLabel : t.openGiftCta}
        </div>
        <div className="animate-gift-float drop-shadow-md transition-transform group-hover:scale-105">
          <GiftBoxSvg className="w-20 h-20 sm:w-24 sm:h-24" />
        </div>
      </button>

      {/* Customized Cat walks in, places gift, waves, and exits */}
      {phase === 'delivering' && (
        <div
          className={`pointer-events-none ${
            isRtl ? 'animate-cat-delivery-rtl' : 'animate-cat-delivery-ltr'
          }`}
        >
          <SvgCat
            className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-sm"
            waving
            happy
            colorId={catConfig.colorId}
            styleId={catConfig.styleId}
          />
        </div>
      )}
    </div>
  );
};

interface GiftRevealModalProps {
  gift: GiftReward | null;
  lang: Language;
  onClose: () => void;
}

const SPARKLES = [
  { tx: '-54px', ty: '-52px', delay: '0s' },
  { tx: '54px', ty: '-48px', delay: '0.05s' },
  { tx: '-26px', ty: '-72px', delay: '0.1s' },
  { tx: '28px', ty: '-68px', delay: '0.08s' },
  { tx: '-70px', ty: '-18px', delay: '0.12s' },
  { tx: '70px', ty: '-22px', delay: '0.06s' },
];

export const GiftRevealModal: React.FC<GiftRevealModalProps> = ({ gift, lang, onClose }) => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!gift) {
      setOpened(false);
      return;
    }
    const timer = window.setTimeout(() => setOpened(true), 220);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [gift, onClose]);

  if (!gift) return null;

  const t = TRANSLATIONS[lang].quiz;
  const title = lang === 'ar' ? gift.titleAr : gift.titleEn;
  const subtitle = lang === 'ar' ? gift.subtitleAr : gift.subtitleEn;
  const message = lang === 'ar' ? gift.messageAr : gift.messageEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171917]/55 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-reveal-title"
    >
      <div
        className="relative w-full max-w-md bg-[#F7F6F1] border border-[#DFDBD0] rounded-2xl p-6 sm:p-8 text-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`absolute top-4 ${lang === 'ar' ? 'left-4' : 'right-4'} w-9 h-9 flex items-center justify-center rounded-lg text-[#5B5E57] hover:text-[#171917] hover:bg-[#EFEDE6] cursor-pointer`}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Opening Gift Box + Sparkle burst */}
        <div className="relative h-28 flex items-center justify-center mb-4">
          {opened &&
            SPARKLES.map((s, idx) => (
              <span
                key={idx}
                className="animate-gift-sparkle absolute w-2.5 h-2.5 rounded-full bg-[#C9A24B]"
                style={
                  {
                    '--tx': s.tx,
                    '--ty': s.ty,
                    animationDelay: s.delay,
                  } as React.CSSProperties
                }
                aria-hidden="true"
              />
            ))}
          <GiftBoxSvg className="w-24 h-24" lidPopped={opened} />
        </div>

        <p className="text-xs font-medium text-[#9A742B] mb-2">{t.giftUnlockedKicker}</p>

        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#144E3B] text-[#E8D5A8] mb-3">
          <GiftBadgeIcon type={gift.badgeType} className="w-6 h-6" />
        </div>

        <h3 id="gift-reveal-title" className="text-2xl font-bold text-[#171917]">
          {title}
        </h3>
        <p className="text-xs text-[#5B5E57] mt-1">{subtitle}</p>

        <div className="mt-5 p-4 rounded-xl bg-white border border-[#DFDBD0]">
          <p className={`${lang === 'ar' ? 'font-quran text-xl leading-[1.9]' : 'text-sm leading-relaxed'} text-[#144E3B]`}>
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-3 min-h-[44px] text-sm font-semibold rounded-xl bg-[#144E3B] text-white hover:bg-[#0E3A2C] transition-colors cursor-pointer"
        >
          {t.keepGift}
        </button>
      </div>
    </div>
  );
};
