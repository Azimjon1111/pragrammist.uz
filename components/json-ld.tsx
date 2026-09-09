/**
 * Schema.org JSON-LD — qidiruv tizimlari va AI qidiruv (AI Overviews,
 * ChatGPT, Perplexity) sahifani to'g'ri tushunishi uchun.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Ma'lumot faqat statik konfiguratsiyadan keladi — foydalanuvchi kiritmaydi.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
