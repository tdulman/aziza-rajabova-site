// Site copy for all three languages.
// PROFILE MODEL: this site is a personal profile. It does not offer legal services,
// does not take legal inquiries and has no intake form. Guides are general information.
// DRAFT: every factual claim must be confirmed by Aziza before launch.

export const languages = { en: 'English', ru: 'Русский', uz: 'Oʻzbekcha' } as const;
export type Lang = keyof typeof languages;
export const paths: Record<Lang, string> = { en: '/', ru: '/ru/', uz: '/uz/' };
export const privacyPath = (lang: Lang) => `${paths[lang]}privacy/`;
export const servicePath = (lang: Lang, slug: string) => `${paths[lang]}guides/${slug}/`;

export const LINKEDIN = 'https://www.linkedin.com/in/azizarajabova/';
// Professional (non-legal) contact address. Leave empty until Aziza confirms it:
// nothing is rendered while it is empty, so no placeholder can go live.
export const CONTACT_EMAIL = 'contact@azizarajabova.com';
// Rule 7.1(h): advertisements must carry the name, principal law office address and a phone number.
export const FIRM = 'Ballon Stoll P.C.';
export const FIRM_ADDRESS = '1675 Broadway, 14th Floor, New York, NY 10019';
// Aziza's own number. Empty = not rendered. Do not launch while empty.
export const PHONE = '(818) 298-6697';
export const telHref = (n: string) => `tel:+1${n.replace(/[^0-9]/g, '')}`;

type Copy = {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  nav: { areas: string; about: string; pubs: string; contact: string };
  name: string;
  mono: string;
  role: string;
  heroLead: string;
  heroCta: string;
  heroSecondary: string;
  areasTitle: string;
  areasLead: string;
  areas: { title: string; body: string }[];
  aboutTitle: string;
  contactTitle: string;
  contactLead: string;
  contactLinkedIn: string;
  contactEmail: string;
  worksAt: string;
  phone: string;
  contactNote: string;
  footer: { advertising: string; disclaimer: string; rights: string; privacy: string };
  svc: { kicker: string; who: string; how: string; questions: string; back: string; note: string; others: string };
};

