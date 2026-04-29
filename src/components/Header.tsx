import Link from "next/link";
import { CtaButton } from "./CtaButton";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-white text-sm">
            A
          </span>
          <span className="text-lg">{SITE.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-700">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-emerald-600">
              {n.label}
            </Link>
          ))}
        </nav>
        <CtaButton href={SITE.ctaPrimary.href} size="sm" external>
          Попробовать
        </CtaButton>
      </div>
    </header>
  );
}
