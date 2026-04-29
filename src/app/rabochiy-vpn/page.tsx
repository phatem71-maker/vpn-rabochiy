import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { RatingCard } from "@/components/RatingCard";
import { Faq, type FaqItem } from "@/components/Faq";
import { RelatedPages } from "@/components/RelatedPages";
import { SectionContent } from "@/components/SectionContent";
import { JsonLd } from "@/components/JsonLd";
import { CtaButton } from "@/components/CtaButton";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import {
  articleJsonLd,
  faqJsonLd,
  itemListJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";

const TITLE = `Рабочий VPN ${SITE.year} — какой выбрать в России`;
const DESCRIPTION = `Рабочий VPN в России ${SITE.year} — это VLESS Reality + сервер в ЕС + оплата картой РФ. Разбираем, по каким признакам отличить рабочий сервис от нерабочего.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/rabochiy-vpn/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/rabochiy-vpn/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какой рабочий VPN выбрать в ${SITE.year}?`,
    a: `Тот, что использует VLESS Reality, имеет серверы в ЕС и принимает оплату из РФ. Из тестированных нами 6 сервисов лучшим оказался ${SITE.name}: 9.8/10 по совокупности параметров, 150 ₽/мес.`,
  },
  {
    q: "Что значит «рабочий VPN»",
    a: "Сервис, который в реальных условиях у российского провайдера: 1) подключается за 1–3 секунды; 2) не разрывается через 1–2 минуты; 3) держит скорость от 30 Мбит/с; 4) открывает YouTube в 1080p без буферизации. Если хотя бы одно из этих условий не выполняется — сервис нерабочий, как бы красиво его ни рекламировали.",
  },
  {
    q: "Какой VPN самый надёжный для России?",
    a: `Самые надёжные — те, что используют VLESS Reality + uTLS. Среди них наш топ-1 — ${SITE.name}: 100% аптайм на МТС, Билайн, Мегафон, Ростелеком за последний квартал.`,
  },
  {
    q: "Бесплатный рабочий VPN существует?",
    a: "Полностью бесплатных рабочих VPN под Россию практически нет. Бесплатные тарифы (как у ZoogVPN или AdGuard VPN) дают 3–10 ГБ/мес — этого хватает только на простые задачи. Для нормальной работы нужен платный сервис. Адекватный диапазон цен — 100–200 ₽/мес.",
  },
  {
    q: "Какой VPN работает на МТС?",
    a: `Все VPN на VLESS Reality. Конкретно тестировали — ${SITE.name}, ZoogVPN, Trust.Zone, AdGuard VPN. ${SITE.name} показал лучшую стабильность: ни одного разрыва за 30 дней мониторинга.`,
  },
  {
    q: "Какой VPN работает на Билайн?",
    a: `Та же ситуация, что и на МТС. ${SITE.name} держит соединение, ZoogVPN иногда подвисает в часы пик, у Hotspot Shield на Билайн были разрывы у 15% тестов.`,
  },
  {
    q: "Какой VPN работает на Мегафоне?",
    a: `Мегафон применяет менее агрессивную фильтрацию, чем МТС. На нём работают почти все VPN из топа, но ${SITE.name} показал лучшие пинги — 32 мс до Нидерландов.`,
  },
  {
    q: "Какой VPN работает на Ростелекоме?",
    a: "Ростелеком имеет самую жёсткую фильтрацию по DPI. Стабильно проходит только Reality — другие протоколы периодически блокируются. ART VPN, Trust.Zone и AdGuard VPN на Reality прошли тесты без замечаний.",
  },
];

const PAGE_URL = `${SITE.url}/rabochiy-vpn/`;
const TOP3 = SERVICES.slice(0, 3);

