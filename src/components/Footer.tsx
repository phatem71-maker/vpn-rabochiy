import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-white text-sm font-bold">
                A
              </span>
              <span className="text-lg font-bold">{SITE.name}</span>
            </div>
            <p className="mt-3 max-w-md text-sm text-zinc-600">
              {SITE.tagline}. {SITE.shortDescription}
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900">Платформы</div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <Link href="/vpn-dlya-iphone/" className="hover:text-emerald-700">
                  VPN для iPhone
                </Link>
              </li>
              <li>
                <Link href="/vpn-dlya-android/" className="hover:text-emerald-700">
                  VPN для Android
                </Link>
              </li>
              <li>
                <a href={SITE.ctaPrimary.href} className="hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
                  VPN для ПК
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900">Контакты</div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <a href={SITE.telegram.url} className="hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
                  Telegram: {SITE.telegram.label}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-emerald-700">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.url} className="hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
                  {SITE.domain}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <div>
            © {SITE.year} {SITE.name}. Все права защищены.
          </div>
          <div className="max-w-2xl md:text-right">
            Информация о сторонних VPN-сервисах приведена для сравнения и взята из открытых источников. Цены и параметры могут меняться. Использование VPN — ответственность пользователя.
          </div>
        </div>
      </div>
    </footer>
  );
}
