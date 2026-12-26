import { AdhkarCategoryId } from '../lib/storage';

export interface AyahItem {
  number: number;
  text: string;
}

export interface SurahPassage {
  id: string;
  name: string;
  nameEn: string;
  type: 'مكية' | 'مدنية';
  typeEn: 'Makki' | 'Madani';
  ayahCountLabel: string;
  ayahCountLabelEn: string;
  juzLabel: string;
  juzLabelEn: string;
  showBasmalah: boolean;
  ayahs: AyahItem[];
}

export const DAILY_REFLECTION_VERSE = {
  text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
  source: 'سورة الرعد · الآية ٢٨',
  sourceEn: 'Surah Ar-Ra’d · Verse 28',
  translationEn: 'Unquestionably, by the remembrance of Allah hearts are assured.',
};

export const QURAN_PASSAGES: SurahPassage[] = [
  {
    id: 'fatihah',
    name: 'سورة الفاتحة',
    nameEn: 'Al-Fatihah',
    type: 'مكية',
    typeEn: 'Makki',
    ayahCountLabel: '٧ آيات',
    ayahCountLabelEn: '7 verses',
    juzLabel: 'الجزء الأول',
    juzLabelEn: 'Juz 1',
    showBasmalah: false,
    ayahs: [
      { number: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
      { number: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
      { number: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
      { number: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
      { number: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
      { number: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
      { number: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' },
    ],
  },
  {
    id: 'kursi',
    name: 'آية الكرسي',
    nameEn: 'Ayat al-Kursi',
    type: 'مدنية',
    typeEn: 'Madani',
    ayahCountLabel: 'البقرة · ٢٥٥',
    ayahCountLabelEn: 'Al-Baqarah · 255',
    juzLabel: 'الجزء الثالث',
    juzLabelEn: 'Juz 3',
    showBasmalah: false,
    ayahs: [
      {
        number: 255,
        text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      },
    ],
  },
  {
    id: 'asr',
    name: 'سورة العصر',
    nameEn: 'Al-Asr',
    type: 'مكية',
    typeEn: 'Makki',
    ayahCountLabel: '٣ آيات',
    ayahCountLabelEn: '3 verses',
    juzLabel: 'الجزء الثلاثون',
    juzLabelEn: 'Juz 30',
    showBasmalah: true,
    ayahs: [
      { number: 1, text: 'وَالْعَصْرِ' },
      { number: 2, text: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ' },
      { number: 3, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ' },
    ],
  },
  {
    id: 'ikhlas',
    name: 'سورة الإخلاص',
    nameEn: 'Al-Ikhlas',
    type: 'مكية',
    typeEn: 'Makki',
    ayahCountLabel: '٤ آيات',
    ayahCountLabelEn: '4 verses',
    juzLabel: 'الجزء الثلاثون',
    juzLabelEn: 'Juz 30',
    showBasmalah: true,
    ayahs: [
      { number: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
      { number: 2, text: 'اللَّهُ الصَّمَدُ' },
      { number: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ' },
      { number: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ' },
    ],
  },
  {
    id: 'falaq',
    name: 'سورة الفلق',
    nameEn: 'Al-Falaq',
    type: 'مكية',
    typeEn: 'Makki',
    ayahCountLabel: '٥ آيات',
    ayahCountLabelEn: '5 verses',
    juzLabel: 'الجزء الثلاثون',
    juzLabelEn: 'Juz 30',
    showBasmalah: true,
    ayahs: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
      { number: 2, text: 'مِن شَرِّ مَا خَلَقَ' },
      { number: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ' },
      { number: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ' },
      { number: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ' },
    ],
  },
  {
    id: 'nas',
    name: 'سورة الناس',
    nameEn: 'An-Nas',
    type: 'مكية',
    typeEn: 'Makki',
    ayahCountLabel: '٦ آيات',
    ayahCountLabelEn: '6 verses',
    juzLabel: 'الجزء الثلاثون',
    juzLabelEn: 'Juz 30',
    showBasmalah: true,
    ayahs: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
      { number: 2, text: 'مَلِكِ النَّاسِ' },
      { number: 3, text: 'إِلَٰهِ النَّاسِ' },
      { number: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ' },
      { number: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ' },
      { number: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ' },
    ],
  },
];

export interface DhikrItem {
  id: string;
  text: string;
  count: number;
  virtue?: string;
}

export interface AdhkarCategory {
  id: AdhkarCategoryId;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  timeHint: string;
  timeHintEn: string;
  items: DhikrItem[];
}

export const ADHKAR_CATEGORIES: AdhkarCategory[] = [
  {
    id: 'morning',
    title: 'أذكار الصباح',
    titleEn: 'Morning Adhkar',
    subtitle: 'استفتح يومك بذكر الله وطمأنينته',
    subtitleEn: 'Begin your morning with remembrance and peace',
    timeHint: 'بعد صلاة الفجر حتى الضحى',
    timeHintEn: 'After Fajr until mid-morning',
    items: [
      {
        id: 'm1',
        text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.',
        count: 1,
        virtue: 'رواه مسلم',
      },
      {
        id: 'm2',
        text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
        count: 1,
        virtue: 'سيد الاستغفار · رواه البخاري',
      },
      {
        id: 'm3',
        text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.',
        count: 3,
        virtue: 'لم يضره شيء بإذن الله',
      },
      {
        id: 'm4',
        text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.',
        count: 3,
        virtue: 'كان حقاً على الله أن يرضيه',
      },
      {
        id: 'm5',
        text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.',
        count: 100,
        virtue: 'حُطّت خطاياه وإن كانت مثل زبد البحر',
      },
    ],
  },
  {
    id: 'evening',
    title: 'أذكار المساء',
    titleEn: 'Evening Adhkar',
    subtitle: 'حصّن نفسك واختم نهارك بالسكينة',
    subtitleEn: 'Close your day with protection and tranquility',
    timeHint: 'بعد صلاة العصر حتى الغروب',
    timeHintEn: 'After Asr until sunset',
    items: [
      {
        id: 'e1',
        text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.',
        count: 1,
        virtue: 'رواه مسلم',
      },
      {
        id: 'e2',
        text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.',
        count: 1,
        virtue: 'رواه الترمذي',
      },
      {
        id: 'e3',
        text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
        count: 3,
        virtue: 'حرز من شر ما خلق',
      },
      {
        id: 'e4',
        text: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.',
        count: 7,
        virtue: 'كفاه الله ما أهمه',
      },
      {
        id: 'e5',
        text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ.',
        count: 1,
        virtue: 'دعاء الكرب والاستعانة',
      },
    ],
  },
  {
    id: 'sleep',
    title: 'أذكار قبل النوم',
    titleEn: 'Before Sleep Adhkar',
    subtitle: 'تفويض وطمأنينة عند الإيواء إلى الفراش',
    subtitleEn: 'Trust and calm remembrance before resting',
    timeHint: 'عند الاستعداد للنوم',
    timeHintEn: 'When going to sleep',
    items: [
      {
        id: 's1',
        text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.',
        count: 1,
        virtue: 'متفق عليه',
      },
      {
        id: 's2',
        text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
        count: 1,
        virtue: 'متفق عليه',
      },
      {
        id: 's3',
        text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.',
        count: 3,
        virtue: 'رواه أبو داود والترمذي',
      },
      {
        id: 's4',
        text: 'سُبْحَانَ اللَّهِ.',
        count: 33,
        virtue: 'من تسبيح فاطمة رضي الله عنها',
      },
      {
        id: 's5',
        text: 'الْحَمْدُ لِلَّهِ.',
        count: 33,
        virtue: 'من تسبيح فاطمة رضي الله عنها',
      },
      {
        id: 's6',
        text: 'اللَّهُ أَكْبَرُ.',
        count: 34,
        virtue: 'إتمام المائة قبل النوم',
      },
    ],
  },
  {
    id: 'wake',
    title: 'أذكار القيام من النوم',
    titleEn: 'Waking Up Adhkar',
    subtitle: 'شكر وحمد عند استقبال يوم جديد',
    subtitleEn: 'Gratitude and praise upon greeting a new day',
    timeHint: 'فور الاستيقاظ من النوم',
    timeHintEn: 'Right upon waking up',
    items: [
      {
        id: 'w1',
        text: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.',
        count: 1,
        virtue: 'متفق عليه',
      },
      {
        id: 'w2',
        text: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.',
        count: 1,
        virtue: 'رواه الترمذي',
      },
      {
        id: 'w3',
        text: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي.',
        count: 1,
        virtue: 'من تعارّ من الليل · رواه البخاري',
      },
    ],
  },
];

export function toArabicDigits(value: number | string): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export function getGreetingByHour(hour: number): string {
  if (hour >= 4 && hour < 12) return 'صباح الخير والبركة';
  if (hour >= 12 && hour < 17) return 'طاب يومك بذكر الله';
  if (hour >= 17 && hour < 21) return 'مساء السكينة والطمأنينة';
  return 'ليلتك هادئة عامرة بالذكر';
}
