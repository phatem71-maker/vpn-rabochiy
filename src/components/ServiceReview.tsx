import { CtaButton } from "./CtaButton";
import { SITE } from "@/lib/site";
import type { Service } from "@/lib/services";

export function ServiceReview({ service }: { service: Service }) {
  const cta = service.cta ?? SITE.ctaPrimary;
  return (
    <section
      id={`review-${service.slug}`}
      className="scroll-mt-20 rounded-2xl border border-zinc-200 bg-white p-6 md:p-8"
    >
      <header className="flex flex-wrap items-baseline gap-3 border-b border-zinc-200 pb-4">
        <span className="text-2xl">{service.emoji}</span>
        <h3 className="text-2xl font-bold tracking-tight">
          {service.rank}. {service.name}
        </h3>
        <span className="ml-auto rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
          {service.score.toFixed(1)} / 10
        </span>
      </header>

      <p className="mt-4 text-zinc-700 leading-relaxed">{service.pitch}</p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <table className="w-full border-collapse text-sm">
          <tbody>
            {Object.entries(specsLabels).map(([key, label]) => (
              <tr key={key} className="border-b border-zinc-100 last:border-0">
                <td className="py-2 pr-4 text-zinc-500">{label}</td>
                <td className="py-2 font-medium text-zinc-800">
                  {service.specs[key as keyof typeof specsLabels]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 md:gap-3">
          <div className="rounded-xl bg-emerald-50 p-4">
            <div className="text-sm font-bold text-emerald-800">Плюсы</div>
            <ul className="mt-2 space-y-1.5 text-sm text-emerald-900">
              {service.pros.map((p) => (
                <li key={p} className="flex gap-2">
                  <span aria-hidden>✅</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-rose-50 p-4">
            <div className="text-sm font-bold text-rose-800">Минусы</div>
            <ul className="mt-2 space-y-1.5 text-sm text-rose-900">
              {service.cons.map((c) => (
                <li key={c} className="flex gap-2">
                  <span aria-hidden>❌</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {service.isOwn && (
        <div className="mt-6 flex flex-wrap gap-3">
          <CtaButton href={cta.href} size="lg" external>
            {cta.label}
          </CtaButton>
          <CtaButton href={SITE.ctaSecondary.href} size="lg" variant="ghost" external>
            {SITE.ctaSecondary.label}
          </CtaButton>
        </div>
      )}
    </section>
  );
}

const specsLabels = {
  price: "Цена",
  protocols: "Протоколы",
  servers: "Серверы",
  countries: "Страны",
  devices: "Устройств",
  payRu: "Оплата из РФ",
  killSwitch: "Kill Switch",
  free: "Бесплатно",
  logs: "Логи",
  jurisdiction: "Юрисдикция",
} as const;
