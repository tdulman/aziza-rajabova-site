// Informational guides (general information, not legal advice). Order matches `areas` in ui.ts.
// DRAFT: legal content must be reviewed by Aziza before launch.
import type { Lang } from './ui';

type ServiceCopy = {
  title: string;
  metaDescription: string;
  intro: string;
  who: string[];
  steps: { title: string; body: string }[];
  faq: { q: string; a: string }[];
};

// published / modified: ISO dates for structured data. Update `modified` whenever a guide's text changes.
export type Service = { slug: string; published: string; modified: string } & Record<Lang, ServiceCopy>;

export const services: Service[] = [
  {
    slug: 'family-immigration',
    published: '2026-12-12',
    modified: '2026-12-12',
    en: {
      title: 'Family immigration',
      metaDescription: 'Marriage-based green cards, K-1 fiancé(e) visas and I-130 family petitions: a general guide in English, Russian and Uzbek.',
      intro: 'Bringing a spouse, fiancé(e) or close relative to the United States, or securing their status here, follows a set of clear steps. This guide gives a general overview of the main routes.',
      who: [
        'U.S. citizens or green card holders who want to sponsor a spouse, child or parent',
        'Couples planning to marry in the U.S. on a K-1 fiancé(e) visa',
        'Spouses who are already in the U.S. and want to apply for a green card here',
      ],
      steps: [
        { title: 'Choosing the route', body: 'The starting point is where each person lives, their current status and the relationship. That decides whether the case is processed inside the U.S. or through a consulate abroad.' },
        { title: 'Petition and evidence', body: 'The sponsoring relative files a petition (usually Form I-130, or I-129F for a fiancé(e)) with evidence that the relationship is genuine.' },
        { title: 'Green card or visa stage', body: 'After approval, the case moves to an adjustment of status in the U.S. or a visa interview abroad, including the financial sponsorship forms.' },
        { title: 'After approval', body: 'If the marriage was less than two years old, the first green card is conditional, and a separate filing to remove the conditions is due before it expires.' },
      ],
      faq: [
        { q: 'How long after entering on a K-1 visa do we need to marry?', a: 'Within 90 days of entry. After the marriage, the spouse applies for a green card from inside the U.S.' },
        { q: 'Can a green card holder sponsor a spouse?', a: 'Yes, permanent residents can file for a spouse and unmarried children, although waiting times can be longer than for U.S. citizens.' },
      ],
    },
    ru: {
      title: 'Семейная иммиграция',
      metaDescription: 'Грин-карта через брак, виза невесты K-1 и семейные петиции I-130: общий обзор на русском, английском и узбекском.',
      intro: 'Перевезти супруга, жениха или невесту либо близкого родственника в США или оформить его статус здесь можно по понятным шагам. В этом обзоре в общих чертах описаны основные пути.',
      who: [
        'Граждане США и владельцы грин-карты, которые хотят спонсировать супруга, ребёнка или родителя',
        'Пары, планирующие пожениться в США по визе невесты K-1',
        'Супруги, которые уже находятся в США и хотят подать на грин-карту здесь',
      ],
      steps: [
        { title: 'Выбор пути', body: 'Отправная точка: где живёт каждый из супругов, их текущий статус и характер отношений. От этого зависит, проходит ли оформление в США или через консульство за рубежом.' },
        { title: 'Петиция и доказательства', body: 'Родственник-спонсор подаёт петицию (обычно форму I-130, для жениха или невесты I-129F) с доказательствами реальности отношений.' },
        { title: 'Этап грин-карты или визы', body: 'После одобрения дело переходит к смене статуса в США или к визовому интервью за рубежом, включая формы финансового спонсорства.' },
        { title: 'После одобрения', body: 'Если браку меньше двух лет, первая грин-карта условная, и до окончания её срока нужно отдельно подать на снятие условий.' },
      ],
      faq: [
        { q: 'Через какое время после въезда по визе K-1 нужно пожениться?', a: 'В течение 90 дней после въезда. После свадьбы супруг подаёт на грин-карту, находясь в США.' },
        { q: 'Может ли владелец грин-карты спонсировать супруга?', a: 'Да, постоянные жители могут подать петицию на супруга и неженатых детей, хотя ожидание может быть дольше, чем у граждан США.' },
      ],
    },
    uz: {
      title: 'Oilaviy immigratsiya',
      metaDescription: 'Nikoh orqali grin karta, K-1 kelin-kuyov vizasi va I-130 oilaviy petitsiyalari: oʻzbek, rus va ingliz tillarida umumiy qoʻllanma.',
      intro: 'Turmush oʻrtogʻingiz, kelin yoki kuyovingiz yoxud yaqin qarindoshingizni AQSHga olib kelish yoki uning shu yerdagi maqomini rasmiylashtirish, aniq qadamlardan iborat. Ushbu qoʻllanmada asosiy yoʻllar umumiy tarzda tushuntiriladi.',
      who: [
        'Turmush oʻrtogʻi, farzandi yoki ota-onasiga homiylik qilmoqchi boʻlgan AQSH fuqarolari va grin karta egalari',
        'K-1 vizasi bilan AQSHda turmush qurishni rejalashtirgan juftliklar',
        'AQSHda boʻlgan va grin kartaga shu yerda topshirmoqchi boʻlgan turmush oʻrtoqlar',
      ],
      steps: [
        { title: 'Yoʻlni tanlash', body: 'Boshlangʻich nuqta: har bir tomon qayerda yashashi, hozirgi maqomi va munosabatlar turi. Shunga qarab ish AQSHda yoki xorijdagi konsullik orqali koʻriladi.' },
        { title: 'Petitsiya va dalillar', body: 'Homiy qarindosh munosabatlar haqiqiyligini koʻrsatuvchi dalillar bilan petitsiya (odatda I-130, kelin-kuyov uchun I-129F) topshiradi.' },
        { title: 'Grin karta yoki viza bosqichi', body: 'Tasdiqdan soʻng ish AQSHda maqomni oʻzgartirish yoki xorijda viza suhbatiga oʻtadi, moliyaviy homiylik shakllari ham shu jumladan.' },
        { title: 'Tasdiqdan keyin', body: 'Agar nikoh ikki yildan kam boʻlsa, birinchi grin karta shartli boʻladi va uning muddati tugashidan oldin shartlarni olib tashlash uchun alohida ariza topshiriladi.' },
      ],
      faq: [
        { q: 'K-1 vizasi bilan kirgandan keyin qancha vaqt ichida turmush qurish kerak?', a: 'Kirgandan keyin 90 kun ichida. Toʻydan soʻng turmush oʻrtoq AQSH ichida grin kartaga topshiradi.' },
        { q: 'Grin karta egasi turmush oʻrtogʻiga homiylik qila oladimi?', a: 'Ha, doimiy rezidentlar turmush oʻrtogʻi va turmush qurmagan farzandlari uchun petitsiya topshira oladi, ammo kutish AQSH fuqarolarinikidan uzoqroq boʻlishi mumkin.' },
      ],
    },
  },
  {
    slug: 'work-and-talent-visas',
    published: '2026-12-12',
    modified: '2026-12-12',
    en: {
      title: 'Work & talent visas',
      metaDescription: 'O-1, EB-1, EB-2 NIW, H-1B and L-1: choosing a U.S. work or talent visa route: a general guide in English, Russian and Uzbek.',
      intro: 'Professionals, researchers, founders and artists often have more than one possible route to work in the U.S. The right choice depends on a person’s record, employer and long-term plans. This guide compares the main options in general terms.',
      who: [
        'Professionals with an employer in the U.S. or a job offer',
        'Researchers, artists, athletes and founders with a strong record in their field',
        'Managers and specialists transferring within an international company',
      ],
      steps: [
        { title: 'Profile review', body: 'Education, work history, achievements and any employer together show which categories are realistic.' },
        { title: 'Comparing routes', body: 'For example O-1 or H-1B for temporary work, and EB-1A or EB-2 NIW for a green card without an employer sponsor in some cases.' },
        { title: 'Building the evidence', body: 'Talent categories depend on evidence: publications, awards, press, recommendation letters and proof of your impact.' },
        { title: 'Filing and follow-up', body: 'After the petition is filed, USCIS may issue a request for evidence. Once it is approved, the next step in status is planned well before the expiry date.' },
      ],
      faq: [
        { q: 'Do I need an employer for a green card?', a: 'Not always. EB-1A (extraordinary ability) and EB-2 National Interest Waiver allow some people to petition for themselves.' },
        { q: 'Is the H-1B visa decided by lottery?', a: 'Most new H-1B cases are subject to an annual cap and selection process. Some employers, such as universities, are exempt.' },
      ],
    },
    ru: {
      title: 'Рабочие и талант-визы',
      metaDescription: 'O-1, EB-1, EB-2 NIW, H-1B и L-1: выбор рабочей визы или визы для талантов в США: общий обзор на русском, английском и узбекском.',
      intro: 'У специалистов, исследователей, основателей бизнеса и людей искусства часто есть несколько путей для работы в США. Правильный выбор зависит от достижений, работодателя и долгосрочных планов. В этом обзоре основные варианты сравниваются в общих чертах.',
      who: [
        'Специалисты с работодателем в США или предложением о работе',
        'Исследователи, люди искусства, спортсмены и основатели бизнеса с сильными достижениями',
        'Руководители и специалисты, переводящиеся внутри международной компании',
      ],
      steps: [
        { title: 'Анализ профиля', body: 'Образование, опыт работы, достижения и наличие работодателя показывают, какие категории реалистичны.' },
        { title: 'Сравнение путей', body: 'Например, O-1 или H-1B для временной работы, а EB-1A или EB-2 NIW для грин-карты, в некоторых случаях без спонсора-работодателя.' },
        { title: 'Сбор доказательств', body: 'Категории для талантов зависят от доказательств: публикации, награды, пресса, рекомендательные письма и подтверждение вашего влияния.' },
        { title: 'Подача и сопровождение', body: 'После подачи петиции Служба гражданства и иммиграции США может запросить дополнительные доказательства. После одобрения следующий шаг по статусу планируется заранее, до истечения срока.' },
      ],
      faq: [
        { q: 'Нужен ли работодатель для грин-карты?', a: 'Не всегда. EB-1A (выдающиеся способности) и EB-2 NIW (освобождение в национальных интересах) позволяют некоторым подавать петицию самостоятельно.' },
        { q: 'H-1B разыгрывается в лотерею?', a: 'Большинство новых заявок H-1B подпадают под ежегодную квоту и отбор. Некоторые работодатели, например университеты, освобождены от квоты.' },
      ],
    },
    uz: {
      title: 'Ish va isteʼdod vizalari',
      metaDescription: 'O-1, EB-1, EB-2 NIW, H-1B va L-1: AQSHda ish yoki isteʼdod vizasi yoʻlini tanlash: oʻzbek, rus va ingliz tillarida umumiy qoʻllanma.',
      intro: 'Mutaxassislar, tadqiqotchilar, tadbirkorlar va sanʼatkorlarning AQSHda ishlash uchun koʻpincha bir nechta yoʻli boʻladi. Toʻgʻri tanlov yutuqlar, ish beruvchi va uzoq muddatli rejalarga bogʻliq. Ushbu qoʻllanmada asosiy variantlar umumiy tarzda solishtiriladi.',
      who: [
        'AQSHda ish beruvchisi yoki ish taklifi boʻlgan mutaxassislar',
        'Oʻz sohasida kuchli yutuqlarga ega tadqiqotchilar, sanʼatkorlar, sportchilar va tadbirkorlar',
        'Xalqaro kompaniya ichida koʻchirilayotgan rahbarlar va mutaxassislar',
      ],
      steps: [
        { title: 'Profilni koʻrib chiqish', body: 'Taʼlim, ish tajribasi, yutuqlar va ish beruvchi mavjudligi qaysi toifalar real ekanini koʻrsatadi.' },
        { title: 'Yoʻllarni solishtirish', body: 'Masalan, vaqtinchalik ish uchun O-1 yoki H-1B, grin karta uchun esa baʼzi hollarda ish beruvchisiz EB-1A yoki EB-2 NIW.' },
        { title: 'Dalillarni toʻplash', body: 'Isteʼdod toifalari dalillarga tayanadi: nashrlar, mukofotlar, matbuot, tavsiya xatlari va taʼsiringizni tasdiqlovchi hujjatlar.' },
        { title: 'Topshirish va kuzatish', body: 'Petitsiya topshirilgach, AQSH Fuqarolik va immigratsiya xizmati qoʻshimcha dalil soʻrashi mumkin. Tasdiqdan soʻng maqomdagi keyingi qadam muddat tugashidan ancha oldin rejalashtiriladi.' },
      ],
      faq: [
        { q: 'Grin karta uchun ish beruvchi kerakmi?', a: 'Har doim emas. EB-1A (favqulodda qobiliyat) va EB-2 NIW (milliy manfaatlar asosida istisno) baʼzi odamlarga oʻzlari uchun petitsiya topshirish imkonini beradi.' },
        { q: 'H-1B lotereya orqali hal qilinadimi?', a: 'Yangi H-1B arizalarining aksariyati yillik kvota va tanlovga tushadi. Universitetlar kabi baʼzi ish beruvchilar kvotadan ozod.' },
      ],
    },
  },
];
