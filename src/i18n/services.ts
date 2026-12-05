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

export type Service = { slug: string } & Record<Lang, ServiceCopy>;

export const services: Service[] = [
  {
    slug: 'family-immigration',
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
        { title: 'Подача и сопровождение', body: 'После подачи петиции USCIS может запросить дополнительные доказательства. После одобрения следующий шаг по статусу планируется заранее, до истечения срока.' },
      ],
      faq: [
        { q: 'Нужен ли работодатель для грин-карты?', a: 'Не всегда. EB-1A (выдающиеся способности) и EB-2 National Interest Waiver позволяют некоторым подавать петицию самостоятельно.' },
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
        { title: 'Topshirish va kuzatish', body: 'Petitsiya topshirilgach, USCIS qoʻshimcha dalil soʻrashi mumkin. Tasdiqdan soʻng maqomdagi keyingi qadam muddat tugashidan ancha oldin rejalashtiriladi.' },
      ],
      faq: [
        { q: 'Grin karta uchun ish beruvchi kerakmi?', a: 'Har doim emas. EB-1A (favqulodda qobiliyat) va EB-2 National Interest Waiver baʼzi odamlarga oʻzlari uchun petitsiya topshirish imkonini beradi.' },
        { q: 'H-1B lotereya orqali hal qilinadimi?', a: 'Yangi H-1B arizalarining aksariyati yillik kvota va tanlovga tushadi. Universitetlar kabi baʼzi ish beruvchilar kvotadan ozod.' },
      ],
    },
  },
  {
    slug: 'new-york-family-law',
    en: {
      title: 'New York family law',
      metaDescription: 'Divorce, separation and family agreements in New York: a general guide in English, Russian and Uzbek.',
      intro: 'A divorce or separation is hard enough without struggling to follow the process in a second language. This guide explains in general terms how divorce works in New York and what each stage involves.',
      who: [
        'Spouses considering divorce or separation in New York',
        'Couples who agree and want an uncontested, orderly process',
        'People who married abroad and now live in New York',
      ],
      steps: [
        { title: 'Understanding the situation', body: 'Children, property, income and the goals of each spouse shape which path makes sense.' },
        { title: 'Residency and grounds', body: 'New York courts first check the residency requirements. The most common ground today is that the marriage has broken down for at least six months.' },
        { title: 'Agreement or court process', body: 'Many couples resolve the issues in a written settlement. If they cannot agree, the case proceeds as a contested divorce before the court.' },
        { title: 'Finalising', body: 'Property, support and custody arrangements are set out in the final judgment of divorce.' },
      ],
      faq: [
        { q: 'Can we divorce in New York if we married in another country?', a: 'Often yes, if the residency requirements are met. Where you married does not by itself decide this.' },
        { q: 'Does my immigration status affect a New York divorce?', a: 'The court looks at residency, not immigration status. But a divorce can affect immigration matters, so it is worth planning for both.' },
      ],
    },
    ru: {
      title: 'Семейное право Нью-Йорка',
      metaDescription: 'Развод, раздельное проживание и семейные соглашения в Нью-Йорке: общий обзор на русском, английском и узбекском.',
      intro: 'Развод или раздельное проживание и так даются тяжело, а следить за процессом на втором языке ещё труднее. В этом обзоре в общих чертах объясняется, как проходит развод в Нью-Йорке и что включает каждый этап.',
      who: [
        'Супруги, которые рассматривают развод или раздельное проживание в Нью-Йорке',
        'Пары, которые договорились и хотят бесспорного, упорядоченного процесса',
        'Люди, которые поженились за рубежом и теперь живут в Нью-Йорке',
      ],
      steps: [
        { title: 'Оценка ситуации', body: 'Дети, имущество, доходы и цели каждого из супругов определяют, какой путь имеет смысл.' },
        { title: 'Проживание и основания', body: 'Суды Нью-Йорка сначала проверяют требования к проживанию. Самое частое основание сегодня: брак распался не менее шести месяцев назад.' },
        { title: 'Соглашение или суд', body: 'Многие пары решают вопросы письменным соглашением. Если договориться не удаётся, дело рассматривается судом как спорный развод.' },
        { title: 'Завершение', body: 'Раздел имущества, алименты и опека закрепляются в итоговом решении суда о разводе.' },
      ],
      faq: [
        { q: 'Можно ли развестись в Нью-Йорке, если мы поженились в другой стране?', a: 'Часто да, если выполнены требования к проживанию. Место заключения брака само по себе это не решает.' },
        { q: 'Влияет ли мой иммиграционный статус на развод в Нью-Йорке?', a: 'Суд смотрит на проживание, а не на иммиграционный статус. Но развод может повлиять на иммиграционные вопросы, поэтому стоит планировать и то, и другое.' },
      ],
    },
    uz: {
      title: 'Nyu-York oila huquqi',
      metaDescription: 'Nyu-Yorkda ajrashish, alohida yashash va oilaviy kelishuvlar: oʻzbek, rus va ingliz tillarida umumiy qoʻllanma.',
      intro: 'Ajrashish yoki alohida yashash shundoq ham ogʻir, jarayonni ikkinchi tilda kuzatish esa yanada qiyin. Ushbu qoʻllanmada Nyu-Yorkda ajrashish qanday kechishi va har bir bosqich nimalarni oʻz ichiga olishi umumiy tarzda tushuntiriladi.',
      who: [
        'Nyu-Yorkda ajrashish yoki alohida yashashni koʻrib chiqayotgan turmush oʻrtoqlar',
        'Kelishib olgan va nizosiz, tartibli jarayonni xohlovchi juftliklar',
        'Xorijda turmush qurgan va hozir Nyu-Yorkda yashayotganlar',
      ],
      steps: [
        { title: 'Vaziyatni baholash', body: 'Farzandlar, mulk, daromad va har bir turmush oʻrtoqning maqsadlari qaysi yoʻl maqsadga muvofiqligini belgilaydi.' },
        { title: 'Yashash talabi va asoslar', body: 'Nyu-York sudlari avval yashash talablarini tekshiradi. Bugungi eng keng tarqalgan asos: nikoh kamida olti oy davomida buzilgan.' },
        { title: 'Kelishuv yoki sud', body: 'Koʻp juftliklar masalalarni yozma kelishuv bilan hal qiladi. Kelisha olmasalar, ish sudda nizoli ajrashish sifatida koʻriladi.' },
        { title: 'Yakunlash', body: 'Mulk, aliment va vasiylik yakuniy sud qarorida belgilanadi.' },
      ],
      faq: [
        { q: 'Boshqa davlatda turmush qurgan boʻlsak, Nyu-Yorkda ajrasha olamizmi?', a: 'Koʻpincha ha, agar yashash talablari bajarilgan boʻlsa. Nikoh qayerda tuzilgani buni oʻzi hal qilmaydi.' },
        { q: 'Immigratsiya maqomim Nyu-Yorkdagi ajrashishga taʼsir qiladimi?', a: 'Sud immigratsiya maqomiga emas, yashash joyiga qaraydi. Lekin ajrashish immigratsiya masalalariga taʼsir qilishi mumkin, shuning uchun ikkalasini ham rejalashtirish kerak.' },
      ],
    },
  },
  {
    slug: 'divorce-and-immigration',
    en: {
      title: 'Divorce & immigration status',
      metaDescription: 'Divorce with a conditional green card, the I-751 waiver and the I-864 sponsorship: a general guide in English, Russian and Uzbek.',
      intro: 'When a marriage ends, immigration questions often follow: what happens to a conditional green card, or to a spouse who sponsored someone. This guide explains in general terms how the two areas affect each other.',
      who: [
        'People with a two-year conditional green card whose marriage is ending',
        'Sponsors who signed an affidavit of support (Form I-864) for a spouse',
        'Anyone whose status depends on a marriage that has broken down',
      ],
      steps: [
        { title: 'Mapping both sides', body: 'Immigration history and the family-law situation need to be looked at side by side, so that a step in one does not cause a problem in the other.' },
        { title: 'Removing conditions without your spouse', body: 'If the marriage was genuine, a conditional resident can usually ask to remove conditions with a waiver, without the spouse joining the filing.' },
        { title: 'Evidence of a good-faith marriage', body: 'The waiver depends on showing the marriage was real: shared life, finances, photos and statements from people who knew you.' },
        { title: 'Timing', body: 'The divorce timeline and the immigration filing affect each other: filing too early or too late can create problems.' },
      ],
      faq: [
        { q: 'Will I lose my conditional green card if we divorce?', a: 'Not automatically. Many people can remove conditions through a waiver by showing the marriage was entered in good faith.' },
        { q: 'Does the I-864 support obligation end with divorce?', a: 'No. The sponsor\'s obligation generally continues after divorce, until certain events such as the immigrant becoming a citizen.' },
      ],
    },
    ru: {
      title: 'Развод и иммиграционный статус',
      metaDescription: 'Развод при условной грин-карте, I-751 waiver и спонсорство I-864: общий обзор на русском, английском и узбекском.',
      intro: 'Когда брак заканчивается, часто возникают иммиграционные вопросы: что будет с условной грин-картой или с супругом, который был спонсором. Этот обзор в общих чертах объясняет, как эти две области влияют друг на друга.',
      who: [
        'Владельцы двухлетней условной грин-карты, чей брак распадается',
        'Спонсоры, подписавшие аффидевит о поддержке (форма I-864) за супруга',
        'Все, чей статус зависит от распавшегося брака',
      ],
      steps: [
        { title: 'Картина с обеих сторон', body: 'Иммиграционную историю и семейно-правовую ситуацию нужно рассматривать вместе, чтобы шаг в одной области не создал проблем в другой.' },
        { title: 'Снятие условий без супруга', body: 'Если брак был настоящим, условный резидент обычно может просить о снятии условий через waiver, без участия супруга.' },
        { title: 'Доказательства добросовестного брака', body: 'Waiver зависит от доказательства реальности брака: совместная жизнь, финансы, фотографии и заявления знавших вас людей.' },
        { title: 'Сроки', body: 'Сроки развода и иммиграционной подачи влияют друг на друга: слишком ранняя или слишком поздняя подача может создать проблемы.' },
      ],
      faq: [
        { q: 'Потеряю ли я условную грин-карту при разводе?', a: 'Не автоматически. Многие могут снять условия через waiver, доказав, что брак был заключён добросовестно.' },
        { q: 'Прекращается ли обязательство по I-864 при разводе?', a: 'Нет. Обязательство спонсора, как правило, продолжается и после развода, до определённых событий, например получения иммигрантом гражданства.' },
      ],
    },
    uz: {
      title: 'Ajrashish va immigratsiya maqomi',
      metaDescription: 'Shartli grin karta bilan ajrashish, I-751 waiver va I-864 homiyligi: oʻzbek, rus va ingliz tillarida umumiy qoʻllanma.',
      intro: 'Nikoh tugaganda koʻpincha immigratsiya savollari paydo boʻladi: shartli grin karta yoki homiy boʻlgan turmush oʻrtoq bilan nima boʻladi. Ushbu qoʻllanma bu ikki soha bir-biriga qanday taʼsir qilishini umumiy tarzda tushuntiradi.',
      who: [
        'Nikohi tugayotgan ikki yillik shartli grin karta egalari',
        'Turmush oʻrtogʻi uchun qoʻllab-quvvatlash affidevitini (I-864 shakli) imzolagan homiylar',
        'Maqomi buzilgan nikohga bogʻliq boʻlgan har bir kishi',
      ],
      steps: [
        { title: 'Ikki tomonni birga koʻrish', body: 'Immigratsiya tarixi va oilaviy-huquqiy vaziyatni yonma-yon koʻrib chiqish kerak, shunda biridagi qadam ikkinchisida muammo tugʻdirmaydi.' },
        { title: 'Turmush oʻrtogʻisiz shartlarni olib tashlash', body: 'Agar nikoh haqiqiy boʻlgan boʻlsa, shartli rezident odatda turmush oʻrtogʻi ishtirokisiz waiver orqali shartlarni olib tashlashni soʻrashi mumkin.' },
        { title: 'Vijdonli nikoh dalillari', body: 'Waiver nikoh haqiqiy ekanini koʻrsatishga bogʻliq: birgalikdagi hayot, moliya, suratlar va sizni bilgan odamlarning bayonotlari.' },
        { title: 'Muddatlar', body: 'Ajrashish va immigratsiya arizasi muddatlari bir-biriga taʼsir qiladi: juda erta yoki juda kech topshirish muammo tugʻdirishi mumkin.' },
      ],
      faq: [
        { q: 'Ajrashsak, shartli grin kartamni yoʻqotamanmi?', a: 'Avtomatik ravishda emas. Koʻpchilik nikoh vijdonan tuzilganini koʻrsatib, waiver orqali shartlarni olib tashlay oladi.' },
        { q: 'I-864 majburiyati ajrashish bilan tugaydimi?', a: 'Yoʻq. Homiyning majburiyati odatda ajrashishdan keyin ham, muhojir fuqarolik olishi kabi muayyan holatlargacha davom etadi.' },
      ],
    },
  },
];
