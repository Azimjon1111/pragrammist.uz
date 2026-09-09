import type { Article } from "./articles";

export const articlesUz: Article[] = [
  /* ═══════════════════════════════ 1 ═══════════════════════════════ */
  {
    key: "choose",
    slug: "programmist-kerakmi-qanday-tanlash",
    title: "Programmist kerakmi? Sayt yaratadigan dasturchini qanday tanlash",
    h1: "Programmist kerakmi? Sayt yaratadigan dasturchini qanday tanlash",
    description:
      "Programmist kerakmi? Sayt qiladigan dasturchini tanlashda nimaga e'tibor berish kerak: portfolio, shartnoma, narx, muddat va 7 ta ogohlantiruvchi belgi.",
    excerpt:
      "Texnik bilimingiz bo'lmasa ham to'g'ri dasturchini tanlash mumkin. Faqat 9 ta savolni to'g'ri berishni bilish kerak.",
    keywords: [
      "programmist",
      "pragramist",
      "programmist kerak",
      "sayt qiladigan programmist",
      "dasturchi tanlash",
      "sayt yasaydigan odam",
    ],
    published: "2026-08-18",
    updated: "2026-09-08",
    readMinutes: 9,
    category: "Qo'llanma",
    blocks: [
      {
        t: "p",
        text: "Biznesingizga sayt kerak bo'lib qoldi. Google'ga «programmist kerak» yoki «sayt qiladigan odam» deb yozdingiz va o'nlab takliflar orasida qoldingiz: kimdir 1,5 mln so'm deydi, kimdir 15 mln. Kimdir «bir haftada tayyor» deydi, kimdir «ikki oy». Texnik bilimingiz yo'q — kim to'g'ri gapiryapti, qanday aniqlaysiz?",
      },
      {
        t: "p",
        text: "Yaxshi xabar: dasturchini tanlash uchun dasturlashni bilish shart emas. Xuddi ustani tanlash uchun quruvchi bo'lish shart bo'lmagani kabi. Kerak bo'lgani — to'g'ri savollarni berish va javoblarni qanday tushunishni bilish.",
      },

      { t: "h2", text: "Avval o'zingizga bitta savol bering" },
      {
        t: "p",
        text: "Ko'p odam dasturchi qidirishni «menga sayt kerak» degan gapdan boshlaydi. Bu — noto'g'ri boshlanish. Sayt maqsad emas, vosita. To'g'ri savol shunday yangraydi: <strong>«Bu sayt menga qanday natija keltirishi kerak?»</strong>",
      },
      {
        t: "ul",
        items: [
          "Instagram'dagi mijozlar ishonch hosil qilishi uchunmi? — Unda sizga bir sahifali, chiroyli va tez landing page yetarli.",
          "Google'dan yangi mijoz kelishi uchunmi? — Unda sayt SEO uchun qurilishi, blog va xizmat sahifalari bo'lishi kerak.",
          "Onlayn sotish uchunmi? — Unda savat, to'lov va yetkazib berish kerak, bu esa boshqa narx.",
          "Ichki jarayonni avtomatlashtirish uchunmi? — Unda sizga sayt emas, CRM yoki bot kerakdir.",
        ],
      },
      {
        t: "p",
        text: "Shu savolga javob bersangiz, dasturchi bilan suhbat butunlay boshqacha kechadi. Va eng muhimi — keraksiz ishga pul to'lamaysiz.",
      },

      { t: "h2", text: "Dasturchiga beriladigan 9 ta savol" },
      {
        t: "p",
        text: "Bu savollarni ish boshlanishidan oldin bering. Javoblar sizga texnik bilimdan ko'ra ko'proq narsani aytib beradi — chunki ular odamning ishga munosabatini ochadi.",
      },
      {
        t: "h3",
        text: "1. «Shu turdagi oxirgi 3 ta ishingizni ko'rsata olasizmi?»",
      },
      {
        t: "p",
        text: "Portfolio — eng ishonchli dalil. Faqat rasmga emas, tirik saytga qarang: havolani oching, telefoningizda tekshiring, tezligini his qiling. Agar dasturchi «NDA sabab ko'rsata olmayman» desa — bu bo'lishi mumkin, lekin uchala ishi ham NDA ostida bo'lishi shubhali.",
      },
      { t: "h3", text: "2. «Bu ishga nima kiradi va nima kirmaydi?»" },
      {
        t: "p",
        text: "Eng ko'p janjal shu yerda chiqadi. Dizayn kiradimi? Matnni kim yozadi? Rasmlarni kim topadi? Domen va hosting kimning hisobidan? Mobil versiya alohida to'lanadimi? Bularning hammasi yozma ravishda bo'lishi kerak.",
      },
      { t: "h3", text: "3. «Loyihadan keyin kod va kirish ma'lumotlari menda qoladimi?»" },
      {
        t: "p",
        text: "To'g'ri javob — «ha, hammasi sizniki». Agar dasturchi domenni o'z nomiga rasmiylashtirsa yoki kodni bermasa, siz undan doimiy qaram bo'lib qolasiz. Bu — O'zbekistondagi eng ko'p uchraydigan muammolardan biri.",
      },
      { t: "h3", text: "4. «Saytni o'zim to'ldira olamanmi?»" },
      {
        t: "p",
        text: "Admin panel bo'lishi shart. Aks holda har bir vergul uchun dasturchiga yozib, javob kutib o'tirasiz — va har safar to'laysiz.",
      },
      { t: "h3", text: "5. «Ish qanday bosqichlarga bo'linadi?»" },
      {
        t: "p",
        text: "Yaxshi dasturchi ishni bosqichlarga bo'ladi: prototip → dizayn → dasturlash → test → ishga tushirish. Va har bosqichda natijani ko'rsatadi. «Bir oydan keyin tayyor saytni ko'rasiz» degan javob — xavf belgisi.",
      },
      { t: "h3", text: "6. «Kechikish bo'lsa nima bo'ladi?»" },
      {
        t: "p",
        text: "Kechikish deyarli har doim bo'ladi — muhimi, u qanday hal qilinishi oldindan kelishilgan bo'lsin.",
      },
      { t: "h3", text: "7. «Ishga tushgandan keyin qo'llab-quvvatlash bormi?»" },
      {
        t: "p",
        text: "Sayt — bir marta qurilib, unutiladigan narsa emas. Xato chiqadi, hosting yangilanadi, dizaynga o'zgartirish kerak bo'ladi. Kamida 1–3 oylik bepul qo'llab-quvvatlash normal amaliyot.",
      },
      { t: "h3", text: "8. «To'lov qanday bo'ladi?»" },
      {
        t: "p",
        text: "Odatiy sxema: 30–50% oldindan, qolgani bosqichlar bo'yicha. 100% oldindan so'ralsa — ehtiyot bo'ling. 0% oldindan taklif qilinsa ham o'ylab ko'ring: jiddiy dasturchi bepul ishlamaydi.",
      },
      { t: "h3", text: "9. «Sayt Google'da chiqishi uchun nima qilinadi?»" },
      {
        t: "p",
        text: "Minimal talab: har sahifada o'z sarlavhasi va tavsifi, sitemap.xml, robots.txt, tez yuklanish, mobil moslashuv va HTTPS. Agar bu so'zlar dasturchiga notanish bo'lsa, saytingiz Google'da hech qachon topilmasligi mumkin.",
      },

      { t: "h2", text: "7 ta ogohlantiruvchi belgi" },
      {
        t: "ul",
        items: [
          "<strong>Narxni bir soniyada aytadi.</strong> Savol bermasdan narx aytish — u sizning loyihangizni emas, o'zining shablonini sotayotganini bildiradi.",
          "<strong>Shartnoma tuzishdan qochadi.</strong> «Ishonamiz-ku» degan gap 10 mln so'mlik ishda ishlamaydi.",
          "<strong>Portfoliosi yo'q yoki begona.</strong> Ko'rsatgan ishini kim qilganini so'rang; havolani oching.",
          "<strong>Bozordan 3 barobar arzon.</strong> Bu tajribasizlik yoki loyihani yarim yo'lda tashlab ketish xavfi.",
          "<strong>Faqat texnik atamalarda gapiradi.</strong> Yaxshi mutaxassis murakkab narsani oddiy tilda tushuntira oladi.",
          "<strong>Javob berishi 3 kun davom etadi.</strong> Sotuvdan oldin shunday bo'lsa, ish boshlangandan keyin qanday bo'ladi?",
          "<strong>«Hammasini qila olaman» deydi.</strong> Sayt ham, ilova ham, 1C ham, dizayn ham, SMM ham — bitta odamdan bo'lishi qiyin.",
        ],
      },

      { t: "h2", text: "Yolg'iz dasturchimi yoki jamoami?" },
      {
        t: "table",
        head: ["Mezon", "Yakka programmist", "Jamoa / kompaniya"],
        rows: [
          ["Narx", "20–40% arzonroq", "Qimmatroq, lekin bashoratli"],
          ["Tezlik", "Kichik ishda tezroq", "Katta ishda tezroq"],
          ["Xavf", "Kasal bo'lsa loyiha to'xtaydi", "Odam almashtiriladi"],
          ["Muloqot", "To'g'ridan-to'g'ri", "Menejer orqali"],
          ["Kimga mos", "Landing, bot, kichik sayt", "Do'kon, CRM, ilova"],
        ],
      },
      {
        t: "p",
        text: "Oddiy qoida: <strong>agar loyiha to'xtasa biznesingiz zarar ko'rsa — jamoa tanlang.</strong> Agar sayt shunchaki «bo'lgani yaxshi» bo'lsa — yakka dasturchi mutlaqo yetarli.",
      },

      { t: "h2", text: "Ish boshlashdan oldin nimalar tayyor bo'lishi kerak" },
      {
        t: "ol",
        items: [
          "Kompaniya nomi, logotip (bo'lsa) va rang tanlovi",
          "Xizmatlar yoki mahsulotlar ro'yxati va narxlari",
          "Aloqa ma'lumotlari va manzil",
          "Sizga yoqadigan 2–3 ta sayt havolasi (namuna sifatida)",
          "Sifatli rasmlar yoki ularni kim tayyorlashi haqidagi kelishuv",
          "Kim qaror qabul qilishi — bitta mas'ul odam bo'lsin",
        ],
      },
      {
        t: "callout",
        title: "Amaliy maslahat",
        text: "Shu ro'yxatni tayyorlab qo'ysangiz, loyiha muddati o'rtacha 30% qisqaradi. Dasturchilar ishni ko'pincha «mijozdan matn kutib» to'xtatadi.",
      },

      { t: "h2", text: "Xulosa" },
      {
        t: "p",
        text: "Programmist tanlash — texnik emas, insoniy qaror. Portfolio, aniq yozilgan kelishuv va tushunarli muloqot — uchtasi ham joyida bo'lsa, loyihangiz 90% ehtimol bilan muvaffaqiyatli yakunlanadi. Narx esa faqat to'rtinchi o'rinda turadi.",
      },
    ],
    faq: [
      {
        q: "Programmistni qayerdan topsam bo'ladi?",
        a: "Uchta ishonchli manba: tanishlaringiz tavsiyasi, IT kompaniyalarning saytlari va freelance platformalar. Bundan tashqari, sizga yoqqan saytning pastki qismida odatda uni kim yasagani ko'rsatilgan bo'ladi — to'g'ridan-to'g'ri o'shanga yozing.",
      },
      {
        q: "Dasturchi bilan shartnoma tuzish shartmi?",
        a: "Ha, 3 mln so'mdan yuqori har qanday ishda shart. Shartnomada kamida to'rtta narsa bo'lsin: ish hajmi, muddat, to'lov bosqichlari va kod/domen kimga tegishli ekani.",
      },
      {
        q: "Sayt uchun texnik topshiriq (TZ) o'zim yozishim kerakmi?",
        a: "Yo'q. Sizning vazifangiz — maqsadni tushuntirish. Texnik topshiriqni dasturchi yozib, sizga tasdiqlash uchun beradi. Agar sizdan tayyor TZ talab qilinsa, bu mutaxassis loyihaga chuqur kirishmayotganini bildiradi.",
      },
    ],
  },

  /* ═══════════════════════════════ 2 ═══════════════════════════════ */
  {
    key: "price",
    slug: "sayt-qiladigan-programmist-qancha-oladi",
    title: "Sayt qiladigan programmist qancha oladi? 2026-yil narxlari",
    h1: "Sayt qiladigan programmist qancha oladi?",
    description:
      "Sayt qiladigan programmist narxi 2026-yilda: landing page, korporativ sayt, internet do'kon va CRM uchun real narx oralig'i hamda nima narxni oshiradi.",
    excerpt:
      "Landing 2 mln, do'kon 15 mln — nega bunday farq? Narx nimadan tashkil topishini raqamlar bilan ko'rsatamiz.",
    keywords: [
      "programmist narxi",
      "sayt qiladigan dasturchi",
      "web programmist",
      "sayt narxi",
      "sayt yasash narxi",
    ],
    published: "2026-08-22",
    updated: "2026-09-08",
    readMinutes: 8,
    category: "Narxlar",
    blocks: [
      {
        t: "p",
        text: "«Sayt qancha turadi?» — bu savolga halol javob bitta: <strong>bog'liq</strong>. Xuddi «uy qancha turadi?» degani kabi. Lekin bu javob sizga yordam bermaydi. Shuning uchun quyida O'zbekiston bozoridagi real narx oraliqlarini va eng muhimi — <em>nega</em> shunday ekanini ko'rsatamiz.",
      },
      {
        t: "callout",
        title: "Diqqat",
        text: "Quyidagi raqamlar — 2026-yil O'zbekiston bozoridagi o'rtacha oraliqlar. Aniq narx faqat sizning talabingiz aniqlashtirilgandan keyin belgilanadi.",
      },

      { t: "h2", text: "Narxlar jadvali" },
      {
        t: "table",
        head: ["Loyiha turi", "Narx oralig'i", "Muddat", "Kim ishlaydi"],
        rows: [
          ["Landing page (1 sahifa)", "2 – 6 mln so'm", "3–10 kun", "1 dasturchi"],
          ["Vizitka sayt (3–5 sahifa)", "3 – 8 mln so'm", "1–2 hafta", "1 dasturchi"],
          ["Korporativ sayt (admin panelli)", "8 – 20 mln so'm", "2–5 hafta", "1–2 kishi"],
          ["Internet do'kon", "15 – 45 mln so'm", "1–2 oy", "2–3 kishi"],
          ["CRM / ichki tizim", "25 – 120 mln so'm", "2–4 oy", "3–5 kishi"],
          ["Mobil ilova (Android + iOS)", "40 – 150 mln so'm", "2–5 oy", "3–5 kishi"],
        ],
      },

      { t: "h2", text: "Nega farq shunchalik katta?" },
      {
        t: "p",
        text: "Chunki «sayt» so'zi ostida butunlay boshqa mahsulotlar yashiringan. Ikkita misolni solishtiring:",
      },
      {
        t: "ul",
        items: [
          "<strong>Sayt A:</strong> bitta sahifa, 5 ta blok, aloqa formasi. Dasturchi uchun bu — 20–30 soatlik ish.",
          "<strong>Sayt B:</strong> 400 ta mahsulot, filtrlar, savat, Payme to'lovi, yetkazib berish hisobi, 1C bilan sinxronizatsiya. Bu — 300–500 soatlik ish.",
        ],
      },
      {
        t: "p",
        text: "Ikkalasi ham «sayt» deyiladi. Lekin bittasi 15 barobar ko'p mehnat talab qiladi. Shuning uchun narx aytishdan oldin dasturchi sizga savol berishi shart — bermasa, u sizni emas, shablonini nazarda tutayotgan bo'ladi.",
      },

      { t: "h2", text: "Programmist soatiga qancha oladi?" },
      {
        t: "table",
        head: ["Daraja", "Soatlik narx", "Kimga mos"],
        rows: [
          ["Junior (1–2 yil)", "50 – 100 ming so'm", "Oddiy sayt, kichik tuzatishlar"],
          ["Middle (2–5 yil)", "100 – 200 ming so'm", "Korporativ sayt, do'kon, bot"],
          ["Senior (5+ yil)", "200 – 400 ming so'm", "CRM, murakkab integratsiya, arxitektura"],
          ["Xorijiy buyurtma bilan ishlovchi", "$25 – $60 / soat", "Xalqaro loyihalar"],
        ],
      },
      {
        t: "p",
        text: "Muhim nuqta: <strong>arzon soat — arzon loyiha degani emas.</strong> Junior 100 soatda qiladigan ishni senior 30 soatda bajarishi mumkin. Yakuniy hisobda narx ko'pincha bir xil chiqadi, lekin sifat va muddat farq qiladi.",
      },

      { t: "h2", text: "Narxni oshiradigan omillar" },
      {
        t: "ul",
        items: [
          "<strong>Individual dizayn</strong> — tayyor shablonga nisbatan narxni 1,5–2 barobar oshiradi",
          "<strong>Ko'p tillilik</strong> — har bir qo'shimcha til taxminan +25%",
          "<strong>To'lov tizimlari</strong> (Payme, Click, Uzum) — +2–5 mln so'm",
          "<strong>1C yoki tashqi tizim bilan integratsiya</strong> — +5–20 mln so'm",
          "<strong>Shaxsiy kabinet va rollar</strong> — +30–50%",
          "<strong>Yuqori yuklama uchun arxitektura</strong> — +40% va undan yuqori",
          "<strong>Shoshilinch muddat</strong> — odatda +20–40%",
        ],
      },

      { t: "h2", text: "Yashirin xarajatlar — ularni oldindan hisoblang" },
      {
        t: "table",
        head: ["Xarajat", "Taxminiy summa", "Davriyligi"],
        rows: [
          [".uz domen", "50 – 150 ming so'm", "yiliga"],
          ["Hosting yoki VPS", "600 ming – 3 mln so'm", "yiliga"],
          ["SSL sertifikat", "0 (Let's Encrypt) yoki 500 ming", "yiliga"],
          ["Kontent: matn va rasm", "1 – 5 mln so'm", "bir marta"],
          ["Texnik qo'llab-quvvatlash", "300 ming – 2 mln so'm", "oyiga"],
          ["SEO va reklama", "3 mln so'mdan", "oyiga"],
        ],
      },
      {
        t: "p",
        text: "Ko'p tadbirkor faqat sayt narxini hisoblaydi va keyin hostingni «kutilmagan xarajat» deb qabul qiladi. Aslida bular loyihaning oddiy qismi.",
      },

      { t: "h2", text: "Arzon taklif nimani anglatadi?" },
      {
        t: "p",
        text: "Agar sizga korporativ saytni 1,5 mln so'mga taklif qilishsa, uchta variantdan biri ro'y beradi:",
      },
      {
        t: "ol",
        items: [
          "Tayyor shablon ozgina o'zgartirilib beriladi — ba'zan bu yetarli va yomon emas.",
          "Ishni tajriba to'plash uchun talaba bajaradi — arzon, lekin muddat va sifat bashoratsiz.",
          "Loyiha yarim yo'lda tashlab ketiladi, qolgani uchun qo'shimcha pul so'raladi.",
        ],
      },
      {
        t: "quote",
        text: "Bozor narxidan uch barobar arzon taklif — bu chegirma emas, boshqa mahsulot.",
      },

      { t: "h2", text: "Byudjetni qanday to'g'ri taqsimlash kerak" },
      {
        t: "p",
        text: "Agar sizda 10 mln so'm bo'lsa, uni to'liq saytga sarflamang. Tajribali taqsimot shunday ko'rinadi:",
      },
      {
        t: "ul",
        items: [
          "60% — saytning o'zi (6 mln)",
          "15% — kontent: matn, rasm, video (1,5 mln)",
          "15% — birinchi 2 oylik reklama (1,5 mln)",
          "10% — zaxira: tuzatish va qo'shimchalar (1 mln)",
        ],
      },
      {
        t: "p",
        text: "Chunki mijoz kelmaydigan mukammal sayt — 10 mln so'mlik zarar. Oddiyroq, lekin reklamasi ishlaydigan sayt esa daromad keltiradi.",
      },

      { t: "h2", text: "Xulosa" },
      {
        t: "p",
        text: "Sayt qiladigan programmist O'zbekistonda 2 mln so'mdan 45 mln so'mgacha oladi — hammasi vazifaga bog'liq. To'g'ri narxni bilishning yagona yo'li: 2–3 ta mutaxassisdan <em>bir xil tushuntirish asosida</em> taklif so'rash va ularni solishtirish.",
      },
    ],
    faq: [
      {
        q: "Sayt narxini oldindan aniq bilsa bo'ladimi?",
        a: "Landing page va oddiy saytlar uchun — ha, aniq summa aytiladi. Do'kon va CRM kabi loyihalarda esa avval 1–2 kunlik tahlil o'tkaziladi, keyin aniq narx beriladi. Tahlilsiz aytilgan raqam odatda 2 barobar oshadi.",
      },
      {
        q: "To'lovni bosqichlarga bo'lish mumkinmi?",
        a: "Ha, bu standart amaliyot: 30–50% oldindan, qolgani bosqichlar topshirilgani sari. Uzoq loyihalarda oylik to'lov ham qo'llaniladi.",
      },
      {
        q: "Sayt yasash uchun eng arzon yo'l qanday?",
        a: "Konstruktorlar (Tilda, Wix) — oyiga 100–300 ming so'm. Bu vaqtinchalik yechim sifatida yaxshi. Lekin SEO, tezlik va o'sish imkoniyati cheklangan, shuningdek saytingiz o'sha platformaga bog'lanib qoladi.",
      },
    ],
  },

  /* ═══════════════════════════════ 3 ═══════════════════════════════ */
  {
    key: "types",
    slug: "programmist-qanday-saytlar-yaratadi",
    title: "Programmist orqali qanday saytlar yaratish mumkin?",
    h1: "Programmist orqali qanday saytlar yaratish mumkin?",
    description:
      "Sayt qiladigan odam qanday saytlar yasay oladi: landing, korporativ sayt, internet do'kon, katalog, marketplace, shaxsiy kabinet va veb-ilovalar.",
    excerpt:
      "8 xil sayt turi, ularning vazifasi, taxminiy narxi va sizning biznesingizga qaysi biri mos kelishi.",
    keywords: [
      "sayt qiladigan odam",
      "sayt yozadigan odam",
      "qanday saytlar bor",
      "sayt turlari",
      "sayt yaratish",
    ],
    published: "2026-08-27",
    updated: "2026-09-08",
    readMinutes: 7,
    category: "Qo'llanma",
    blocks: [
      {
        t: "p",
        text: "«Sayt» — juda keng so'z. Bitta sahifali reklama sahifasi ham sayt, minglab foydalanuvchi ishlaydigan tizim ham sayt. Quyida sayt yozadigan odam amalda yarata oladigan asosiy turlarni ko'rib chiqamiz — va har biri kimga kerakligini aytamiz.",
      },

      { t: "h2", text: "1. Landing page — bitta maqsadli sahifa" },
      {
        t: "p",
        text: "Bitta uzun sahifa: taklif, foyda, ishonch, narx va ariza formasi. Butun vazifasi — tashrif buyuruvchini mijozga aylantirish. Reklama (Instagram, Google Ads, Telegram) bilan birga eng yaxshi ishlaydi.",
      },
      {
        t: "ul",
        items: [
          "Kimga: kurslar, klinikalar, ta'mirlash, xizmat ko'rsatuvchi biznes",
          "Narx: 2–6 mln so'm",
          "Muddat: 3–10 kun",
        ],
      },

      { t: "h2", text: "2. Vizitka sayt — kompaniya haqida" },
      {
        t: "p",
        text: "3–5 sahifa: bosh sahifa, xizmatlar, biz haqimizda, aloqa. Vazifasi — mavjud mijozga ishonch berish. «Kompaniyangiz sayti bormi?» degan savolga «ha» deb javob berish uchun kerak.",
      },
      {
        t: "ul",
        items: ["Kimga: yangi kompaniyalar, kichik biznes", "Narx: 3–8 mln so'm", "Muddat: 1–2 hafta"],
      },

      { t: "h2", text: "3. Korporativ sayt — Google'dan mijoz uchun" },
      {
        t: "p",
        text: "Ko'p sahifali sayt: har bir xizmat uchun alohida sahifa, blog, loyihalar, vakansiyalar. Bu tur SEO uchun quriladi — ya'ni odam Google'ga «konditsioner o'rnatish Toshkent» deb yozganda sizni topsin.",
      },
      {
        t: "ul",
        items: [
          "Kimga: o'rta biznes, ishlab chiqarish, B2B",
          "Narx: 8–20 mln so'm",
          "Muddat: 2–5 hafta",
        ],
      },
      {
        t: "callout",
        title: "Muhim",
        text: "Korporativ sayt SEO'siz — bu ko'chada emas, cho'lda ochilgan do'kon. Sayt qurilishi bilan birga kontent rejasi ham bo'lishi kerak.",
      },

      { t: "h2", text: "4. Internet do'kon — onlayn savdo" },
      {
        t: "p",
        text: "Katalog, savat, to'lov, yetkazib berish va buyurtmalar boshqaruvi. Eng murakkab qismi — dizayn emas, ombor qoldig'i va buyurtma jarayonini xatosiz ishlashi.",
      },
      {
        t: "ul",
        items: [
          "Kimga: chakana savdo, brendlar, distributorlar",
          "Narx: 15–45 mln so'm",
          "Muddat: 1–2 oy",
        ],
      },

      { t: "h2", text: "5. Katalog va e'lonlar sayti" },
      {
        t: "p",
        text: "Ko'p e'lon yoki ob'ekt, kuchli filtr va qidiruv, lekin onlayn to'lovsiz. Ko'chmas mulk, avtomobil, ish e'lonlari uchun klassik yechim.",
      },
      { t: "ul", items: ["Narx: 12–35 mln so'm", "Muddat: 3–8 hafta"] },

      { t: "h2", text: "6. Marketplace — ko'p sotuvchili platforma" },
      {
        t: "p",
        text: "Uzum yoki OLX kabi: sotuvchilar o'zi ro'yxatdan o'tadi, mahsulot qo'yadi, platforma komissiya oladi. Texnik jihatdan bu do'kondan 3–4 barobar murakkab: sotuvchi kabineti, moderatsiya, hisob-kitob, reyting.",
      },
      { t: "ul", items: ["Narx: 60 mln so'mdan", "Muddat: 4 oydan"] },

      { t: "h2", text: "7. Shaxsiy kabinet va ichki tizimlar" },
      {
        t: "p",
        text: "Bu «sayt» emas, veb-ilova: mijoz kirib, o'z buyurtmalarini, hisob-kitobini, hujjatlarini ko'radi. Sug'urta, logistika, ta'lim va xizmat ko'rsatish sohalarida ko'p qo'llaniladi.",
      },
      { t: "ul", items: ["Narx: 25 mln so'mdan", "Muddat: 2 oydan"] },

      { t: "h2", text: "8. Servis va SaaS mahsulotlar" },
      {
        t: "p",
        text: "Foydalanuvchi obuna to'laydigan mustaqil mahsulot: onlayn kassa, buxgalteriya, band qilish tizimi. Bu allaqachon sayt emas — biznesning o'zi.",
      },
      { t: "ul", items: ["Narx: 80 mln so'mdan", "Muddat: 6 oydan"] },

      { t: "h2", text: "Sizga qaysi biri kerak?" },
      {
        t: "table",
        head: ["Sizning maqsadingiz", "Kerakli sayt turi"],
        rows: [
          ["Reklamadan ariza olish", "Landing page"],
          ["Kompaniyaga ishonch berish", "Vizitka sayt"],
          ["Google'dan bepul mijoz olish", "Korporativ sayt + blog"],
          ["Onlayn sotish", "Internet do'kon"],
          ["Ko'p ob'ektni ko'rsatish", "Katalog sayt"],
          ["Boshqalarga sotish imkonini berish", "Marketplace"],
          ["Mijozga o'z hisobini ko'rsatish", "Shaxsiy kabinet"],
        ],
      },
      {
        t: "p",
        text: "Agar ikkilanayotgan bo'lsangiz — kichikdan boshlang. Landing page bilan boshlab, talab borligini tekshirish 6 oy davomida to'liq portal qurishdan ko'ra ancha aqlli qaror.",
      },
    ],
    faq: [
      {
        q: "Saytni keyinchalik kengaytirish mumkinmi?",
        a: "Ha, agar u to'g'ri qurilgan bo'lsa. Landing'ni korporativ saytga, korporativ saytni do'konga aylantirish odatiy amaliyot. Shuning uchun boshida dasturchiga kelajakdagi rejangizni aytib qo'ying.",
      },
      {
        q: "Bitta saytda ham do'kon, ham blog bo'la oladimi?",
        a: "Albatta, va bu ko'pincha eng foydali kombinatsiya: blog Google'dan bepul trafik olib keladi, do'kon esa uni pulga aylantiradi.",
      },
    ],
  },

  /* ═══════════════════════════════ 4 ═══════════════════════════════ */
  {
    key: "bot",
    slug: "telegram-bot-qiladigan-programmist-kerakmi",
    title: "Telegram bot qiladigan programmist kerakmi?",
    h1: "Telegram bot qiladigan programmist kerakmi?",
    description:
      "Telegram bot qiladigan programmist nima qiladi, bot narxi qancha, qaysi biznesga kerak va sayt o'rniga botdan boshlash mumkinmi.",
    excerpt:
      "O'zbekistonda bot ko'pincha saytdan tez daromad keltiradi. Lekin har bir biznesga emas — qaysi holatda kerakligini ko'rib chiqamiz.",
    keywords: [
      "telegram bot programmist",
      "telegram dasturchi",
      "bot yozdirish",
      "telegram bot narxi",
      "bot qiladigan odam",
    ],
    published: "2026-09-01",
    updated: "2026-09-08",
    readMinutes: 7,
    category: "Telegram bot",
    blocks: [
      {
        t: "p",
        text: "O'zbekistonda odamning telefonida kun davomida eng ko'p ochiladigan ilova — Telegram. Bu oddiy fakt bir muhim xulosaga olib keladi: mijozni saytga taklif qilishdan ko'ra, u allaqachon o'tirgan joyda xizmat ko'rsatish osonroq.",
      },

      { t: "h2", text: "Bot aslida nima qiladi?" },
      {
        t: "p",
        text: "Telegram bot — bu chat ichida ishlaydigan dastur. U menyu ko'rsatadi, savol beradi, javobni saqlaydi, to'lov qabul qiladi va sizga bildirishnoma yuboradi. Foydalanuvchi uchun bu shunchaki suhbat, siz uchun esa — avtomatlashtirilgan xodim.",
      },

      { t: "h2", text: "Qanday botlar eng ko'p buyurtma qilinadi" },
      { t: "h3", text: "Buyurtma boti" },
      {
        t: "p",
        text: "Restoran, gulchi, yetkazib berish xizmatlari uchun. Mijoz menyudan tanlaydi, manzilni yuboradi, to'laydi. Buyurtma sizning admin guruhingizga tushadi. Operator kerak emas.",
      },
      { t: "h3", text: "Ariza qabul qiluvchi bot" },
      {
        t: "p",
        text: "Kurslar, klinikalar, xizmatlar uchun. Bot 4–5 ta savol beradi va tayyor arizani menejerga uzatadi. Bu telefonda 10 daqiqa gaplashishni almashtiradi.",
      },
      { t: "h3", text: "Do'kon boti" },
      {
        t: "p",
        text: "Katalog, rasm, savat va to'lov — hammasi Telegram ichida. Kichik do'kon uchun internet do'kondan 5 barobar arzon va tezroq ishga tushadi.",
      },
      { t: "h3", text: "Xodimlar uchun ichki bot" },
      {
        t: "p",
        text: "Davomat, hisobot, vazifa, ombor qoldig'i. Xodimga alohida dastur o'rnatish shart emas — Telegram hammasida bor.",
      },
      { t: "h3", text: "Bildirishnoma boti" },
      {
        t: "p",
        text: "Saytdan yoki CRM'dan hodisalarni Telegram'ga yuboradi: yangi ariza, to'lov, xatolik. Eng arzon, lekin eng ko'p ishlatiladigan bot turi.",
      },

      { t: "h2", text: "Bot narxi" },
      {
        t: "table",
        head: ["Bot turi", "Narx", "Muddat"],
        rows: [
          ["Bildirishnoma boti", "1 – 2,5 mln so'm", "2–4 kun"],
          ["Ariza qabul qiluvchi bot", "2 – 4 mln so'm", "4–8 kun"],
          ["Buyurtma boti (menyu + savat)", "4 – 9 mln so'm", "1–3 hafta"],
          ["To'lovli do'kon boti", "7 – 15 mln so'm", "2–5 hafta"],
          ["CRM'ga ulangan murakkab bot", "12 mln so'mdan", "1 oydan"],
        ],
      },
      {
        t: "p",
        text: "Bularga qo'shimcha ravishda server kerak: oddiy bot uchun oyiga 50–150 ming so'mlik VPS yetarli.",
      },

      { t: "h2", text: "Bot yoki sayt — qaysi biridan boshlash kerak?" },
      {
        t: "table",
        head: ["Vaziyat", "To'g'ri tanlov"],
        rows: [
          ["Mijozlar Instagram/Telegram'dan keladi", "Bot"],
          ["Google'dan mijoz kelishini xohlaysiz", "Sayt"],
          ["Buyurtma qabul qilishni tezlashtirmoqchisiz", "Bot"],
          ["Kompaniyaga rasmiy ko'rinish kerak", "Sayt"],
          ["Mahsulot ko'p, filtr kerak", "Sayt (do'kon)"],
          ["Byudjet cheklangan, tez natija kerak", "Bot"],
        ],
      },
      {
        t: "quote",
        text: "Bot mijozga xizmat ko'rsatadi. Sayt yangi mijoz olib keladi. Ideal holat — ikkalasi birga ishlaydi.",
      },

      { t: "h2", text: "Botning kuchli va zaif tomonlari" },
      { t: "h3", text: "Kuchli tomonlari" },
      {
        t: "ul",
        items: [
          "Arzon va tez ishga tushadi",
          "Foydalanuvchi hech qayerga o'tmaydi — konversiya yuqori",
          "Push-bildirishnoma bepul: bazangizga istagan vaqt yozasiz",
          "Mobil moslashuv muammosi umuman yo'q",
        ],
      },
      { t: "h3", text: "Zaif tomonlari" },
      {
        t: "ul",
        items: [
          "Google'da topilmaydi — SEO trafigi yo'q",
          "Dizayn imkoniyati cheklangan",
          "Telegram qoidalariga bog'liqsiz",
          "Katta katalogni ko'rsatish noqulay",
        ],
      },

      { t: "h2", text: "Bot buyurtma qilishdan oldin tayyorlang" },
      {
        t: "ol",
        items: [
          "Bot nima qilishi kerakligini 3 ta jumlada yozing",
          "Mijozga beriladigan savollar ro'yxatini tuzing",
          "Buyurtma qayerga tushishi kerakligini hal qiling (guruh, CRM, Excel)",
          "To'lov kerakmi yoki yo'qligini aniqlang",
          "Kim botni boshqarishini belgilang",
        ],
      },
      {
        t: "p",
        text: "Shu beshta javob tayyor bo'lsa, dasturchi sizga bir kun ichida aniq narx va muddat aytadi.",
      },
    ],
    faq: [
      {
        q: "Telegram bot doimiy ishlashi uchun nima kerak?",
        a: "Server (VPS) va uning oylik to'lovi. Oddiy bot uchun oyiga 50–150 ming so'm yetarli. Bot serversiz ishlamaydi — bu narxni oldindan hisobga oling.",
      },
      {
        q: "Botni sayt bilan bog'lash mumkinmi?",
        a: "Ha, va bu eng ko'p uchraydigan sxema: buyurtma saytdan tushadi, bildirishnoma esa Telegram'ga keladi. Yoki teskarisi — bot mahsulotlarni saytdagi bazadan oladi.",
      },
      {
        q: "Bot orqali to'lov qabul qilsa bo'ladimi?",
        a: "Ha. Payme, Click va Uzum Bank Telegram bot ichidagi to'lovni qo'llab-quvvatlaydi. Ulanish uchun yuridik shaxs yoki YaTT sifatida ro'yxatdan o'tgan bo'lishingiz kerak.",
      },
    ],
  },

  /* ═══════════════════════════════ 5 ═══════════════════════════════ */
  {
    key: "freelance",
    slug: "freelancer-programmist-yoki-it-kompaniya",
    title: "Freelancer programmist yoki IT kompaniya — qaysi biri afzal?",
    h1: "Freelancer programmist yoki IT kompaniya?",
    description:
      "Freelancer programmist va IT kompaniya farqi: narx, muddat, kafolat va xavflar. Qaysi loyihada kimni tanlash kerakligi haqida amaliy qo'llanma.",
    excerpt:
      "Freelancer 40% arzon, kompaniya esa kafolat beradi. Qaysi biri sizning loyihangizga to'g'ri kelishini aniqlaymiz.",
    keywords: [
      "freelancer programmist",
      "programmist xizmatlari",
      "it kompaniya",
      "dasturchi yollash",
      "web studio",
    ],
    published: "2026-09-05",
    updated: "2026-09-08",
    readMinutes: 8,
    category: "Qo'llanma",
    blocks: [
      {
        t: "p",
        text: "Sayt qildirmoqchisiz va ikkita yo'l oldingizda turibdi: tanish freelancer yigit 5 mln so'm so'radi, IT kompaniya esa xuddi shu ish uchun 12 mln dedi. Farq ikki yarim barobar. Ortiqcha to'layapsizmi yoki xavfni sotib olyapsizmi?",
      },

      { t: "h2", text: "To'g'ridan-to'g'ri solishtirish" },
      {
        t: "table",
        head: ["Mezon", "Freelancer", "IT kompaniya"],
        rows: [
          ["Narx", "20–40% arzon", "Bozor narxi yoki yuqori"],
          ["Muloqot", "To'g'ridan-to'g'ri dasturchi bilan", "Menejer orqali"],
          ["Tezlik (kichik ish)", "Tezroq", "Sekinroq — jarayon bor"],
          ["Tezlik (katta ish)", "Sekin — bitta odam", "Tezroq — parallel ishlaydi"],
          ["Shartnoma", "Ko'pincha yo'q yoki oddiy", "Rasmiy, hisob-faktura bilan"],
          ["Kasal/band bo'lsa", "Loyiha to'xtaydi", "Boshqa xodim davom ettiradi"],
          ["Sifat nazorati", "O'zini o'zi tekshiradi", "Tester va code review"],
          ["Kafolat", "Og'zaki", "Shartnomada yozilgan"],
          ["Yo'qolib qolish xavfi", "Bor", "Deyarli yo'q"],
        ],
      },

      { t: "h2", text: "Freelancer qachon to'g'ri tanlov" },
      {
        t: "ul",
        items: [
          "Loyiha kichik: landing page, bot, oddiy sayt",
          "Byudjet 5 mln so'mgacha",
          "Sizga tavsiya qilishgan va uning ishlarini ko'rgansiz",
          "Sayt to'xtasa biznesingiz zarar ko'rmaydi",
          "Siz o'zingiz jarayonni kuzatib bora olasiz",
        ],
      },
      {
        t: "p",
        text: "Bunday holatda freelancer nafaqat arzon, balki qulayroq ham: menejer yo'q, tushuntirish zanjiri qisqa, o'zgartirish tezroq kiritiladi.",
      },

      { t: "h2", text: "IT kompaniya qachon zarur" },
      {
        t: "ul",
        items: [
          "Loyiha 10 mln so'mdan qimmat",
          "Sayt yoki tizim to'xtasa siz pul yo'qotasiz",
          "Rasmiy shartnoma va hisob-faktura kerak (tender, byudjet)",
          "Bir nechta mutaxassis kerak: dizayn, backend, mobil, test",
          "Loyiha uzoq muddat qo'llab-quvvatlanishi kerak",
          "Ma'lumotlar maxfiy va xavfsizlik talablari bor",
        ],
      },
      {
        t: "quote",
        text: "Oddiy qoida: agar tizim to'xtaganda siz kunlik daromadingizni yo'qotsangiz — kompaniya bilan ishlang.",
      },

      { t: "h2", text: "Freelancer bilan ishlashning asosiy xavflari" },
      { t: "h3", text: "1. Yo'qolib qolish" },
      {
        t: "p",
        text: "Eng ko'p uchraydigan holat. Doimiy ish topib qoldi, boshqa loyiha qiziqroq bo'ldi yoki shunchaki javob bermay qo'ydi. Himoya: to'lovni bosqichlarga bo'ling va har bosqichda kodni oling.",
      },
      { t: "h3", text: "2. Kod faqat o'ziga tushunarli" },
      {
        t: "p",
        text: "Keyingi dasturchi kodni ochib «buni qayta yozish kerak» deydi. Himoya: kod GitHub'da bo'lsin, hujjat talab qiling, imkon bo'lsa boshqa mutaxassisga ko'rsating.",
      },
      { t: "h3", text: "3. Kirish ma'lumotlari o'zida qoladi" },
      {
        t: "p",
        text: "Domen, hosting, admin panel paroli dasturchida qolsa, siz o'z saytingizga egalik qilmaysiz. Himoya: domenni <strong>o'z nomingizga</strong> rasmiylashtiring va barcha parollarni loyiha oxirida oling.",
      },

      { t: "h2", text: "Kompaniya bilan ishlashning kamchiliklari" },
      {
        t: "ul",
        items: [
          "Qimmatroq — ofis, menejer, tester xarajatlari narxga kiradi",
          "Sekinroq boshlanadi — shartnoma, tahlil, kelishuv bosqichlari bor",
          "Kichik o'zgartirishlar ham jarayondan o'tadi",
          "Siz kichik mijoz bo'lsangiz, e'tibor kamroq bo'lishi mumkin",
        ],
      },

      { t: "h2", text: "Uchinchi variant: doimiy dasturchi jamoasi" },
      {
        t: "p",
        text: "Ko'pchilik bilmaydigan o'rta yechim — bir necha dasturchidan iborat kichik doimiy jamoa. Freelancer'ning moslashuvchanligi va kompaniyaning ishonchliligi o'rtasida turadi: narx bozor darajasida, lekin bitta odamga bog'liqlik yo'q. O'rta hajmdagi loyihalar uchun ko'pincha eng oqilona tanlov shu.",
      },

      { t: "h2", text: "Kim bilan ishlashingizdan qat'i nazar — 5 ta qoida" },
      {
        t: "ol",
        items: [
          "<strong>Yozma kelishuv.</strong> Hech bo'lmaganda Telegram'da: nima kiradi, qancha, qachon.",
          "<strong>Bosqichli to'lov.</strong> Hech qachon 100% oldindan to'lamang.",
          "<strong>Domen sizning nomingizda.</strong> Buni birinchi kundayoq hal qiling.",
          "<strong>Kod va parollar sizda.</strong> Loyiha yakunida topshirilishi shartnomada yozilsin.",
          "<strong>Haftalik natija.</strong> Har hafta biror ko'rinadigan natija bo'lsin — bu eng yaxshi himoya.",
        ],
      },

      { t: "h2", text: "Xulosa" },
      {
        t: "p",
        text: "Freelancer yomon, kompaniya yaxshi degan qoida yo'q. To'g'ri savol — <strong>«bu loyiha to'xtasa men nima yo'qotaman?»</strong>. Javob «hech narsa» bo'lsa, freelancer bilan bemalol ishlang va tejang. Javob «mijozlarim va kunlik daromadim» bo'lsa, kafolat uchun to'lang — bu ortiqcha xarajat emas, sug'urta.",
      },
    ],
    faq: [
      {
        q: "Freelancer bilan shartnoma tuzsa bo'ladimi?",
        a: "Ha. Freelancer YaTT sifatida ro'yxatdan o'tgan bo'lsa, to'liq rasmiy shartnoma va hisob-faktura bo'ladi. Ro'yxatdan o'tmagan bo'lsa ham, oddiy yozma kelishuv (hatto Telegram yozishmasi) nizo chiqqanda dalil bo'lib xizmat qiladi.",
      },
      {
        q: "Qanday qilib freelancer yo'qolib qolmasligiga ishonch hosil qilaman?",
        a: "To'liq kafolat yo'q, lekin xavfni kamaytirish mumkin: to'lovni 3–4 bosqichga bo'ling, kodni GitHub'ga har hafta yuklashini talab qiling va domen/hostingni o'z nomingizga rasmiylashtiring. Shunda eng yomon holatda ham ishning yarmi qo'lingizda qoladi.",
      },
      {
        q: "Kompaniya narxini pasaytirish mumkinmi?",
        a: "Ha — ish hajmini kamaytirish orqali. Masalan, matnni o'zingiz yozib bering, rasmlarni o'zingiz toping, birinchi bosqichda faqat asosiy funksiyalarni qildiring. Bu ko'pincha narxni 20–30% tushiradi.",
      },
    ],
  },
];
