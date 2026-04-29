export const SITE = {
  name: "ART VPN",
  domain: "artvpn.pro",
  url: "https://artvpn.pro",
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
  { href: "/vpn-dlya-iphone/", label: "VPN для iPhone" },
  { href: "/vpn-dlya-android/", label: "VPN для Android" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const PAGES = [
  {
    path: "/",
    title: `Лучшие VPN ${2026} в России — рабочие сервисы для iPhone, Android и ПК`,
    description:
      "Рейтинг рабочих VPN в России 2026. Тестируем на МТС, Билайн, Мегафон и Ростелеком. Выбор редакции — ART VPN: VLESS Reality, оплата картой РФ, безлимит.",
  },
  {
    path: "/vpn-dlya-iphone/",
    title: `Лучшие VPN для iPhone ${2026} — рабочие сервисы на iOS в России`,
    description:
      "Какой VPN установить на iPhone в 2026 году в России. Рейтинг 6 сервисов, инструкция установки на iOS без App Store, как сменить регион Apple ID.",
  },
  {
    path: "/vpn-dlya-android/",
    title: `Лучшие VPN для Android ${2026} — рабочие сервисы на телефоне`,
    description:
      "Топ рабочих VPN для Android в России 2026. Установка APK и из Google Play, настройка V2RayNG / Hiddify, обход блокировок YouTube и Telegram.",
  },
] as const;
