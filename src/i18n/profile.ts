// Biography, credentials and publications.
// Sources: Aziza's own site (aziza-rajabova-law.vercel.app) and UzA (23 April 2026).
// DRAFT: Aziza must confirm every line before launch (see QUESTIONS below).
import type { Lang } from './ui';

export const publications = [
  { title: 'The Impact of AI on Human Privacy and Freedom Rights', journal: 'GRN Journal', url: 'https://grnjournal.us/index.php/STEM/article/view/5435', topic: { en: 'Artificial intelligence', ru: 'Искусственный интеллект', uz: 'Sunʼiy intellekt' } },
  { title: 'Safeguarding Privacy in a Connected World: The Legal Imperatives of Data Privacy in International Law', journal: 'Semantic Journals', url: 'https://web.semanticjournals.org/index.php/wos/article/view/575', topic: { en: 'International law', ru: 'Международное право', uz: 'Xalqaro huquq' } },
  { title: 'Social Media Influencers and Data Privacy: Legal Obligations and Responsibilities', journal: 'Uz Researchers', url: 'https://uzresearchers.com/index.php/stj/article/view/3928', topic: { en: 'Data protection', ru: 'Защита данных', uz: 'Maʼlumotlar himoyasi' } },
  { title: 'Navigating Legal Data Privacy Risks in Real Estate Transactions', journal: 'Uzbek Scholar', url: 'https://uzbekscholar.com/index.php/uzs/article/view/975', topic: { en: 'Real estate', ru: 'Недвижимость', uz: 'Koʻchmas mulk' } },
  { title: 'Navigating the Complexities of Consumer Data Protection and Privacy Rights in International Real Estate Markets', journal: 'Sciencebox', url: 'https://sciencebox.uz/index.php/jars/article/view/11640', topic: { en: 'International real estate', ru: 'Международная недвижимость', uz: 'Xalqaro koʻchmas mulk' } },
];

type Profile = {
  creds: { value: string; label: string }[];
  bio: string[];
  quote: string;
  timelineTitle: string;
  timeline: { years: string; title: string; place: string }[];
  examsTitle: string;
  exams: string[];
  pubTitle: string;
  pubLead: string;
  read: string;
  langLine: string;
};

