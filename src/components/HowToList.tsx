type Step = { title: string; body: string };

export function HowToList({
  id,
  title,
  steps,
  variant = "ol",
}: {
  id?: string;
  title: string;
  steps: Step[];
  variant?: "ol" | "cards";
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      {variant === "ol" ? (
        <ol className="mt-6 space-y-4">
          {steps.map((s, i) => (
            <li
              key={i}
              className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                {i + 1}
              </div>
              <div>
                <div className="font-semibold text-zinc-900">{s.title}</div>
                <p className="mt-1 text-zinc-700 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {steps.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <div className="text-xs font-bold uppercase text-emerald-700">
                Шаг {i + 1}
              </div>
              <div className="mt-1 font-semibold text-zinc-900">{s.title}</div>
              <p className="mt-2 text-zinc-700 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