export const ui: Record<Lang, Copy> = {
  en: {
    htmlLang: 'en',
    metaTitle: 'Aziza Rajabova · Attorney, New York',
    metaDescription:
      'Aziza Rajabova is a New York attorney. Biography, publications on privacy and data protection, and general guides to U.S. immigration law in English, Russian and Uzbek.',
    nav: { areas: 'Guides', about: 'About', pubs: 'Publications', contact: 'Contact' },
    name: 'Aziza Rajabova', mono: 'A.R.',
    role: 'Attorney · New York',
    heroLead: 'Attorney and Counselor at Law, State of New York',
    heroCta: 'Read the guides',
    heroSecondary: 'Publications',
    areasTitle: 'Guides',
    areasLead: 'This website is for educational purposes only and is <strong>NOT</strong> legal advice.',
    areas: [
      { title: 'Family immigration', body: 'Marriage-based green cards, K-1 fiancé(e) visas and I-130 petitions for relatives.' },
      { title: 'Work & talent visas', body: 'O-1, EB-1, EB-2 NIW, H-1B and L-1: how the main routes compare.' },
    ],
    aboutTitle: 'About Aziza',
    contactTitle: 'Contact',
    contactLead: 'For speaking invitations, community events, media requests and professional collaboration.',
    contactLinkedIn: 'Connect on LinkedIn',
    contactEmail: 'Email',
    worksAt: 'Works at',
    phone: 'Phone',
    contactNote:
      'This site does not offer legal services or accept legal inquiries. Contacting Aziza does not create an attorney-client relationship. Please do not send confidential information.',
    svc: {
      kicker: 'Guide',
      who: 'Who this guide is for',
      how: 'How it usually works',
      questions: 'Questions people ask',
      back: 'All guides',
      note: 'This guide is general information, not legal advice, and may not reflect the most recent changes in the law. Every situation is different; for advice about your own situation, consult a licensed attorney.',
      others: 'Other guides',
    },
    footer: {
      advertising: 'Attorney Advertising',
      disclaimer: 'Information on this site is general and is not legal advice. Prior results do not guarantee a similar outcome.',
      rights: 'All rights reserved.', privacy: 'Privacy policy',
    },
  },

  ru: {
    htmlLang: 'ru',
    metaTitle: 'Азиза Раджабова · Адвокат, Нью-Йорк',
    metaDescription:
      'Азиза Раджабова — адвокат в Нью-Йорке. Биография, публикации о конфиденциальности и защите данных и общие обзоры иммиграционного права США на русском, английском и узбекском.',
    nav: { areas: 'Обзоры', about: 'Об Азизе', pubs: 'Публикации', contact: 'Контакты' },
    name: 'Азиза Раджабова', mono: 'А.Р.',
    role: 'Адвокат (штат Нью-Йорк, США)',
    heroLead: 'Адвокат и юридический консультант, штат Нью-Йорк',
    heroCta: 'Читать обзоры',
    heroSecondary: 'Публикации',
    areasTitle: 'Обзоры',
    areasLead: 'Этот сайт носит исключительно образовательный характер и <strong>НЕ</strong> является юридической консультацией.',
    areas: [
      { title: 'Семейная иммиграция', body: 'Грин-карта через брак, виза невесты K-1 и петиции I-130 для родственников.' },
      { title: 'Рабочие и талант-визы', body: 'O-1, EB-1, EB-2 NIW, H-1B и L-1: сравнение основных путей.' },
    ],
    aboutTitle: 'Об Азизе',
    contactTitle: 'Контакты',
    contactLead: 'Для приглашений выступить, общественных мероприятий, запросов СМИ и профессионального сотрудничества.',
    contactLinkedIn: 'Связаться в LinkedIn',
    contactEmail: 'Эл. почта',
    worksAt: 'Место работы',
    phone: 'Телефон',
    contactNote:
      'Этот сайт не предлагает юридических услуг и не принимает юридических запросов. Обращение к Азизе не создаёт отношений адвоката и клиента. Пожалуйста, не отправляйте конфиденциальную информацию.',
    svc: {
      kicker: 'Обзор',
      who: 'Кому будет полезен этот обзор',
      how: 'Как это обычно проходит',
      questions: 'Частые вопросы',
      back: 'Все обзоры',
      note: 'Этот обзор содержит общую информацию, не является юридической консультацией и может не отражать последние изменения в законодательстве. Каждая ситуация индивидуальна; за советом по своей ситуации обратитесь к лицензированному адвокату.',
      others: 'Другие обзоры',
    },
    footer: {
      advertising: 'Реклама адвокатских услуг (Attorney Advertising)',
      disclaimer: 'Информация на сайте носит общий характер и не является юридической консультацией. Прошлые результаты не гарантируют аналогичного исхода.',
      rights: 'Все права защищены.', privacy: 'Политика конфиденциальности',
    },
  },

  uz: {
    htmlLang: 'uz-Latn',
    metaTitle: 'Aziza Rajabova · Advokat, Nyu-York',
    metaDescription:
      'Aziza Rajabova Nyu-Yorkdagi advokat. Tarjimai hol, maxfiylik va maʼlumotlar himoyasi boʻyicha nashrlar hamda AQSH immigratsiya huquqi boʻyicha oʻzbek, rus va ingliz tillarida umumiy qoʻllanmalar.',
    nav: { areas: 'Qoʻllanmalar', about: 'Aziza haqida', pubs: 'Nashrlar', contact: 'Aloqa' },
    name: 'Aziza Rajabova', mono: 'A.R.',
    role: 'Advokat (Nyu-York shtati, AQSH)',
    heroLead: 'Advokat va huquqiy maslahatchi, Nyu-York shtati',
    heroCta: 'Qoʻllanmalarni oʻqish',
    heroSecondary: 'Nashrlar',
    areasTitle: 'Qoʻllanmalar',
    areasLead: 'Ushbu veb-saytdagi barcha maʼlumotlar faqat tanishish va axborot berish uchun moʻljallangan. Ular <strong>rasmiy yuridik maslahat emas</strong> va muayyan vaziyatlar boʻyicha huquqiy xulosa oʻrnini bosa olmaydi. Aniq huquqiy yordam olish uchun malakali yurist yoki advokatga murojaat qilishingiz tavsiya etiladi.',
    areas: [
      { title: 'Oilaviy immigratsiya', body: 'Nikoh orqali grin karta, K-1 kelin-kuyov vizasi va qarindoshlar uchun I-130 petitsiyalari.' },
      { title: 'Ish va isteʼdod vizalari', body: 'O-1, EB-1, EB-2 NIW, H-1B va L-1: asosiy yoʻllarni solishtirish.' },
    ],
    aboutTitle: 'Aziza haqida',
    contactTitle: 'Aloqa',
    contactLead: 'Chiqish qilishga taklif, jamoat tadbirlari, matbuot soʻrovlari va professional hamkorlik uchun.',
    contactLinkedIn: 'LinkedIn orqali bogʻlanish',
    contactEmail: 'Elektron pochta',
    worksAt: 'Ish joyi',
    phone: 'Telefon',
    contactNote:
      'Ushbu sayt huquqiy xizmat koʻrsatmaydi va huquqiy murojaatlarni qabul qilmaydi. Aziza bilan bogʻlanish advokat va mijoz munosabatlarini yuzaga keltirmaydi. Iltimos, maxfiy maʼlumot yubormang.',
    svc: {
      kicker: 'Qoʻllanma',
      who: 'Bu qoʻllanma kimlar uchun',
      how: 'Odatda qanday kechadi',
      questions: 'Koʻp beriladigan savollar',
      back: 'Barcha qoʻllanmalar',
      note: 'Ushbu qoʻllanma umumiy maʼlumot boʻlib, huquqiy maslahat emas va qonundagi soʻnggi oʻzgarishlarni aks ettirmasligi mumkin. Har bir vaziyat oʻziga xos; oʻz vaziyatingiz boʻyicha maslahat uchun litsenziyaga ega advokatga murojaat qiling.',
      others: 'Boshqa qoʻllanmalar',
    },
    footer: {
      advertising: 'Advokatlik xizmatlari reklamasi (Attorney Advertising)',
      disclaimer: 'Saytdagi maʼlumotlar umumiy xarakterga ega va huquqiy maslahat hisoblanmaydi. Oldingi natijalar shunga oʻxshash natijani kafolatlamaydi.',
      rights: 'Barcha huquqlar himoyalangan.', privacy: 'Maxfiylik siyosati',
    },
  },
};
