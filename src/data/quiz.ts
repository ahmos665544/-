export interface QuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface GiftReward {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  messageAr: string;
  messageEn: string;
  badgeType: 'lantern' | 'book' | 'moon' | 'feather' | 'star' | 'heart';
}

export const DAILY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    questionAr: 'ما هي أطول سورة في القرآن الكريم؟',
    questionEn: 'Which is the longest Surah in the Holy Quran?',
    optionsAr: ['سورة آل عمران', 'سورة البقرة', 'سورة النساء', 'سورة المائدة'],
    optionsEn: ['Surah Al-Imran', 'Surah Al-Baqarah', 'Surah An-Nisa', 'Surah Al-Ma’idah'],
    correctIndex: 1,
    explanationAr: 'سورة البقرة هي أطول سورة في القرآن الكريم وتضم ٢٨٦ آية.',
    explanationEn: 'Surah Al-Baqarah is the longest Surah with 286 verses.',
  },
  {
    id: 'q2',
    questionAr: 'كم عدد سور القرآن الكريم؟',
    questionEn: 'How many Surahs are in the Holy Quran?',
    optionsAr: ['١١٠ سورة', '١١٢ سورة', '١١٤ سورة', '١١٦ سورة'],
    optionsEn: ['110 Surahs', '112 Surahs', '114 Surahs', '116 Surahs'],
    correctIndex: 2,
    explanationAr: 'يتكون القرآن الكريم من ١١٤ سورة مرتبة من الفاتحة إلى الناس.',
    explanationEn: 'The Quran consists of 114 Surahs, from Al-Fatihah to An-Nas.',
  },
  {
    id: 'q3',
    questionAr: 'ما هي السورة التي تُعرف بقلب القرآن؟',
    questionEn: 'Which Surah is commonly referred to as the "Heart of the Quran"?',
    optionsAr: ['سورة يس', 'سورة الملك', 'سورة الرحمن', 'سورة الكهف'],
    optionsEn: ['Surah Ya-Sin', 'Surah Al-Mulk', 'Surah Ar-Rahman', 'Surah Al-Kahf'],
    correctIndex: 0,
    explanationAr: 'اشتهرت سورة يس بكونها قلب القرآن لما فيها من تذكير بالتوحيد والبعث والرحمة.',
    explanationEn: 'Surah Ya-Sin is widely known by this title for its core reminders of faith and mercy.',
  },
  {
    id: 'q4',
    questionAr: 'ما هي أعظم آية في كتاب الله تعالى؟',
    questionEn: 'Which is the greatest verse in the Quran?',
    optionsAr: ['آية الدين', 'آية الكرسي', 'أول آية في الفاتحة', 'آخر آية في الكهف'],
    optionsEn: ['Verse of Debt', 'Ayat al-Kursi', 'First verse of Al-Fatihah', 'Last verse of Al-Kahf'],
    correctIndex: 1,
    explanationAr: 'آية الكرسي (البقرة: ٢٥٥) هي أعظم آية لما تشتمل عليه من صفات الله وتوحيده.',
    explanationEn: 'Ayat al-Kursi (2:255) is the greatest verse for its profound description of Allah.',
  },
  {
    id: 'q5',
    questionAr: 'كم عدد أركان الإسلام؟',
    questionEn: 'How many pillars of Islam are there?',
    optionsAr: ['أربعة أركان', 'خمسة أركان', 'ستة أركان', 'سبعة أركان'],
    optionsEn: ['Four pillars', 'Five pillars', 'Six pillars', 'Seven pillars'],
    correctIndex: 1,
    explanationAr: 'أركان الإسلام خمسة: الشهادتان، والصلاة، والزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلا.',
    explanationEn: 'The five pillars are Shahadah, Prayer, Zakah, Fasting Ramadan, and Hajj.',
  },
  {
    id: 'q6',
    questionAr: 'ما هي أول سورة نزلت على النبي ﷺ؟',
    questionEn: 'Which Surah contains the first verses revealed to Prophet Muhammad (peace be upon him)?',
    optionsAr: ['سورة المدثر', 'سورة الفاتحة', 'سورة العلق', 'سورة القلم'],
    optionsEn: ['Surah Al-Muddaththir', 'Surah Al-Fatihah', 'Surah Al-Alaq', 'Surah Al-Qalam'],
    correctIndex: 2,
    explanationAr: 'أول ما نزل من القرآن قوله تعالى: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ» من سورة العلق.',
    explanationEn: 'The opening five verses of Surah Al-Alaq ("Read in the name of your Lord") were revealed first.',
  },
  {
    id: 'q7',
    questionAr: 'أي ليلة خير من ألف شهر؟',
    questionEn: 'Which night is better than a thousand months?',
    optionsAr: ['ليلة الجمعة', 'ليلة القدر', 'ليلة النصف من شعبان', 'ليلة عرفة'],
    optionsEn: ['Friday night', 'Laylat al-Qadr', 'Mid-Shaban night', 'Night of Arafah'],
    correctIndex: 1,
    explanationAr: 'قال الله تعالى: «لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ».',
    explanationEn: 'Allah says in Surah Al-Qadr: "The Night of Decree is better than a thousand months."',
  },
  {
    id: 'q8',
    questionAr: 'ما هي السورة التي تُسمّى أمّ الكتاب؟',
    questionEn: 'Which Surah is known as "Umm al-Kitab" (Mother of the Book)?',
    optionsAr: ['سورة البقرة', 'سورة الإخلاص', 'سورة الفاتحة', 'سورة النور'],
    optionsEn: ['Surah Al-Baqarah', 'Surah Al-Ikhlas', 'Surah Al-Fatihah', 'Surah An-Nur'],
    correctIndex: 2,
    explanationAr: 'سورة الفاتحة هي أم الكتاب والسبع المثاني وتُقرأ في كل ركعة من الصلاة.',
    explanationEn: 'Surah Al-Fatihah is called Umm al-Kitab and is recited in every unit of prayer.',
  },
];

