import { CtaButton } from "./CtaButton";
import { SITE } from "@/lib/site";
import type { Service } from "@/lib/services";

export function RatingCard({ service }: { service: Service }) {
  const isTop = service.rank === 1;
  const cta = service.cta ?? SITE.ctaPrimary;
  return (
    <article
      id={service.slug}
      className={`relative rounded-2xl border bg-white p-5 md:p-7 shadow-sm transition hover:shadow-md ${
        isTop ? "border-emerald-300 ring-1 ring-emerald-200" : "border-zinc-200"
      }`}
    >
      {service.badge && (
        <div className="absolute -top-3 left-5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
          {service.badge}
        </div>
      )}
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-7">
        <div className="flex items-center gap-4 md:flex-col md:items-start">
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-zinc-100 text-3xl">
            {service.emoji}
          </div>
          <div>
            <div className="text-xs font-medium text-zinc-500">№ {service.rank}</div>
            <div className="text-xl font-bold tracking-tight">{service.name}</div>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-zinc-700 leading-relaxed">{service.pitch}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.highlights.map((h) => (
              <span
                key={h}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 md:min-w-[180px]">
          <div className="text-right">
            <div className="text-3xl font-extrabold tracking-tight text-emerald-700">
              {service.score.toFixed(1)}
              <span className="text-sm font-medium text-zinc-400">/10</span>
            </div>
            {service.appStore && (
              <div className="text-xs text-zinc-500">⭐ {service.appStore} App Store</div>
            )}
          </div>
          <CtaButton
            href={cta.href}
            size="md"
            variant={isTop ? "primary" : "ghost"}
            external={cta.href.startsWith("http")}
          >
            {service.isOwn ? "Попробовать" : "Подробнее"}
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
