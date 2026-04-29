import type { Service } from "@/lib/services";

export function ComparisonTable({ services }: { services: Service[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
      <table className="w-full min-w-[720px] text-sm">
        <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            <th className="px-4 py-3 font-semibold">VPN</th>
            <th className="px-4 py-3 font-semibold">Цена/мес</th>
            <th className="px-4 py-3 font-semibold">Протоколы</th>
            <th className="px-4 py-3 font-semibold">Оплата РФ</th>
            <th className="px-4 py-3 font-semibold">Kill Switch</th>
            <th className="px-4 py-3 font-semibold">Бесплатно</th>
            <th className="px-4 py-3 font-semibold">Оценка</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr
              key={s.slug}
              className={
                s.isOwn
                  ? "bg-emerald-50/60 font-medium"
                  : "border-t border-zinc-100"
              }
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden>{s.emoji}</span>
                  <a
                    href={`#review-${s.slug}`}
                    className="font-semibold text-zinc-900 hover:text-emerald-700"
                  >
                    {s.name}
                  </a>
                </div>
              </td>
              <td className="px-4 py-3 text-zinc-700">{s.specs.price}</td>
              <td className="px-4 py-3 text-zinc-700">{s.specs.protocols}</td>
              <td className="px-4 py-3 text-zinc-700">{s.specs.payRu}</td>
              <td className="px-4 py-3 text-zinc-700">{s.specs.killSwitch}</td>
              <td className="px-4 py-3 text-zinc-700">{s.specs.free}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-bold text-zinc-800">
                  {s.score.toFixed(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
