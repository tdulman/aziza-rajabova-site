// Privacy policy. DRAFT: the firm must confirm the form provider, recipient address,
// retention period and contact details before launch. [brackets] mark open items.
import type { Lang } from './ui';

type Privacy = { title: string; updated: string; sections: { h: string; p: string[] }[] };

export const privacy: Record<Lang, Privacy> = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: December 2026 (draft)',
    sections: [
      { h: 'Who we are', p: ['This website presents Aziza Rajabova, an attorney admitted in New York who practises at a law firm in Manhattan. Requests sent through this site are reviewed by that firm.'] },
      { h: 'What we collect', p: ['When you use the consultation form, we receive your name, your email address or phone number, your preferred language, the topic you choose and any short message you write.', 'Like most websites, our hosting provider automatically processes technical data such as your IP address and browser type to deliver and protect the site. We do not use advertising cookies or tracking pixels.'] },
      { h: 'How we use it', p: ['We use your details only to reply to your request and arrange a first conversation, and to check for conflicts of interest before discussing your matter. We do not sell your information or use it for marketing.'] },
      { h: 'Please do not send confidential details', p: ['Sending the form does not create an attorney-client relationship. Please do not include confidential or sensitive information, such as identity numbers, A-numbers or case details, until the firm confirms it can help you.'] },
      { h: 'Who receives it', p: ['Form submissions are delivered to the firm by email through [form service provider]. The site is hosted by Cloudflare. These providers process data only to deliver their service.'] },
      { h: 'How long we keep it', p: ['Requests that do not lead to an engagement are deleted after [period], unless the firm must keep them to meet a legal or professional obligation.'] },
      { h: 'Do Not Track', p: ['This site does not track visitors across other websites, so it treats all visitors the same whether or not a Do Not Track signal is sent.'] },
      { h: 'Your choices', p: ['You can ask us to see, correct or delete the details you sent through the form by contacting [contact address].'] },
      { h: 'Changes', p: ['If this policy changes, the new version will be posted on this page with a new date.'] },
    ],
  },
  ru: {
    title: 'Политика конфиденциальности',
    updated: 'Последнее обновление: декабрь 2026 (черновик)',
    sections: [
      { h: 'Кто мы', p: ['Этот сайт представляет Азизу Раджабову, адвоката, допущенного к практике в штате Нью-Йорк и работающего в юридической фирме на Манхэттене. Заявки, отправленные через сайт, рассматривает эта фирма.'] },
      { h: 'Какие данные мы получаем', p: ['Когда вы заполняете форму, мы получаем ваше имя, email или телефон, предпочитаемый язык, выбранную тему и короткое сообщение.', 'Как и большинство сайтов, наш хостинг-провайдер автоматически обрабатывает технические данные, например IP-адрес и тип браузера, чтобы показывать и защищать сайт. Мы не используем рекламные cookie и пиксели отслеживания.'] },
      { h: 'Как мы их используем', p: ['Мы используем ваши данные только чтобы ответить на заявку, договориться о первой беседе и проверить конфликт интересов перед обсуждением вашего дела. Мы не продаём данные и не используем их для рекламы.'] },
      { h: 'Не отправляйте конфиденциальные сведения', p: ['Отправка формы не создаёт отношений адвоката и клиента. Пожалуйста, не указывайте конфиденциальные или чувствительные данные, например номера документов, A-number или подробности дела, пока фирма не подтвердит, что может помочь.'] },
      { h: 'Кто получает данные', p: ['Заявки доставляются в фирму по электронной почте через [сервис форм]. Сайт размещён на Cloudflare. Эти провайдеры обрабатывают данные только для оказания своих услуг.'] },
      { h: 'Срок хранения', p: ['Заявки, не приведшие к заключению соглашения, удаляются через [срок], если фирма не обязана хранить их по закону или профессиональным правилам.'] },
      { h: 'Do Not Track', p: ['Сайт не отслеживает посетителей на других сайтах, поэтому одинаково обращается со всеми посетителями независимо от сигнала Do Not Track.'] },
      { h: 'Ваши права', p: ['Вы можете попросить показать, исправить или удалить данные, отправленные через форму, написав по адресу [контактный адрес].'] },
      { h: 'Изменения', p: ['Если политика изменится, новая версия будет опубликована на этой странице с новой датой.'] },
    ],
  },
  uz: {
    title: 'Maxfiylik siyosati',
    updated: 'Oxirgi yangilanish: 2026-yil dekabr (qoralama)',
    sections: [
      { h: 'Biz kimmiz', p: ['Ushbu sayt Nyu-York shtatida advokatlik faoliyatiga ruxsat olgan va Manhettendagi yuridik firmada ishlaydigan Aziza Rajabovani tanishtiradi. Sayt orqali yuborilgan murojaatlarni shu firma koʻrib chiqadi.'] },
      { h: 'Qanday maʼlumot olamiz', p: ['Shaklni toʻldirganingizda ismingiz, email yoki telefon raqamingiz, afzal koʻrgan tilingiz, tanlagan mavzuingiz va qisqa xabaringizni olamiz.', 'Koʻpchilik saytlar kabi, xosting provayderimiz saytni koʻrsatish va himoya qilish uchun IP manzil va brauzer turi kabi texnik maʼlumotlarni avtomatik qayta ishlaydi. Biz reklama cookie fayllari va kuzatuv pikselidan foydalanmaymiz.'] },
      { h: 'Ulardan qanday foydalanamiz', p: ['Maʼlumotlaringizdan faqat murojaatingizga javob berish, birinchi suhbatni kelishish va ishingizni muhokama qilishdan oldin manfaatlar toʻqnashuvini tekshirish uchun foydalanamiz. Maʼlumotlarni sotmaymiz va reklama uchun ishlatmaymiz.'] },
      { h: 'Maxfiy maʼlumot yubormang', p: ['Shaklni yuborish advokat va mijoz munosabatlarini yuzaga keltirmaydi. Firma yordam bera olishini tasdiqlamaguncha hujjat raqamlari, A-number yoki ish tafsilotlari kabi maxfiy maʼlumotlarni yozmang.'] },
      { h: 'Maʼlumotlarni kim oladi', p: ['Murojaatlar firmaga [shakl xizmati] orqali elektron pochta bilan yetkaziladi. Sayt Cloudflare’da joylashgan. Bu provayderlar maʼlumotlarni faqat oʻz xizmatini koʻrsatish uchun qayta ishlaydi.'] },
      { h: 'Saqlash muddati', p: ['Kelishuvga olib kelmagan murojaatlar [muddat] dan keyin oʻchiriladi, agar firma ularni qonun yoki kasbiy qoidalar boʻyicha saqlashi shart boʻlmasa.'] },
      { h: 'Do Not Track', p: ['Sayt tashrif buyuruvchilarni boshqa saytlarda kuzatmaydi, shuning uchun Do Not Track signalidan qatʼi nazar hammaga bir xil munosabatda boʻladi.'] },
      { h: 'Sizning huquqlaringiz', p: ['Shakl orqali yuborgan maʼlumotlaringizni koʻrish, tuzatish yoki oʻchirishni [aloqa manzili] orqali soʻrashingiz mumkin.'] },
      { h: 'Oʻzgarishlar', p: ['Siyosat oʻzgarsa, yangi versiya ushbu sahifada yangi sana bilan eʼlon qilinadi.'] },
    ],
  },
};
