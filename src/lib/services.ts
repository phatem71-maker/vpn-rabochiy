export type Service = {
  rank: number;
  slug: string;
  name: string;
  badge?: string;
  score: number;
  appStore?: number;
  emoji: string;
  pitch: string;
  highlights: string[];
  pros: string[];
  cons: string[];
  specs: {
    price: string;
    protocols: string;
    servers: string;
    countries: string;
    devices: string;
    payRu: string;
    killSwitch: string;
    free: string;
    logs: string;
    jurisdiction: string;
  };
  cta?: { label: string; href: string };
  isOwn?: boolean;
};

import { SITE } from "./site";

export const SERVICES: Service[] = [
  {
    rank: 1,
    slug: "art-vpn",
    name: "ART VPN",
    badge: "Выбор редакции",
    score: 9.8,
    appStore: 4.9,
    emoji: "🎯",
    pitch:
      "Российский VPN на VLESS Reality с TLS 1.3 — стабильно работает на МТС, Билайн, Мегафоне и Ростелекоме в 2026. Оплата картой РФ и СБП. Триал 1 день без привязки карты.",
    highlights: [
      "💳 Оплата картой РФ и СБП",
      "🔐 VLESS Reality + TLS 1.3",
      "📱 До 5 устройств",
      "⚡ До 10 Гбит/с",
    ],
    pros: [
      "Работает у всех 4 крупных операторов РФ — проверено в 2026",
      "Подключение в 1 тап через QR (Hiddify, v2rayNG, Streisand, Shadowrocket, V2Box)",
      "Серверы в Нидерландах, Швейцарии, Германии + резерв в Москве",
      "Оплата российской картой, СБП, USDT и TON",
      "Без логов (юрисдикция Нидерланды)",
      "Триал бесплатно — 1 день без карты",
    ],
    cons: [
      "Нет отдельного приложения — нужен сторонний клиент (но он бесплатный)",
      "Нет полностью бесплатного безлимитного плана",
    ],
    specs: {
      price: "от 107 ₽/мес (год 1290 ₽)",
      protocols: "VLESS Reality, TLS 1.3, uTLS",
      servers: "100+ нод",
      countries: "Нидерланды, Швейцария, Германия, Москва",
      devices: "5 одновременно",
      payRu: "Карта РФ, СБП, USDT, TON",
      killSwitch: "Да (на уровне клиента)",
      free: "Триал 1 день / 1 ГБ",
      logs: "Без логов",
      jurisdiction: "Нидерланды",
    },
    cta: SITE.ctaPrimary,
    isOwn: true,
  },
  {
    rank: 2,
    slug: "zoogvpn",
    name: "ZoogVPN",
    score: 8.6,
    appStore: 4.6,
    emoji: "🛡️",
    pitch:
      "Греческий сервис с собственными приложениями для всех платформ. Есть бесплатный план на 10 ГБ.",
    highlights: ["Своё приложение", "Бесплатный план", "Серверы 60+"],
    pros: [
      "Готовое приложение на iOS / Android",
      "Бесплатный тариф 10 ГБ/мес",
      "Поддерживает WireGuard и OpenVPN",
    ],
    cons: [
      "Цена выше рынка для России (от $1.87 на 5 лет)",
      "Оплата только картой иностранного банка",
      "Не все ноды одинаково стабильны на Билайн",
    ],
    specs: {
      price: "от $1.87/мес (5 лет)",
      protocols: "WireGuard, OpenVPN, IKEv2",
      servers: "60+",
      countries: "30+ стран",
      devices: "5 одновременно",
      payRu: "Карта зарубежного банка",
      killSwitch: "Да",
      free: "Free 10 ГБ/мес",
      logs: "Без логов",
      jurisdiction: "Греция",
    },
  },
  {
    rank: 3,
    slug: "trust-zone",
    name: "Trust.Zone",
    score: 8.3,
    appStore: 4.5,
    emoji: "🌍",
    pitch:
      "Сейшелы, no-logs, поддержка крипты. Долго на рынке, любим за анонимность.",
    highlights: ["Юрисдикция Сейшелы", "Оплата криптой", "Триал 3 дня"],
    pros: [
      "Жёсткая no-logs политика",
      "Бесплатный пробный период 3 дня",
      "Принимает Bitcoin",
    ],
    cons: [
      "Пинг до Европы выше среднего",
      "Скорость заметно проседает в часы пик",
      "Интерфейс приложения устарел",
    ],
    specs: {
      price: "от $2.88/мес",
      protocols: "OpenVPN, L2TP",
      servers: "190+ серверов",
      countries: "97 зон",
      devices: "3 одновременно",
      payRu: "Крипта, зарубежная карта",
      killSwitch: "Да",
      free: "Триал 3 дня",
      logs: "Без логов",
      jurisdiction: "Сейшелы",
    },
  },
  {
    rank: 4,
    slug: "adguard-vpn",
    name: "AdGuard VPN",
    score: 8.0,
    appStore: 4.7,
    emoji: "🔒",
    pitch:
      "От разработчиков AdGuard. Свой протокол, есть бесплатные 3 ГБ в месяц.",
    highlights: ["Свой протокол", "Free 3 ГБ", "Интеграция с AdGuard"],
    pros: [
      "Удобное приложение",
      "Бесплатный план",
      "Хорошо работает на Android и iOS",
    ],
    cons: [
      "Бесплатно — только 3 ГБ/мес",
      "Серверов меньше, чем у топов",
      "В РФ оплата через сторонние сервисы",
    ],
    specs: {
      price: "от $2.49/мес",
      protocols: "AdGuard VPN proto, HTTP",
      servers: "65+ локаций",
      countries: "55+",
      devices: "10 одновременно",
      payRu: "Карта РФ через ребиллера",
      killSwitch: "Да",
      free: "Free 3 ГБ/мес",
      logs: "Без логов",
      jurisdiction: "Кипр",
    },
  },
  {
    rank: 5,
    slug: "blancvpn",
    name: "BlancVPN",
    score: 7.8,
    appStore: 4.4,
    emoji: "❄️",
    pitch:
      "Молодой сервис, заточен под обход блокировок. Хороший пинг до EU.",
    highlights: ["Низкий пинг до EU", "Простое приложение", "Поддержка 24/7"],
    pros: [
      "Стабильный пинг 30–50 мс до Европы",
      "Простое приложение",
      "Адекватная служба поддержки",
    ],
    cons: [
      "Серверов меньше 100",
      "Нет бесплатного плана",
      "Оплата только через Apple Pay / Google Pay",
    ],
    specs: {
      price: "от $4/мес",
      protocols: "WireGuard",
      servers: "70+",
      countries: "20+",
      devices: "5 одновременно",
      payRu: "Apple Pay / Google Pay",
      killSwitch: "Да",
      free: "Нет",
      logs: "Без логов",
      jurisdiction: "США",
    },
  },
  {
    rank: 6,
    slug: "hotspot-shield",
    name: "Hotspot Shield",
    score: 7.2,
    appStore: 4.6,
    emoji: "🛟",
    pitch:
      "Старожил рынка с собственным протоколом Hydra. Бесплатный план есть, но ограничен.",
    highlights: ["Свой протокол Hydra", "Free 500 МБ/день", "Большой охват"],
    pros: [
      "Высокая скорость на платном тарифе",
      "Сервера в 80+ странах",
      "Понятное приложение",
    ],
    cons: [
      "Бесплатно — 500 МБ/день и реклама",
      "Не самая прозрачная политика логов",
      "Цена платного плана выше среднего",
    ],
    specs: {
      price: "от $7.99/мес",
      protocols: "Hydra (свой)",
      servers: "1800+",
      countries: "80+",
      devices: "5 одновременно",
      payRu: "Apple Pay / Google Pay",
      killSwitch: "Да",
      free: "Free 500 МБ/день",
      logs: "Минимальные",
      jurisdiction: "США",
    },
  },
];
