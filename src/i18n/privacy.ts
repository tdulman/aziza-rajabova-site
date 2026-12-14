// Privacy policy for the profile site (no forms, no analytics, no advertising cookies).
import type { Lang } from './ui';

type Privacy = { title: string; metaDescription: string; updated: string; sections: { h: string; p: string[] }[] };

export const privacy: Record<Lang, Privacy> = {
  en: {
    title: 'Privacy policy',
    metaDescription: 'Privacy policy of azizarajabova.com: no forms, no analytics and no advertising cookies. What the hosting provider processes and how contact works.',
    updated: 'Last updated: December 2026',
    sections: [
      { h: 'About this site', p: ['This is the personal website of Aziza Rajabova, an attorney admitted in New York. It presents her biography, publications and general information guides. It does not offer legal services and does not accept legal inquiries.'] },
      { h: 'What is collected', p: ['This site has no forms, no user accounts, no analytics and no advertising cookies or tracking pixels.', 'Like most websites, the hosting provider (Cloudflare) automatically processes technical data such as your IP address and browser type in order to deliver and protect the site.'] },
      { h: 'Links to other sites', p: ['Links to LinkedIn and to the journals that published Aziza’s articles take you to other websites, which have their own privacy policies.'] },
      { h: 'If you get in touch', p: ['If you contact Aziza by email or on LinkedIn, your message is used only to reply to you. It does not create an attorney-client relationship. Please do not send confidential information.', 'For questions or requests about your personal data, write to contact@azizarajabova.com.'] },
      { h: 'Do Not Track', p: ['This site does not track visitors across other websites, so it treats all visitors the same whether or not a Do Not Track signal is sent.'] },
      { h: 'Changes', p: ['If this policy changes, the new version will be posted on this page with a new date.'] },
    ],
  },
  ru: {
    title: 'Политика конфиденциальности',
    metaDescription: 'Политика конфиденциальности azizarajabova.com: без форм, аналитики и рекламных куки-файлов. Какие данные обрабатывает хостинг и как связаться.',
    updated: 'Последнее обновление: декабрь 2026',
    sections: [
      { h: 'Об этом сайте', p: ['Это личный сайт Азизы Раджабовой, адвоката, допущенного к практике в штате Нью-Йорк. На нём представлены её биография, публикации и общие информационные обзоры. Сайт не предлагает юридических услуг и не принимает юридических запросов.'] },
      { h: 'Какие данные собираются', p: ['На сайте нет форм, учётных записей, аналитики, рекламных куки-файлов и пикселей отслеживания.', 'Как и большинство сайтов, хостинг-провайдер автоматически обрабатывает технические данные, например IP-адрес и тип браузера, чтобы показывать и защищать сайт.'] },
      { h: 'Ссылки на другие сайты', p: ['Ссылки на LinkedIn и на журналы, опубликовавшие статьи Азизы, ведут на другие сайты со своими политиками конфиденциальности.'] },
      { h: 'Если вы пишете Азизе', p: ['Если вы пишете Азизе по электронной почте или в LinkedIn, ваше сообщение используется только для ответа. Это не создаёт отношений адвоката и клиента. Пожалуйста, не отправляйте конфиденциальную информацию.', 'По вопросам и запросам о ваших персональных данных пишите на contact@azizarajabova.com.'] },
      { h: 'Сигнал «Не отслеживать»', p: ['Сайт не отслеживает посетителей на других сайтах, поэтому одинаково относится ко всем посетителям независимо от того, отправляет ли браузер сигнал «Не отслеживать».'] },
      { h: 'Изменения', p: ['Если политика изменится, новая версия будет опубликована на этой странице с новой датой.'] },
    ],
  },
  uz: {
    title: 'Maxfiylik siyosati',
    metaDescription: 'azizarajabova.com maxfiylik siyosati: shakllar, analitika va reklama kuki fayllari yoʻq. Xosting provayderi qanday maʼlumotlarni qayta ishlaydi.',
    updated: 'Soʻnggi yangilanish: 2026-yil dekabr',
    sections: [
      { h: 'Ushbu sayt haqida', p: ['Bu Nyu-York shtatida advokatlik faoliyatiga ruxsat olgan Aziza Rajabovaning shaxsiy veb-sayti. Unda uning tarjimai holi, nashrlari va umumiy maʼlumot beruvchi qoʻllanmalar joylashgan. Sayt huquqiy xizmat koʻrsatmaydi va huquqiy murojaatlarni qabul qilmaydi.'] },
      { h: 'Qanday maʼlumotlar yigʻiladi', p: ['Saytda shakllar, foydalanuvchi hisoblari, analitika, reklama kuki fayllari va kuzatuv piksellari yoʻq.', 'Aksariyat saytlar kabi, xosting provayderi saytni koʻrsatish va himoya qilish uchun IP manzil va brauzer turi kabi texnik maʼlumotlarni avtomatik ravishda qayta ishlaydi.'] },
      { h: 'Boshqa saytlarga havolalar', p: ['LinkedIn va Azizaning maqolalarini chop etgan jurnallarga havolalar sizni oʻz maxfiylik siyosatiga ega boshqa saytlarga olib boradi.'] },
      { h: 'Agar siz bogʻlansangiz', p: ['Agar Azizaga elektron pochta yoki LinkedIn orqali yozsangiz, xabaringiz faqat sizga javob berish uchun ishlatiladi. Bu advokat va mijoz munosabatlarini yuzaga keltirmaydi. Iltimos, maxfiy maʼlumot yubormang.', 'Shaxsiy maʼlumotlaringiz boʻyicha savol va soʻrovlar uchun contact@azizarajabova.com manziliga yozing.'] },
      { h: '«Kuzatmang» signali', p: ['Sayt tashrif buyuruvchilarni boshqa saytlarda kuzatmaydi, shuning uchun brauzer «Kuzatmang» signalini yuborgan yoki yubormaganidan qatʼi nazar, barcha tashrif buyuruvchilarga bir xil munosabatda boʻladi.'] },
      { h: 'Oʻzgarishlar', p: ['Agar siyosat oʻzgarsa, yangi versiya ushbu sahifada yangi sana bilan eʼlon qilinadi.'] },
    ],
  },
};
