/**
 * FAQ ro'yxati — native <details> ustida qurilgan.
 * JavaScriptsiz ochiladi va matn HTML'da doim mavjud (SEO uchun muhim).
 */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-base italic text-white transition-colors group-open:text-neon-soft sm:text-lg">
              {item.q}
            </h3>
            <span
              aria-hidden
              className="relative mt-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line-strong text-neon transition-transform duration-300 group-open:rotate-45"
            >
              <span className="absolute h-px w-3 bg-current" />
              <span className="absolute h-3 w-px bg-current" />
            </span>
          </summary>
          <p className="pb-6 pr-10 text-[15px] leading-relaxed text-secondary">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
