import type { NextConfig } from "next";

/**
 * Domen to'liq innosoft-systems.uz ga ko'chirilgan (308). Har bir eski sahifa
 * asosiy saytdagi eng mos sahifaga, qolgan hamma manzil DEFAULT_TARGET ga boradi.
 * Google Search Console tasdiqlash fayli (google*.html) yo'naltirilmaydi.
 */
const MOVED_TO = "https://innosoft-systems.uz";
const DEFAULT_TARGET = "/uz/xizmatlar/sayt-buyurtma";
const MOVED: [string, string][] = [
  ["/uz", "/uz/xizmatlar/sayt-buyurtma"],
  ["/ru", "/ru/uslugi/zakazat-sayt"],
  ["/uz/blog", "/uz/blog"],
  ["/ru/blog", "/ru/blog"],
  ["/uz/xizmatlar/sayt-qiladigan-programmist", "/uz/xizmatlar/korporativ-saytlar"],
  ["/uz/xizmatlar/internet-dokon-qiladigan-programmist", "/uz/xizmatlar/internet-dukonlar"],
  ["/uz/xizmatlar/telegram-bot-qiladigan-programmist", "/uz/xizmatlar/telegram-botlar"],
  ["/uz/xizmatlar/crm-qiladigan-programmist", "/uz/xizmatlar/crm-tizimlar"],
  ["/uz/xizmatlar/mobil-ilova-qiladigan-programmist", "/uz/xizmatlar/mobile-ilovlar"],
  ["/ru/uslugi/programmist-dlya-sozdaniya-sayta", "/ru/uslugi/korporativnye-sayty"],
  ["/ru/uslugi/programmist-dlya-internet-magazina", "/ru/uslugi/internet-magazini"],
  ["/ru/uslugi/programmist-telegram-bot", "/ru/uslugi/telegram-boty"],
  ["/ru/uslugi/programmist-dlya-razrabotki-crm", "/ru/uslugi/crm-sistemy"],
  ["/ru/uslugi/programmist-mobilnyh-prilozheniy", "/ru/uslugi/mobilnye-prilojenie"],
  ["/uz/blog/programmist-kerakmi-qanday-tanlash", "/uz/blog/sayt-buyurtmadan-oldin-savollar"],
  ["/uz/blog/sayt-qiladigan-programmist-qancha-oladi", "/uz/blog/sayt-yasash-narxi"],
  ["/uz/blog/programmist-qanday-saytlar-yaratadi", "/uz/blog/sayt-turlari"],
  ["/uz/blog/telegram-bot-qiladigan-programmist-kerakmi", "/uz/blog/telegram-bot-qanday-ochiladi"],
  ["/uz/blog/freelancer-programmist-yoki-it-kompaniya", "/uz/blog/it-autsorsing-nima"],
  ["/ru/blog/kak-vybrat-programmista-dlya-sayta", "/ru/blog/voprosy-pered-zakazom-sajta"],
  ["/ru/blog/skolko-stoit-programmist-dlya-sayta", "/ru/blog/skolko-stoit-sozdanie-sayta"],
  ["/ru/blog/kakie-sayty-mozhet-sdelat-programmist", "/ru/blog/vidy-saytov"],
  ["/ru/blog/nuzhen-li-programmist-dlya-telegram-bota", "/ru/blog/kak-sozdat-telegram-bota"],
  ["/ru/blog/frilanser-ili-it-kompaniya", "/ru/blog/chto-takoe-it-autsorsing"],
  ["/uz/blog/:rest*", "/uz/blog"],
  ["/ru/blog/:rest*", "/ru/blog"],
  ["/ru/:rest*", "/ru/uslugi/zakazat-sayt"],
];
const movedRedirects = [
  ...MOVED.map(([source, to]) => ({ source, destination: MOVED_TO + to, permanent: true })),
  { source: "/robots.txt", destination: MOVED_TO + "/robots.txt", permanent: true },
  { source: "/sitemap.xml", destination: MOVED_TO + "/sitemap.xml", permanent: true },
  { source: "/", destination: MOVED_TO + DEFAULT_TARGET, permanent: true },
  {
    source: "/:path((?!google[0-9a-f]+\\.html$).*)",
    destination: MOVED_TO + DEFAULT_TARGET,
    permanent: true,
  },
];


const nextConfig: NextConfig = {
  async redirects() {
    return movedRedirects;
  },
  poweredByHeader: false,
  compress: true,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
