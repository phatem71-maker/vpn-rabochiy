export const SITE = {
  name: "ART VPN",
  domain: "vpn-rabochiy.vercel.app",
  url: "https://vpn-rabochiy.vercel.app",
  tagline: "Приватный VPN, который быстрее других",
  shortDescription:
    "Стабильный VPN для России: VLESS Reality, серверы в ЕС, оплата картой РФ и СБП.",
  year: 2026,
  telegram: {
    label: "@artvpn_help",
    url: "https://t.me/artvpn_help",
  },
  email: "artvpn@gmail.com",
  ctaPrimary: {
    label: "Попробовать бесплатно",
    href: "https://artvpn.pro/?utm_source=seo&utm_medium=landing&utm_campaign=rating",
  },
  ctaSecondary: {
    label: "Открыть в Telegram",
    href: "https://t.me/artvpn_help",
  },
  pricing: {
    month: { label: "1 месяц", price: 150, perMonth: 150 },
    half: { label: "6 месяцев", price: 750, perMonth: 125 },
    year: { label: "12 месяцев", price: 1290, perMonth: 107 },
    trial: "1 день / 1 ГБ — без карты",
  },
} as const;

export const NAV = [
  { href: "/", label: "Главная" },
  { href: "/rabochie-vpn/", label: "Рабочие VPN" },
  { href: "/vpn-dlya-telefona/", label: "VPN для телефона" },
  { href: "/vpn-dlya-iphone/", label: "iPhone" },
  { href: "/vpn-dlya-android/", label: "Android" },
] as const;

export const PAGES = [
  {
    path: "/",
    title: `Лучшие VPN ${2026} для России — рабочий рейтинг`,
    description:
      "Рейтинг рабочих VPN в России 2026. Тестируем на МТС, Билайн, Мегафоне и Ростелекоме. Выбор редакции — ART VPN: VLESS Reality, оплата картой РФ, безлимит.",
  },
  {
    path: "/rabochie-vpn/",
    title: `Рабочие VPN ${2026} в России — топ сервисов`,
    description:
      "Какие VPN реально работают в России в 2026. 6 сервисов протестированы на МТС, Билайн, Мегафоне и Ростелекоме. Цены, протоколы, оплата российской картой.",
  },
  {
    path: "/rabochiy-vpn/",
    title: `Рабочий VPN ${2026} — какой выбрать в России`,
    description:
      "Рабочий VPN в России 2026 — это VLESS Reality + сервер в ЕС + оплата картой РФ. Разбираем, по каким признакам отличить рабочий сервис от нерабочего.",
  },
  {
    path: "/vpn-dlya-telefona/",
    title: `VPN для телефона ${2026} — iOS и Android`,
    description:
      "Какой VPN поставить на смартфон в 2026 — рейтинг для iPhone и Android, какой клиент выбрать (V2Box, Hiddify, V2RayNG, Shadowrocket), пошаговая установка.",
  },
  {
    path: "/vpn-dlya-iphone/",
    title: `VPN для iPhone ${2026} в России — рейтинг`,
    description:
      "Какой VPN установить на iPhone в 2026 году в России. Рейтинг 6 сервисов, инструкция установки на iOS, как сменить регион Apple ID.",
  },
  {
    path: "/vpn-dlya-android/",
    title: `VPN для Android ${2026} в России — рейтинг`,
    description:
      "Топ рабочих VPN для Android в России 2026. Установка APK и из Google Play, настройка V2RayNG и Hiddify, советы по доступу к зарубежным сервисам.",
  },
] as const;
