import Link from "next/link";
import { PAGES } from "@/lib/site";

export function RelatedPages({ exclude }: { exclude: string }) {
  const others = PAGES.filter((p) => p.path !== exclude);
  return (
    <section
      id="related"
      className="scroll-mt-20 rounded-2xl border border-zinc-200 bg-white p-6 md:p-8"
    >
      <h2 className="text-xl md:text-2xl font-bold tracking-tight">
        Читайте также
      </h2>
      <p className="mt-2 text-sm text-zinc-600">
        Соседние гайды и рейтинги по теме рабочих VPN в России.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {others.map((p) => (
          <li key={p.path}>
            <Link
              href={p.path}
              className="group block rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/60"
            >
              <div className="text-sm font-semibold text-zinc-900 group-hover:text-emerald-800">
                {p.title.split(" — ")[0]}
              </div>
              <div className="mt-1 text-xs text-zinc-600 line-clamp-2">
                {p.description}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
