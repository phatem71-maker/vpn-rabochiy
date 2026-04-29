export type FaqItem = { q: string; a: string };

export function Faq({ items, id = "faq" }: { items: FaqItem[]; id?: string }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
        Частые вопросы
      </h2>
      <div className="mt-6 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
        {items.map((it, i) => (
          <details key={i} className="group p-5 md:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-zinc-900">
              <span>{it.q}</span>
              <span className="ml-2 mt-0.5 text-zinc-400 group-open:rotate-45 transition-transform text-xl leading-none">
                +
              </span>
            </summary>
            <p className="mt-3 text-zinc-700 leading-relaxed">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
