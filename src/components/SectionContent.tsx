type Block = { heading?: string; paragraphs?: string[]; bullets?: string[] };

export function SectionContent({
  id,
  title,
  intro,
  blocks,
}: {
  id?: string;
  title: string;
  intro?: string;
  blocks?: Block[];
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      {intro && <p className="mt-4 text-zinc-700 leading-relaxed">{intro}</p>}
      {blocks?.map((b, i) => (
        <div key={i} className="mt-6">
          {b.heading && (
            <h3 className="text-lg md:text-xl font-semibold text-zinc-900">
              {b.heading}
            </h3>
          )}
          {b.paragraphs?.map((p, j) => (
            <p key={j} className="mt-2 text-zinc-700 leading-relaxed">
              {p}
            </p>
          ))}
          {b.bullets && (
            <ul className="mt-3 space-y-2 pl-5 list-disc text-zinc-700">
              {b.bullets.map((it, k) => (
                <li key={k} className="leading-relaxed">
                  {it}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
