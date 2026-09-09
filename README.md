# pragrammist.uz

"Sayt qiladigan dasturchi" konsepsiyasidagi ikki tilli SEO-landing.
Next.js 16 (App Router) + Tailwind CSS v4. Barcha sahifalar statik (SSG).

## Ishga tushirish

```bash
npm install
npm run dev
```

Ishlab chiqarish uchun:

```bash
npm run build && npm start
```

## Strategiya

Sayt "low-literacy commercial intent" so'rovlariga qurilgan — texnik bilimga ega
bo'lmagan odam Google'ga yozadigan iboralar: *programmist kerak, pragramist, sayt
qiladigan odam, sayt yasaydigan bola, telegram bot qiladigan programmist*.
Rus tilidagi versiya esa `нужен программист`, `создание сайтов Ташкент`,
`сколько стоит сайт` kabi so'rovlarni qamrab oladi.

## Tillar va marshrutlar

| Yo'l | Til | Nima |
| --- | --- | --- |
| `/` | — | `/uz` ga 308 redirect |
| `/uz`, `/ru` | uz, ru | Landing: hero, xizmatlar, kalkulyator, jarayon, maqolalar, FAQ, CTA |
| `/uz/xizmatlar/[slug]` | uz | 5 ta xizmat sahifasi |
| `/ru/uslugi/[slug]` | ru | Xuddi shu 5 ta xizmat, ruscha slug bilan |
| `/uz/blog`, `/ru/blog` | uz, ru | Maqolalar ro'yxati |
| `/uz/blog/[slug]`, `/ru/blog/[slug]` | uz, ru | TOP 5 maqola (har tilda) |

Slug'lar har tilda alohida — kalit so'zlar shu tilda bo'lishi uchun. Masalan:
`sayt-qiladigan-programmist` ↔ `programmist-dlya-sozdaniya-sayta`.
Ular `key` maydoni orqali bog'langan, shuning uchun til almashtirgich va
hreflang teglari to'g'ri sahifaga olib boradi.

## Kontentni tahrirlash

Kod tegmasdan o'zgartiriladigan joylar:

- **`lib/site.ts`** — aloqa ma'lumotlari (Telegram, telefon, email). Tildan mustaqil.
- **`lib/i18n.ts`** — barcha interfeys matnlari, FAQ, statistika, jarayon
  bosqichlari — ikkala tilda.
- **`lib/services.ts`** — 5 ta xizmat, narxlar, slug'lar — ikkala tilda.
- **`lib/articles.uz.ts` / `lib/articles.ru.ts`** — maqolalar. Har biri bloklardan
  iborat (`p`, `h2`, `h3`, `ul`, `ol`, `quote`, `table`, `callout`) — HTML yozish shart emas.
- **`lib/calculator.ts`** — "Programmist topish" kalkulyatori mantiqi va natijalari.
- **`app/globals.css`** — dizayn tokenlari: ranglar, shriftlar, neon effektlar.

Yangi maqola qo'shish uchun ikkala `articles.*.ts` fayliga bir xil `key` bilan
obyekt qo'shing — sitemap, hreflang, OG rasm, blog ro'yxati va ichki havolalar
avtomatik yangilanadi.

## SEO

- Har bir sahifada unikal `title`, `description`, `canonical`, OG va Twitter meta
- **hreflang**: har sahifada `uz`, `ru` va `x-default` (uz) alternativlari
- **Sitemap** (`/sitemap.xml`) — 24 ta URL, har biri `xhtml:link` hreflang
  annotatsiyalari bilan (Google'ning ko'p tilli sayt uchun tavsiyasi)
- `robots.txt` — AI crawler'larga ham ruxsat (GPTBot, PerplexityBot, ClaudeBot,
  Google-Extended)
- JSON-LD: `ProfessionalService`, `WebSite`, `Service`, `Article`, `FAQPage`,
  `BreadcrumbList` — har bir til uchun o'z tilida
- Har bir sahifada bitta `<h1>`, semantik sarlavha ierarxiyasi
- FAQ `<details>` ustida — JavaScriptsiz ham matn HTML'da mavjud
- Dinamik OG rasmlar (`next/og`) har bir til, maqola va xizmat uchun

## Ishga tushirishdan oldin

1. `lib/site.ts` dagi `telegram`, `phone`, `email` qiymatlarini tekshiring.
2. Domenni ulab, Google Search Console va Yandex Webmaster'ga
   `https://pragrammist.uz/sitemap.xml` ni yuboring.
3. Analitika (Google Analytics / Yandex Metrika) skriptini
   `app/[locale]/layout.tsx` ga qo'shing.
