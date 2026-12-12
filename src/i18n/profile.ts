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
      { value: 'Admissions', label: 'State of New York' },
    ],
    bio: [
      'Aziza Rajabova is a New York attorney who speaks English, Russian and Uzbek. Born in Jizzakh, Uzbekistan, she studied international law at the University of World Economy and Diplomacy in Tashkent.',
      'She earned her LL.M. at Penn State Law on a scholarship and is admitted to practise law in New York. Before joining a Manhattan law firm, Aziza gained experience in criminal law through her pro bono work with the Centre County Public Defender’s Office in Pennsylvania, as well as in real estate through her work as a legal assistant at RE/MAX Centre Realty in Pennsylvania.',
      'Her research on artificial intelligence, privacy and data protection has been published in five journals.',
    ],
    quote: 'Every case deserves its own careful attention.',
    timelineTitle: 'Experience and education',
    timeline: [
      { years: '2022 – 2023', title: 'LL.M., Penn State Law', place: 'Pennsylvania, USA' },
      { years: '2018 – 2022', title: 'LL.B., International Law', place: 'University of World Economy and Diplomacy, Tashkent' },
    ],
    pubTitle: 'Publications',
    pubLead: 'Selected articles on artificial intelligence, privacy and data protection.',
    read: 'Read article',
    langLine: 'English · Русский · Oʻzbekcha',
  },
  ru: {
    creds: [
      { value: 'Магистр права', label: 'Пенсильванский государственный университет' },
      { value: 'Бакалавр права', label: 'Университет мировой экономики и дипломатии' },
      { value: 'Допуск к практике', label: 'Штат Нью-Йорк' },
    ],
    bio: [
      'Азиза Раджабова — адвокат в Нью-Йорке, владеющая английским, русским и узбекским языками. Она родилась в Джизаке, изучала международное право в Университете мировой экономики и дипломатии в Ташкенте.',
      'Она получила степень магистра права в юридической школе Пенсильванского государственного университета по стипендии и допущена к адвокатской практике в штате Нью-Йорк. До прихода в юридическую фирму на Манхэттене Азиза получила опыт в уголовном праве, безвозмездно работая в офисе государственного защитника (службы, которая бесплатно защищает обвиняемых в суде) округа Сентр в Пенсильвании, а также в сфере недвижимости, работая юридическим ассистентом в агентстве недвижимости RE/MAX Centre Realty в Пенсильвании.',
      'Её исследования об искусственном интеллекте, конфиденциальности и защите данных опубликованы в пяти журналах.',
    ],
    quote: 'Каждое дело заслуживает отдельного, внимательного подхода.',
    timelineTitle: 'Опыт и образование',
    timeline: [
      { years: '2022 – 2023', title: 'Магистр права, Пенсильванский государственный университет', place: 'Пенсильвания, США' },
      { years: '2018 – 2022', title: 'Бакалавр, международное право', place: 'Университет мировой экономики и дипломатии, Ташкент' },
    ],
    pubTitle: 'Публикации',
    pubLead: 'Избранные статьи об искусственном интеллекте, конфиденциальности и защите данных.',
    read: 'Читать статью',
    langLine: 'English · Русский · Oʻzbekcha',
  },
  uz: {
    creds: [
      { value: 'Huquq magistri', label: 'Pensilvaniya shtat universiteti' },
      { value: 'Huquq bakalavri', label: 'Jahon iqtisodiyoti va diplomatiya universiteti' },
      { value: 'Advokatlik ruxsati', label: 'Nyu-York shtati' },
    ],
    bio: [
      'Aziza Rajabova Nyu-Yorkda faoliyat yurituvchi advokat boʻlib, ingliz, rus va oʻzbek tillarida soʻzlashadi. U Jizzaxda tugʻilgan, Toshkentdagi Jahon iqtisodiyoti va diplomatiya universitetida xalqaro huquqni oʻrgangan.',
      'U Pensilvaniya shtat universitetining yuridik maktabida grant asosida huquq magistri darajasini olgan va hozirda Nyu-York shtatida litsenziyalangan advokat hisoblanadi. Manhettendagi yuridik firmaga ishga kirishdan oldin Aziza Pensilvaniya shtatidagi Sentr okrugi davlat himoyachisi idorasida (sudda ayblanuvchilarni bepul himoya qiluvchi xizmat) koʻngilli sifatida ishlab, jinoyat huquqi boʻyicha tajriba orttirgan. Shuningdek, Pensilvaniyadagi RE/MAX Centre Realty koʻchmas mulk agentligida yuridik yordamchi boʻlib ishlab, koʻchmas mulk sohasida ham tajriba toʻplagan.',
      'Uning sunʼiy intellekt, maxfiylik va maʼlumotlar himoyasi boʻyicha tadqiqotlari beshta jurnalda chop etilgan.',
    ],
    quote: 'Har bir ish alohida, diqqat bilan yondashuvga loyiq.',
    timelineTitle: 'Tajriba va taʼlim',
    timeline: [
      { years: '2022 – 2023', title: 'Huquq magistri, Pensilvaniya shtat universiteti', place: 'Pensilvaniya, AQSH' },
      { years: '2018 – 2022', title: 'Bakalavr, xalqaro huquq', place: 'Jahon iqtisodiyoti va diplomatiya universiteti, Toshkent' },
    ],
    pubTitle: 'Nashrlar',
    pubLead: 'Sunʼiy intellekt, maxfiylik va maʼlumotlar himoyasi boʻyicha tanlangan maqolalar.',
    read: 'Maqolani oʻqish',
    langLine: 'English · Русский · Oʻzbekcha',
  },
};
