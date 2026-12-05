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
export const CONTACT_EMAIL = '';

type Copy = {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  nav: { areas: string; about: string; pubs: string; contact: string };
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
  contactNote: string;
  footer: { advertising: string; disclaimer: string; rights: string; privacy: string };
  svc: { kicker: string; who: string; how: string; questions: string; back: string; note: string; others: string };
};

export const ui: Record<Lang, Copy> = {
  en: {
    htmlLang: 'en',
    metaTitle: 'Aziza Rajabova · Attorney, New York',
    metaDescription:
      'Aziza Rajabova is a New York attorney. Biography, publications on privacy and data protection, and general guides to U.S. immigration and New York family law in English, Russian and Uzbek.',
    nav: { areas: 'Guides', about: 'About', pubs: 'Publications', contact: 'Contact' },
    role: 'Attorney · New York',
    heroLead:
      'New York attorney. Her work and writing focus on U.S. immigration, New York family law and data privacy, in English, Russian and Uzbek.',
    heroCta: 'Read the guides',
    heroSecondary: 'Publications',
    areasTitle: 'Guides',
    areasLead: 'Plain-language overviews of U.S. immigration and New York family law, and the questions where the two meet. General information only, not legal advice.',
    areas: [
      { title: 'Family immigration', body: 'Marriage-based green cards, K-1 fiancé(e) visas and I-130 petitions for relatives.' },
      { title: 'Work & talent visas', body: 'O-1, EB-1, EB-2 NIW, H-1B and L-1: how the main routes compare.' },
      { title: 'New York family law', body: 'How divorce and separation work in New York, stage by stage.' },
      { title: 'Divorce & immigration status', body: 'Conditional green cards, divorce and the I-751 waiver.' },
    ],
    aboutTitle: 'About Aziza',
    contactTitle: 'Contact',
    contactLead: 'For speaking invitations, community events, media requests and professional collaboration.',
    contactLinkedIn: 'Connect on LinkedIn',
    contactEmail: 'Email',
    contactNote:
      'This site does not offer legal services or accept legal inquiries. Contacting Aziza through this site or LinkedIn does not create an attorney-client relationship. Please do not send confidential information.',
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
      'Азиза Раджабова — адвокат в Нью-Йорке. Биография, публикации о конфиденциальности и защите данных и общие обзоры иммиграционного права США и семейного права Нью-Йорка на русском, английском и узбекском.',
    nav: { areas: 'Обзоры', about: 'Об Азизе', pubs: 'Публикации', contact: 'Контакты' },
    role: 'Адвокат (штат Нью-Йорк, США)',
    heroLead:
      'Адвокат в Нью-Йорке. Её работа и публикации посвящены иммиграционному праву США, семейному праву Нью-Йорка и защите данных, на английском, русском и узбекском языках.',
    heroCta: 'Читать обзоры',
    heroSecondary: 'Публикации',
    areasTitle: 'Обзоры',
    areasLead: 'Понятные обзоры иммиграционного права США и семейного права Нью-Йорка, а также вопросов на их стыке. Только общая информация, не юридическая консультация.',
    areas: [
      { title: 'Семейная иммиграция', body: 'Грин-карта через брак, виза невесты K-1 и петиции I-130 для родственников.' },
      { title: 'Рабочие и талант-визы', body: 'O-1, EB-1, EB-2 NIW, H-1B и L-1: сравнение основных путей.' },
      { title: 'Семейное право Нью-Йорка', body: 'Как проходят развод и раздельное проживание в Нью-Йорке, по этапам.' },
      { title: 'Развод и иммиграционный статус', body: 'Условная грин-карта, развод и I-751 waiver.' },
    ],
    aboutTitle: 'Об Азизе',
    contactTitle: 'Контакты',
    contactLead: 'Для приглашений выступить, общественных мероприятий, запросов СМИ и профессионального сотрудничества.',
    contactLinkedIn: 'Связаться в LinkedIn',
    contactEmail: 'Email',
    contactNote:
      'Этот сайт не предлагает юридических услуг и не принимает юридических запросов. Обращение к Азизе через этот сайт или LinkedIn не создаёт отношений адвоката и клиента. Пожалуйста, не отправляйте конфиденциальную информацию.',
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
      advertising: 'Attorney Advertising (реклама адвокатских услуг)',
      disclaimer: 'Информация на сайте носит общий характер и не является юридической консультацией. Прошлые результаты не гарантируют аналогичного исхода.',
      rights: 'Все права защищены.', privacy: 'Политика конфиденциальности',
    },
  },

  uz: {
    htmlLang: 'uz-Latn',
    metaTitle: 'Aziza Rajabova · Advokat, Nyu-York',
    metaDescription:
      'Aziza Rajabova Nyu-Yorkdagi advokat. Tarjimai hol, maxfiylik va maʼlumotlar himoyasi boʻyicha nashrlar hamda AQSH immigratsiya huquqi va Nyu-York oila huquqi boʻyicha oʻzbek, rus va ingliz tillarida umumiy qoʻllanmalar.',
    nav: { areas: 'Qoʻllanmalar', about: 'Aziza haqida', pubs: 'Nashrlar', contact: 'Aloqa' },
    role: 'Advokat (Nyu-York shtati, AQSH)',
    heroLead:
      'Nyu-Yorkdagi advokat. Uning faoliyati va maqolalari AQSH immigratsiya huquqi, Nyu-York oila huquqi va maʼlumotlar himoyasiga bagʻishlangan, ingliz, rus va oʻzbek tillarida.',
    heroCta: 'Qoʻllanmalarni oʻqish',
    heroSecondary: 'Nashrlar',
    areasTitle: 'Qoʻllanmalar',
    areasLead: 'AQSH immigratsiya huquqi va Nyu-York oila huquqi hamda ular kesishgan masalalar boʻyicha tushunarli sharhlar. Faqat umumiy maʼlumot, huquqiy maslahat emas.',
    areas: [
      { title: 'Oilaviy immigratsiya', body: 'Nikoh orqali grin karta, K-1 kelin-kuyov vizasi va qarindoshlar uchun I-130 petitsiyalari.' },
      { title: 'Ish va isteʼdod vizalari', body: 'O-1, EB-1, EB-2 NIW, H-1B va L-1: asosiy yoʻllarni solishtirish.' },
      { title: 'Nyu-York oila huquqi', body: 'Nyu-Yorkda ajrashish va alohida yashash qanday kechadi, bosqichma-bosqich.' },
      { title: 'Ajrashish va immigratsiya maqomi', body: 'Shartli grin karta, ajrashish va I-751 waiver.' },
    ],
    aboutTitle: 'Aziza haqida',
    contactTitle: 'Aloqa',
    contactLead: 'Chiqish qilishga taklif, jamoat tadbirlari, matbuot soʻrovlari va professional hamkorlik uchun.',
    contactLinkedIn: 'LinkedIn orqali bogʻlanish',
    contactEmail: 'Email',
    contactNote:
      'Ushbu sayt huquqiy xizmat koʻrsatmaydi va huquqiy murojaatlarni qabul qilmaydi. Aziza bilan ushbu sayt yoki LinkedIn orqali bogʻlanish advokat va mijoz munosabatlarini yuzaga keltirmaydi. Iltimos, maxfiy maʼlumot yubormang.',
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
      advertising: 'Attorney Advertising (advokatlik xizmatlari reklamasi)',
      disclaimer: 'Saytdagi maʼlumotlar umumiy xarakterga ega va huquqiy maslahat hisoblanmaydi. Oldingi natijalar shunga oʻxshash natijani kafolatlamaydi.',
      rights: 'Barcha huquqlar himoyalangan.', privacy: 'Maxfiylik siyosati',
    },
  },
};