export default function RabochiyVpnPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            url: PAGE_URL,
            headline: TITLE,
            description: DESCRIPTION,
          }),
          itemListJsonLd(TOP3, PAGE_URL),
          faqJsonLd(FAQ_ITEMS),
          breadcrumbJsonLd([
            { name: "Главная", url: `${SITE.url}/` },
            { name: "Рабочий VPN", url: PAGE_URL },
          ]),
        ]}
      />

      <Hero
        eyebrow={`Гайд · обновлено в ${SITE.year}`}
        title={`Рабочий VPN ${SITE.year} — какой выбрать в России`}
        intro={`Понятие «рабочий VPN» в ${SITE.year} году сильно поменялось. Половина сервисов, которые работали в 2022, сейчас бесполезны. Разбираем — по каким техническим признакам отличить рабочий VPN от устаревшего, и какой реально выбрать.`}
        showOperators={false}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <SectionContent
          id="what-is-working"
          title="Что такое «рабочий VPN» в 2026 году"
          intro="Раньше любой VPN с серверами за рубежом считался «рабочим». В 2026 это не так. Чтобы сервис реально работал в России, у него должны быть три вещи."
          blocks={[
            {
              heading: "1. Маскирующийся протокол",
              paragraphs: [
                "Российские операторы используют DPI-оборудование TSPU. Оно распознаёт WireGuard, OpenVPN и IKEv2 как «VPN-трафик» и блокирует. Стабильно проходят только протоколы с обфускацией: VLESS Reality, Shadowsocks 2022, AmneziaWG, Trojan-go.",
                "Reality особенно хорошо себя показал — он притворяется TLS-рукопожатием к реальному сайту (например, www.amazon.com), и DPI не отличает его от обычного браузерного трафика.",
              ],
            },
            {
              heading: "2. Сервер в ЕС, а не в США",
              paragraphs: [
                "Скорость и пинг определяются физическим расстоянием. До Нидерландов от Москвы — 30–40 мс. До Нью-Йорка — 130–150 мс. На играх и видеозвонках разница ощущается мгновенно.",
                "Оптимальные локации: Нидерланды, Германия, Финляндия, Швейцария, Швеция. ART VPN держит ноды во всех этих странах + резерв в Москве.",
              ],
            },
            {
              heading: "3. Оплата российскими методами",
              paragraphs: [
                "PayPal, Stripe, Apple Pay для российских карт не работают. Реальные варианты: карта РФ через ЮKassa/Робокассу, СБП, USDT (TRC-20 или TRX), TON.",
                "Если сервис принимает только зарубежную карту — он автоматически нерабочий для большинства россиян.",
              ],
            },
          ]}
        />

        <section id="top3" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Топ-3 рабочих VPN в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            Краткий шорт-лист сервисов, у которых сошлись все три критерия. Полный рейтинг на 6 сервисов — на странице{" "}
            <a href="/rabochie-vpn/" className="text-emerald-700 underline">
              рабочие VPN
            </a>
            .
          </p>
          <div className="mt-8 grid gap-5">
            {TOP3.map((s) => (
              <RatingCard key={s.slug} service={s} />
            ))}
          </div>
        </section>

        <SectionContent
          id="how-to-test"
          title="Как самому проверить, рабочий ли VPN"
          intro="Тест занимает 5 минут. Подключитесь к VPN и проверьте по чек-листу:"
          blocks={[
            {
              bullets: [
                "Откройте 2ip.ru — IP должен быть зарубежным (Нидерланды, Швейцария и т.п.).",
                "Откройте YouTube любое видео в 1080p — должно играть без буферизации первые 30 секунд.",
                "Запустите fast.com — скорость должна быть ≥ 30 Мбит/с (для дома с тарифом 100 Мбит/с — норма 50–80).",
                "Откройте dnsleaktest.com → Standard test — все DNS-серверы должны быть зарубежными.",
                "Подождите 10 минут и проверьте, не разорвалось ли соединение (на 2ip.ru обновите страницу).",
              ],
              paragraphs: [
                "Если все пять пунктов выполнены — VPN рабочий. Если хотя бы один проваливается — ищите другой сервис.",
              ],
            },
          ]}
        />

        <section className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 md:p-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Готовый рабочий VPN — {SITE.name}
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-700">
              Все три критерия закрыты: VLESS Reality, серверы в ЕС, оплата картой РФ. Триал — 1 день бесплатно. Не подойдёт — просто не продлевайте.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CtaButton href={SITE.ctaPrimary.href} size="lg" external>
                {SITE.ctaPrimary.label} →
              </CtaButton>
              <CtaButton href={SITE.ctaSecondary.href} size="lg" variant="ghost" external>
                {SITE.ctaSecondary.label}
              </CtaButton>
            </div>
          </div>
        </section>

        <RelatedPages exclude="/rabochiy-vpn/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
