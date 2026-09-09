import type { Block } from "@/lib/articles";

/**
 * Maqola bloklarini semantik HTML'ga aylantiradi.
 * Matn ichidagi <strong>/<em> teglari kontent faylida qo'lda yozilgan —
 * tashqi manba yo'q, shuning uchun xavfsiz.
 */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-neon">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;

          case "h3":
            return <h3 key={i}>{b.text}</h3>;

          case "p":
            return <p key={i} dangerouslySetInnerHTML={{ __html: b.text }} />;

          case "ul":
            return (
              <ul key={i} className="my-5 space-y-2.5">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-neon"
                    />
                    <span dangerouslySetInnerHTML={{ __html: it }} />
                  </li>
                ))}
              </ul>
            );

          case "ol":
            return (
              <ol key={i} className="my-5 space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3.5">
                    <span className="grid h-6 w-6 shrink-0 place-items-center border border-neon/40 font-display text-[11px] italic text-neon">
                      {j + 1}
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: it }} />
                  </li>
                ))}
              </ol>
            );

          case "quote":
            return (
              <blockquote
                key={i}
                className="my-8 border-l-2 border-neon bg-neon-dim px-6 py-5 font-display text-lg italic text-white"
              >
                {b.text}
              </blockquote>
            );

          case "callout":
            return (
              <aside key={i} className="clip-corner-sm my-8 bg-violet-dim p-6">
                <p className="mb-2 font-display text-sm italic uppercase tracking-wider text-neon-soft">
                  {b.title}
                </p>
                <p className="text-[15px] leading-relaxed text-white">{b.text}</p>
              </aside>
            );

          case "table":
            return (
              <div key={i} className="my-8 overflow-x-auto border border-line">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-violet-dim">
                      {b.head.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="border-b border-line px-4 py-3 font-display text-xs italic uppercase tracking-wider text-neon-soft"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-b border-line/60 last:border-0">
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            className={`px-4 py-3 align-top ${
                              c === 0 ? "font-semibold text-white" : "text-secondary"
                            }`}
                            dangerouslySetInnerHTML={{ __html: cell }}
                          />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