export const profile: Record<Lang, Profile> = {
  en: {
    creds: [
      { value: 'LL.M.', label: 'Penn State Law' },
      { value: 'LL.B.', label: 'University of World Economy and Diplomacy' },
      { value: 'New York', label: 'Admitted to the bar' },
      { value: '5', label: 'Published articles' },
    ],
    bio: [
      'Aziza Rajabova is a New York attorney who speaks English, Russian and Uzbek. Born in Jizzakh, Uzbekistan, she studied international law at the University of World Economy and Diplomacy in Tashkent and completed a legal internship in the consular department of Uzbekistan’s Ministry of Foreign Affairs.',
      'She earned her LL.M. at Penn State Law on a scholarship and, in July 2025, passed the New York bar examination (UBE) on her first attempt, together with the MPRE and the New York Law Examination, and is admitted to practise law in New York. Before joining a Manhattan law firm, Aziza gained experience in criminal law through her pro bono work with the Centre County Public Defender’s Office in Pennsylvania, as well as in real estate through her work as a legal assistant at RE/MAX Centre Realty in Pennsylvania.',
      'Her research on artificial intelligence, privacy and data protection has been published in five journals.',
    ],
    quote: 'Every case deserves its own careful attention.',
    timelineTitle: 'Experience and education',
    timeline: [
      { years: '2022 – 2023', title: 'LL.M., Penn State Law', place: 'Pennsylvania, USA' },
      { years: '2021 – 2022', title: 'Legal intern, consular department', place: 'Ministry of Foreign Affairs of Uzbekistan' },
      { years: '2018 – 2022', title: 'LL.B., International Law', place: 'University of World Economy and Diplomacy, Tashkent' },
    ],
    examsTitle: 'Examinations',
    exams: ['Uniform Bar Examination, New York (July 2025)', 'Multistate Professional Responsibility Examination (MPRE)', 'New York Law Course and Examination (NYLC / NYLE)'],
    pubTitle: 'Publications',
    pubLead: 'Selected articles on artificial intelligence, privacy and data protection.',
    read: 'Read article',
    langLine: 'English · Русский · Oʻzbekcha',
  },
  ru: {
    creds: [
      { value: 'LL.M.', label: 'Penn State Law' },
      { value: 'LL.B.', label: 'Университет мировой экономики и дипломатии' },
      { value: 'Нью-Йорк', label: 'Допуск к адвокатской практике' },
      { value: '5', label: 'Опубликованных статей' },
    ],
    bio: [
      'Азиза Раджабова — адвокат в Нью-Йорке, владеющая английским, русским и узбекским языками. Она родилась в Джизаке, изучала международное право в Университете мировой экономики и дипломатии в Ташкенте и прошла юридическую практику в консульском управлении Министерства иностранных дел Узбекистана.',
      'Она получила степень LL.M. в Penn State Law по стипендии, а в июле 2025 года с первой попытки сдала адвокатский экзамен Нью-Йорка (UBE), а также MPRE и New York Law Examination, и допущена к адвокатской практике в штате Нью-Йорк. До прихода в юридическую фирму на Манхэттене Азиза получила опыт в уголовном праве, работая на общественных началах (pro bono) в Управлении общественного защитника округа Сентр (Centre County Public Defender’s Office) в Пенсильвании, а также в сфере недвижимости, работая юридическим ассистентом в RE/MAX Centre Realty в Пенсильвании.',
      'Её исследования об искусственном интеллекте, конфиденциальности и защите данных опубликованы в пяти журналах.',
    ],
    quote: 'Каждое дело заслуживает отдельного, внимательного подхода.',
    timelineTitle: 'Опыт и образование',
    timeline: [
      { years: '2022 – 2023', title: 'LL.M., Penn State Law', place: 'Пенсильвания, США' },
      { years: '2021 – 2022', title: 'Юридическая практика, консульское управление', place: 'Министерство иностранных дел Узбекистана' },
      { years: '2018 – 2022', title: 'Бакалавр, международное право', place: 'Университет мировой экономики и дипломатии, Ташкент' },
    ],
    examsTitle: 'Экзамены',
    exams: ['Uniform Bar Examination, Нью-Йорк (июль 2025)', 'Multistate Professional Responsibility Examination (MPRE)', 'New York Law Course и Examination (NYLC / NYLE)'],
    pubTitle: 'Публикации',
    pubLead: 'Избранные статьи об искусственном интеллекте, конфиденциальности и защите данных.',
    read: 'Читать статью',
    langLine: 'English · Русский · Oʻzbekcha',
  },
  uz: {
    creds: [
      { value: 'LL.M.', label: 'Penn State Law' },
      { value: 'LL.B.', label: 'Jahon iqtisodiyoti va diplomatiya universiteti' },
      { value: 'Nyu-York', label: 'Advokatlik faoliyatiga ruxsat' },
      { value: '5', label: 'Chop etilgan maqola' },
    ],
    bio: [
      'Aziza Rajabova Nyu-Yorkda faoliyat yurituvchi advokat boʻlib, ingliz, rus va oʻzbek tillarida soʻzlashadi. U Jizzaxda tugʻilgan, Toshkentdagi Jahon iqtisodiyoti va diplomatiya universitetida xalqaro huquqni oʻrgangan hamda Oʻzbekiston Tashqi ishlar vazirligining konsullik boshqarmasida yuridik amaliyot oʻtagan.',
      'U Penn State Law’da grant asosida LL.M. darajasini olgan va 2025-yil iyul oyida Nyu-York advokatlik imtihonini (UBE) birinchi urinishdayoq topshirgan, shuningdek MPRE va New York Law Examination imtihonlarini ham topshirgan va Nyu-York shtatida advokatlik faoliyatiga ruxsat olgan. Manhettendagi yuridik firmaga qoʻshilishdan oldin Aziza Pensilvaniyadagi Centre County jamoat himoyachisi boshqarmasida (Centre County Public Defender’s Office) pro bono asosida ishlab, jinoyat huquqi sohasida, shuningdek Pensilvaniyadagi RE/MAX Centre Realty kompaniyasida yuridik yordamchi sifatida ishlab, koʻchmas mulk sohasida tajriba orttirgan.',
      'Uning sunʼiy intellekt, maxfiylik va maʼlumotlar himoyasi boʻyicha tadqiqotlari beshta jurnalda chop etilgan.',
    ],
    quote: 'Har bir ish alohida, diqqat bilan yondashuvga loyiq.',
    timelineTitle: 'Tajriba va taʼlim',
    timeline: [
      { years: '2022 – 2023', title: 'LL.M., Penn State Law', place: 'Pensilvaniya, AQSH' },
      { years: '2021 – 2022', title: 'Yuridik amaliyotchi, konsullik boshqarmasi', place: 'Oʻzbekiston Tashqi ishlar vazirligi' },
      { years: '2018 – 2022', title: 'Bakalavr, xalqaro huquq', place: 'Jahon iqtisodiyoti va diplomatiya universiteti, Toshkent' },
    ],
    examsTitle: 'Imtihonlar',
    exams: ['Uniform Bar Examination, Nyu-York (2025-yil iyul)', 'Multistate Professional Responsibility Examination (MPRE)', 'New York Law Course va Examination (NYLC / NYLE)'],
    pubTitle: 'Nashrlar',
    pubLead: 'Sunʼiy intellekt, maxfiylik va maʼlumotlar himoyasi boʻyicha tanlangan maqolalar.',
    read: 'Maqolani oʻqish',
    langLine: 'English · Русский · Oʻzbekcha',
  },
};
