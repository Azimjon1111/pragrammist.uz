/**
 * Saytning tildan mustaqil konfiguratsiyasi.
 * Aloqa ma'lumotlarini o'zgartirish uchun faqat shu faylni tahrirlang.
 * Matnlar `lib/i18n.ts` da, xizmatlar `lib/services.ts` da.
 */

export const site = {
  name: "Pragrammist.uz",
  domain: "pragrammist.uz",
  url: "https://pragrammist.uz",
  telegram: "https://t.me/azimjon_bekmurodov",
  telegramHandle: "@azimjon_bekmurodov",
  phone: "+998910555511",
  phonePretty: "+998 91 055 55 11",
  email: "info@innosoft-systems.uz",
  cityUz: "Toshkent",
  cityRu: "Ташкент",
  foundingYear: 2019,
} as const;

/** Aloqa CTA linki — barcha tugmalar shu yerdan oladi */
export const contactHref = site.telegram;
