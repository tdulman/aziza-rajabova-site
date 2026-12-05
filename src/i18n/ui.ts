// Site copy for all three languages.
// DRAFT: every factual claim (title, firm, admissions, practice areas, timelines)
// must be confirmed by Aziza / the firm before launch.

export const languages = { en: 'English', ru: 'Русский', uz: 'Oʻzbekcha' } as const;
export type Lang = keyof typeof languages;
export const paths: Record<Lang, string> = { en: '/', ru: '/ru/', uz: '/uz/' };
export const privacyPath = (lang: Lang) => `${paths[lang]}privacy/`;
export const servicePath = (lang: Lang, slug: string) => `${paths[lang]}services/${slug}/`;

type Copy = {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  nav: { areas: string; about: string; how: string; faq: string; contact: string };
  role: string;
  heroTitle: string;
  heroLead: string;
  heroCta: string;
  heroSecondary: string;
  portraitNote: string;
  greetings: [string, string, string];
  langTitle: string;
  langLead: string;
  langCards: { title: string; body: string }[];
  areasTitle: string;
  areasLead: string;
  areas: { title: string; body: string }[];
  areasMore: string;
  howTitle: string;
  steps: { title: string; body: string }[];
  aboutTitle: string;
  aboutBody: string[];
  aboutFacts: { label: string; value: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  contactTitle: string;
  contactLead: string;
  form: {
    name: string; contact: string; contactHint: string; lang: string; topic: string;
    topics: string[]; message: string; messageHint: string; consent: string; submit: string; sent: string;
  };
  footer: { advertising: string; disclaimer: string; rights: string; privacy: string };
  svc: { who: string; how: string; prepare: string; questions: string; ctaTitle: string; ctaBody: string; back: string; note: string; others: string };
};

export const ui: Record<Lang, Copy> = {
  en: {
    htmlLang: 'en',
    metaTitle: 'Aziza Rajabova · Attorney, New York · English, Russian, Uzbek',
    metaDescription:
      'Aziza Rajabova advises individuals and families on U.S. immigration and New York family law, in English, Russian and Uzbek.',
    nav: { areas: 'Practice areas', about: 'About', how: 'Publications', faq: 'Questions', contact: 'Contact' },
    role: 'Attorney · New York',
    heroTitle: 'U.S. immigration and New York family law, explained in your language.',
    heroLead:
      'Aziza Rajabova advises individuals and families from the first question to the final filing, and explains each step before you decide.',
    heroCta: 'Request a consultation',
    heroSecondary: 'See practice areas',
    portraitNote: 'Portrait coming soon',
    greetings: ['Hello', 'Здравствуйте', 'Assalomu alaykum'],
    langTitle: 'Three languages, one conversation',
    langLead: 'Choose the language you are most comfortable in. You can switch at any point; nothing gets lost in translation.',
    langCards: [
      { title: 'English', body: 'Meetings, documents and updates in English.' },
      { title: 'Русский', body: 'Консультации и разъяснения на русском языке.' },
      { title: 'Oʻzbekcha', body: 'Maslahat va tushuntirishlar oʻzbek tilida.' },
    ],
    areasTitle: 'Practice areas',
    areasLead: 'U.S. immigration and New York family law, and the questions where the two meet.',
    areas: [
      { title: "Family immigration", body: "Marriage-based green cards, K-1 fiancé(e) visas and I-130 petitions for relatives." },
      { title: "Work & talent visas", body: "O-1, EB-1, EB-2 NIW, H-1B and L-1: choosing the route that fits your career." },
      { title: "New York family law", body: "Divorce, separation and agreements, handled with discretion." },
      { title: "Divorce & immigration status", body: "Conditional green card and divorce: what the I-751 waiver means for you." },
    ],
    areasMore: 'Not sure your situation fits? Write anyway and we will tell you whether we can help.',
    howTitle: 'How we work',
    steps: [
      { title: 'You send a short note', body: 'A few lines about your situation are enough. Please do not send confidential details yet.' },
      { title: 'We reply in your language', body: 'Within a few business days, to arrange a first conversation.' },
      { title: 'We talk it through', body: 'You leave knowing your options, the likely costs and the next step.' },
    ],
    aboutTitle: 'About Aziza',
    aboutBody: [
      "I was born in Jizzakh, studied international law in Tashkent and earned my LL.M. at Penn State Law. I know how much harder a legal problem feels when the explanations are not in your own language, so every client can choose English, Russian or Uzbek.",
      "My practice focuses on U.S. immigration and New York family law, and especially on where the two meet. I listen first, explain clearly and keep you informed at every step.",
    ],
    aboutFacts: [
      { label: "Admitted", value: "New York, 2026" },
      { label: "Education", value: "LL.M., Penn State Law" },
      { label: "Languages", value: "English, Russian, Uzbek" },
    ],
    faqTitle: 'Common questions',
    faq: [
      { q: 'Is the first conversation free?', a: 'This depends on the matter. We will tell you clearly before any meeting whether there is a fee.' },
      { q: 'Can a family member join the meeting?', a: 'Yes. Many clients bring a relative. We will explain what that means for confidentiality.' },
      { q: 'Do you meet online?', a: 'Yes, by video call, or in person in Manhattan by appointment.' },
      { q: 'Does sending the form make me a client?', a: 'No. An attorney-client relationship begins only after we have both agreed to it in writing.' },
    ],
    contactTitle: 'Request a consultation',
    contactLead: 'Keep it short and general. Requests are reviewed by the Manhattan law firm where Aziza practises, and any engagement is made with the firm in writing.',
    form: {
      name: 'Your name', contact: 'Email or phone', contactHint: 'However you prefer to be reached.',
      lang: 'Preferred language', topic: 'Topic',
      topics: ["Family immigration", "Work & talent visas", "Family law / divorce", "Divorce & green card", "Something else"],
      message: 'A few words about your situation', messageHint: 'Please do not include confidential or sensitive details.',
      consent: 'I understand that sending this form does not create an attorney-client relationship, and I will not send confidential details until the firm confirms it can help (it first checks for conflicts of interest).',
      submit: 'Send request', sent: 'Preview only: this form is not connected yet, so nothing was sent.',
    },
    svc: { who: 'Who this is for', how: 'How it usually works', prepare: 'Helpful to have for a first conversation', questions: 'Questions people ask', ctaTitle: 'Talk it through in your language', ctaBody: 'Send a short, general note. We will reply to arrange a first conversation.', back: 'All practice areas', note: 'This page is general information, not legal advice. Every case is different.', others: 'Other practice areas' },
    footer: {
      advertising: 'Attorney Advertising',
      disclaimer: 'Information on this site is general and is not legal advice. Prior results do not guarantee a similar outcome.',
      rights: 'All rights reserved.', privacy: 'Privacy policy',
    },
  },

  ru: {
    htmlLang: 'ru',
    metaTitle: 'Азиза Раджабова · Адвокат, Нью-Йорк · русский, английский, узбекский',
    metaDescription:
      'Азиза Раджабова консультирует частных лиц и семьи по иммиграционному праву США и семейному праву Нью-Йорка на русском, английском и узбекском языках.',
    nav: { areas: 'Услуги', about: 'Об Азизе', how: 'Публикации', faq: 'Вопросы', contact: 'Связаться' },
    role: 'Адвокат (штат Нью-Йорк, США)',
    heroTitle: 'Иммиграционное право США и семейное право Нью-Йорка на понятном вам языке.',
    heroLead:
      'Азиза Раджабова сопровождает частных лиц и семьи от первого вопроса до подачи документов и объясняет каждый шаг до того, как вы примете решение.',
    heroCta: 'Записаться на консультацию',
    heroSecondary: 'Посмотреть услуги',
    portraitNote: 'Скоро здесь будет фото',
    greetings: ['Hello', 'Здравствуйте', 'Assalomu alaykum'],
    langTitle: 'Три языка, один разговор',
    langLead: 'Выберите язык, на котором вам удобнее. Его можно сменить в любой момент, ничего не потеряется при переводе.',
    langCards: [
      { title: 'English', body: 'Meetings, documents and updates in English.' },
      { title: 'Русский', body: 'Консультации и разъяснения на русском языке.' },
      { title: 'Oʻzbekcha', body: 'Maslahat va tushuntirishlar oʻzbek tilida.' },
    ],
    areasTitle: 'Направления практики',
    areasLead: 'Иммиграционное право США и семейное право Нью-Йорка, и вопросы на их стыке.',
    areas: [
      { title: "Семейная иммиграция", body: "Грин-карта через брак, виза невесты K-1 и петиции I-130 для родственников." },
      { title: "Рабочие и талант-визы", body: "O-1, EB-1, EB-2 NIW, H-1B и L-1: выбор пути, подходящего вашей карьере." },
      { title: "Семейное право Нью-Йорка", body: "Развод, раздельное проживание и соглашения, конфиденциально." },
      { title: "Развод и иммиграционный статус", body: "Условная грин-карта и развод: что означает для вас I-751 waiver." },
    ],
    areasMore: 'Не уверены, подходит ли ваша ситуация? Напишите, и мы скажем, сможем ли помочь.',
    howTitle: 'Как мы работаем',
    steps: [
      { title: 'Вы пишете короткое сообщение', body: 'Достаточно нескольких строк. Пожалуйста, пока не присылайте конфиденциальные данные.' },
      { title: 'Мы отвечаем на вашем языке', body: 'В течение нескольких рабочих дней, чтобы договориться о первой беседе.' },
      { title: 'Мы всё обсуждаем', body: 'Вы будете знать свои варианты, примерную стоимость и следующий шаг.' },
    ],
    aboutTitle: 'Об Азизе',
    aboutBody: [
      "Я родилась в Джизаке, изучала международное право в Ташкенте и получила степень LL.M. в Penn State Law. Я знаю, насколько тяжелее кажется юридическая проблема, когда объяснения звучат не на родном языке, поэтому каждый клиент может выбрать английский, русский или узбекский.",
      "Моя практика сосредоточена на иммиграционном праве США и семейном праве Нью-Йорка, особенно там, где они пересекаются. Я сначала слушаю, затем ясно объясняю и держу вас в курсе на каждом этапе.",
    ],
    aboutFacts: [
      { label: "Допуск", value: "Нью-Йорк, 2026" },
      { label: "Образование", value: "LL.M., Penn State Law" },
      { label: "Языки", value: "английский, русский, узбекский" },
    ],
    faqTitle: 'Частые вопросы',
    faq: [
      { q: 'Первая беседа бесплатная?', a: 'Это зависит от вопроса. До встречи мы ясно скажем, есть ли плата.' },
      { q: 'Может ли родственник присутствовать на встрече?', a: 'Да, многие клиенты приходят с близкими. Мы объясним, как это влияет на конфиденциальность.' },
      { q: 'Можно ли встретиться онлайн?', a: 'Да, по видеосвязи или лично на Манхэттене по предварительной записи.' },
      { q: 'Становлюсь ли я клиентом, отправив форму?', a: 'Нет. Отношения адвоката и клиента начинаются только после письменного согласия обеих сторон.' },
    ],
    contactTitle: 'Записаться на консультацию',
    contactLead: 'Пишите кратко и в общих словах. Заявки рассматривает юридическая фирма на Манхэттене, где практикует Азиза, а соглашение заключается с фирмой в письменной форме.',
    form: {
      name: 'Ваше имя', contact: 'Email или телефон', contactHint: 'Как вам удобнее, чтобы с вами связались.',
      lang: 'Предпочитаемый язык', topic: 'Тема',
      topics: ["Семейная иммиграция", "Рабочие и талант-визы", "Семейное право / развод", "Развод и грин-карта", "Другое"],
      message: 'Несколько слов о ситуации', messageHint: 'Пожалуйста, не указывайте конфиденциальные или чувствительные данные.',
      consent: 'Я понимаю, что отправка формы не создаёт отношений адвоката и клиента, и не буду отправлять конфиденциальные сведения, пока фирма не подтвердит, что может помочь (сначала она проверяет конфликт интересов).',
      submit: 'Отправить', sent: 'Это только превью: форма ещё не подключена, ничего не отправлено.',
    },
    svc: { who: 'Кому это подходит', how: 'Как это обычно проходит', prepare: 'Что полезно подготовить к первой беседе', questions: 'Частые вопросы', ctaTitle: 'Обсудите это на своём языке', ctaBody: 'Отправьте короткое общее сообщение. Мы ответим, чтобы договориться о первой беседе.', back: 'Все услуги', note: 'Эта страница содержит общую информацию и не является юридической консультацией. Каждый случай индивидуален.', others: 'Другие услуги' },
    footer: {
      advertising: 'Attorney Advertising (реклама адвокатских услуг)',
      disclaimer: 'Информация на сайте носит общий характер и не является юридической консультацией. Прошлые результаты не гарантируют аналогичного исхода.',
      rights: 'Все права защищены.', privacy: 'Политика конфиденциальности',
    },
  },

  uz: {
    htmlLang: 'uz-Latn',
    metaTitle: 'Aziza Rajabova · Advokat, Nyu-York · oʻzbek, rus, ingliz tillarida',
    metaDescription:
      'Aziza Rajabova jismoniy shaxslar va oilalarga AQSH immigratsiya huquqi va Nyu-York oila huquqi boʻyicha oʻzbek, rus va ingliz tillarida maslahat beradi.',
    nav: { areas: 'Xizmatlar', about: 'Aziza haqida', how: 'Nashrlar', faq: 'Savollar', contact: 'Bogʻlanish' },
    role: 'Advokat (Nyu-York shtati, AQSH)',
    heroTitle: 'AQSH immigratsiya huquqi va Nyu-York oila huquqi, oʻz tilingizda.',
    heroLead:
      'Aziza Rajabova jismoniy shaxslar va oilalarga birinchi savoldan hujjat topshirishgacha hamroh boʻladi va qaror qabul qilishingizdan oldin har bir qadamni tushuntiradi.',
    heroCta: 'Maslahatga yozilish',
    heroSecondary: 'Xizmatlarni koʻrish',
    portraitNote: 'Tez orada surat qoʻshiladi',
    greetings: ['Hello', 'Здравствуйте', 'Assalomu alaykum'],
    langTitle: 'Uch til, bitta suhbat',
    langLead: 'Oʻzingizga qulay tilni tanlang. Uni istalgan vaqtda almashtirishingiz mumkin, tarjimada hech narsa yoʻqolmaydi.',
    langCards: [
      { title: 'English', body: 'Meetings, documents and updates in English.' },
      { title: 'Русский', body: 'Консультации и разъяснения на русском языке.' },
      { title: 'Oʻzbekcha', body: 'Maslahat va tushuntirishlar oʻzbek tilida.' },
    ],
    areasTitle: 'Amaliyot yoʻnalishlari',
    areasLead: 'AQSH immigratsiya huquqi va Nyu-York oila huquqi, hamda ular kesishgan masalalar.',
    areas: [
      { title: "Oilaviy immigratsiya", body: "Nikoh orqali grin karta, K-1 kelin-kuyov vizasi va qarindoshlar uchun I-130 petitsiyalari." },
      { title: "Ish va isteʼdod vizalari", body: "O-1, EB-1, EB-2 NIW, H-1B va L-1: kareringizga mos yoʻlni tanlash." },
      { title: "Nyu-York oila huquqi", body: "Ajrashish, alohida yashash va kelishuvlar, maxfiylikka rioya qilgan holda." },
      { title: "Ajrashish va immigratsiya maqomi", body: "Shartli grin karta va ajrashish: I-751 waiver siz uchun nimani anglatadi." },
    ],
    areasMore: 'Vaziyatingiz mos kelishiga ishonchingiz komil emasmi? Baribir yozing, yordam bera olishimizni aytamiz.',
    howTitle: 'Qanday ishlaymiz',
    steps: [
      { title: 'Siz qisqa xabar yuborasiz', body: 'Bir necha qator yetarli. Iltimos, hozircha maxfiy maʼlumotlarni yubormang.' },
      { title: 'Sizning tilingizda javob beramiz', body: 'Bir necha ish kuni ichida, birinchi suhbatni kelishib olish uchun.' },
      { title: 'Hammasini muhokama qilamiz', body: 'Imkoniyatlaringiz, taxminiy xarajatlar va keyingi qadamni bilib ketasiz.' },
    ],
    aboutTitle: 'Aziza haqida',
    aboutBody: [
      "Men Jizzaxda tugʻilganman, Toshkentda xalqaro huquqni oʻrganganman va Penn State Law'da LL.M. darajasini olganman. Tushuntirishlar ona tilingizda boʻlmasa, huquqiy muammo qanchalik ogʻirroq tuyulishini bilaman, shuning uchun har bir mijoz ingliz, rus yoki oʻzbek tilini tanlashi mumkin.",
      "Amaliyotim AQSH immigratsiya huquqi va Nyu-York oila huquqiga, ayniqsa ular kesishadigan joyga qaratilgan. Avval tinglayman, aniq tushuntiraman va har bir bosqichda sizni xabardor qilib boraman.",
    ],
    aboutFacts: [
      { label: "Litsenziya", value: "Nyu-York, 2026" },
      { label: "Taʼlim", value: "LL.M., Penn State Law" },
      { label: "Tillar", value: "ingliz, rus, oʻzbek" },
    ],
    faqTitle: 'Koʻp beriladigan savollar',
    faq: [
      { q: 'Birinchi suhbat bepulmi?', a: 'Bu masalaga bogʻliq. Uchrashuvdan oldin toʻlov bor-yoʻqligini aniq aytamiz.' },
      { q: 'Uchrashuvga oila aʼzosi qatnashishi mumkinmi?', a: 'Ha, koʻp mijozlar yaqinlari bilan keladi. Bu maxfiylikka qanday taʼsir qilishini tushuntiramiz.' },
      { q: 'Onlayn uchrashsa boʻladimi?', a: 'Ha, video qoʻngʻiroq orqali yoki oldindan kelishilgan holda Manhettenda shaxsan.' },
      { q: 'Shaklni yuborsam, mijozga aylanamanmi?', a: 'Yoʻq. Advokat va mijoz munosabatlari faqat ikki tomon yozma ravishda kelishgandan keyin boshlanadi.' },
    ],
    contactTitle: 'Maslahatga yozilish',
    contactLead: 'Qisqa va umumiy yozing. Murojaatlarni Aziza faoliyat yurituvchi Manhettendagi yuridik firma koʻrib chiqadi, kelishuv esa firma bilan yozma ravishda tuziladi.',
    form: {
      name: 'Ismingiz', contact: 'Email yoki telefon', contactHint: 'Siz bilan qanday bogʻlanish qulay boʻlsa.',
      lang: 'Afzal koʻrgan til', topic: 'Mavzu',
      topics: ["Oilaviy immigratsiya", "Ish va isteʼdod vizalari", "Oila huquqi / ajrashish", "Ajrashish va grin karta", "Boshqa"],
      message: 'Vaziyatingiz haqida bir necha soʻz', messageHint: 'Iltimos, maxfiy yoki nozik maʼlumotlarni yozmang.',
      consent: 'Ushbu shaklni yuborish advokat va mijoz munosabatlarini yuzaga keltirmasligini tushunaman va firma yordam bera olishini tasdiqlamaguncha maxfiy maʼlumot yubormayman (firma avval manfaatlar toʻqnashuvini tekshiradi).',
      submit: 'Yuborish', sent: 'Bu faqat koʻrinish: shakl hali ulanmagan, hech narsa yuborilmadi.',
    },
    svc: { who: 'Bu kimlar uchun', how: 'Odatda qanday kechadi', prepare: 'Birinchi suhbatga tayyorlab qoʻyish foydali', questions: 'Koʻp beriladigan savollar', ctaTitle: 'Oʻz tilingizda muhokama qiling', ctaBody: 'Qisqa, umumiy xabar yuboring. Birinchi suhbatni kelishib olish uchun javob beramiz.', back: 'Barcha xizmatlar', note: 'Ushbu sahifa umumiy maʼlumot boʻlib, huquqiy maslahat emas. Har bir holat oʻziga xos.', others: 'Boshqa xizmatlar' },
    footer: {
      advertising: 'Attorney Advertising (advokatlik xizmatlari reklamasi)',
      disclaimer: 'Saytdagi maʼlumotlar umumiy xarakterga ega va huquqiy maslahat hisoblanmaydi. Oldingi natijalar shunga oʻxshash natijani kafolatlamaydi.',
      rights: 'Barcha huquqlar himoyalangan.', privacy: 'Maxfiylik siyosati',
    },
  },
};