export const GIFT_REWARDS: GiftReward[] = [
  {
    id: 'g1',
    titleAr: 'مصباح السكينة',
    titleEn: 'Lantern of Serenity',
    subtitleAr: 'دعاء مبارك',
    subtitleEn: 'Blessed Dua',
    messageAr: '«اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا».',
    messageEn: '"O Allah, I ask You for beneficial knowledge, goodly provision, and acceptable deeds."',
    badgeType: 'lantern',
  },
  {
    id: 'g2',
    titleAr: 'وسام طالب العلم',
    titleEn: 'Seeker of Knowledge Badge',
    subtitleAr: 'بشارة نبوية',
    subtitleEn: 'Prophetic Reminder',
    messageAr: '«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ».',
    messageEn: '"Whoever follows a path in pursuit of knowledge, Allah makes easy for him a path to Paradise."',
    badgeType: 'book',
  },
  {
    id: 'g3',
    titleAr: 'هلال الطمأنينة',
    titleEn: 'Crescent of Peace',
    subtitleAr: 'تذكرة قرآنية',
    subtitleEn: 'Quranic Reminder',
    messageAr: '﴿ فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴾ — البقرة: ١٥٢',
    messageEn: '"So remember Me; I will remember you. And be grateful to Me." — Al-Baqarah 2:152',
    badgeType: 'moon',
  },
  {
    id: 'g4',
    titleAr: 'ريشة الذاكرين',
    titleEn: 'Feather of Remembrance',
    subtitleAr: 'غراس الجنة',
    subtitleEn: 'Treasure of Jannah',
    messageAr: '«كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ».',
    messageEn: '"Two phrases light on the tongue, heavy on the scale: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim."',
    badgeType: 'feather',
  },
  {
    id: 'g5',
    titleAr: 'نجمة الثبات',
    titleEn: 'Star of Steadfastness',
    subtitleAr: 'أحب الأعمال',
    subtitleEn: 'Beloved Deeds',
    messageAr: '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».',
    messageEn: '"The most beloved deeds to Allah are those done consistently, even if small."',
    badgeType: 'star',
  },
  {
    id: 'g6',
    titleAr: 'قلب الرضا',
    titleEn: 'Heart of Gratitude',
    subtitleAr: 'دعاء كريم',
    subtitleEn: 'Morning Dua',
    messageAr: '«اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ».',
    messageEn: '"O Allah, help me to remember You, thank You, and worship You in the best manner."',
    badgeType: 'heart',
  },
];

export function getTodayQuizIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return dayOfYear % DAILY_QUIZ_QUESTIONS.length;
}
