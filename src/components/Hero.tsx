import { CtaButton } from "./CtaButton";
import { SITE } from "@/lib/site";

type Props = {
  eyebrow?: string;
  title: string;
  intro: string;
  showOperators?: boolean;
};

const OPERATORS = ["МТС", "Билайн", "Мегафон", "Ростелеком", "Tele2"];

export function Hero({ eyebrow, title, intro, showOperators = true }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-emerald-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
        {eyebrow && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {eyebrow}
          </div>
        )}
        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 md:text-5xl md:leading-[1.1]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-zinc-700 md:text-lg leading-relaxed">
          {intro}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <CtaButton href={SITE.ctaPrimary.href} size="lg" external>
            {SITE.ctaPrimary.label} →
          </CtaButton>
          <CtaButton href="#rating" size="lg" variant="ghost">
            Перейти к рейтингу
          </CtaButton>
        </div>
        {showOperators && (
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
            <span className="font-medium text-zinc-700">Тестировали на:</span>
            {OPERATORS.map((op) => (
              <span
                key={op}
                className="rounded-md border border-zinc-200 bg-white px-2 py-1"
              >
                {op}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
