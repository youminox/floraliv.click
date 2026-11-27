export const SHOP = "https://carlos-lingan.site.fuxion.com/producto/flora-liv/";
export const CHAT_ENDPOINT_PUBLIC = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/floraliv-chat";
export const PRICE = "S/ 154.00";
export const PRICE_SHORT = "S/ 154";
export const PRICE_PER_STICK = "S/ 5.50";
export const VISITOR_KEY = "fl_visitor";
export const COUNTRY_KEY = "fl_country";
export const COUNTRY_EVENT = "fl:country-change";
export const OPEN_CHAT_EVENT = "fl:open-chat";

export type CountryCode = "PE" | "CO" | "US" | "MX" | "EC" | "GT";

export interface CountryStoreInfo {
  code: CountryCode;
  flag: string;
  name: string;
  nameEn: string;
  sku: string;
  presentation: string;
  presentationEn: string;
  sticks: number;
  price: number;
  currency: string;
  formattedPrice: string;
  shortPrice: string;
  perStick: string;
  shopUrl: string;
  altPresentation?: {
    sku: string;
    label: string;
    labelEn: string;
    sticks: number;
    price: number;
    formattedPrice: string;
    perStick: string;
    shopUrl: string;
  };
}

export const COUNTRY_STORES: Record<CountryCode, CountryStoreInfo> = {
  PE: {
    code: "PE",
    flag: "🇵🇪",
    name: "Perú",
    nameEn: "Peru",
    sku: "142953",
    presentation: "Doypack 28 sticks × 5 g",
    presentationEn: "Doypack 28 sticks × 5 g",
    sticks: 28,
    price: 154,
    currency: "PEN",
    formattedPrice: "S/ 154.00",
    shortPrice: "S/ 154",
    perStick: "S/ 5.50",
    shopUrl: "https://carlos-lingan.site.fuxion.com/producto/flora-liv/",
  },
  CO: {
    code: "CO",
    flag: "🇨🇴",
    name: "Colombia",
    nameEn: "Colombia",
    sku: "147559",
    presentation: "Doypack 28 sticks × 5 g",
    presentationEn: "Doypack 28 sticks × 5 g",
    sticks: 28,
    price: 165700,
    currency: "COP",
    formattedPrice: "$ 165.700 COP",
    shortPrice: "$ 165.7k",
    perStick: "$ 5.918 COP",
    shopUrl: "https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/",
    altPresentation: {
      sku: "149132",
      label: "Doypack 7 sticks × 5 g",
      labelEn: "Doypack 7 sticks × 5 g",
      sticks: 7,
      price: 46400,
      formattedPrice: "$ 46.400 COP",
      perStick: "$ 6.629 COP",
      shopUrl: "https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/",
    },
  },
  US: {
    code: "US",
    flag: "🇺🇸",
    name: "Estados Unidos",
    nameEn: "United States",
    sku: "147373",
    presentation: "Caja 28 sticks × 5 g",
    presentationEn: "Box 28 sticks × 5 g",
    sticks: 28,
    price: 53,
    currency: "USD",
    formattedPrice: "$ 53.00 USD",
    shortPrice: "$ 53",
    perStick: "$ 1.89 USD",
    shopUrl: "https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/",
  },
  MX: {
    code: "MX",
    flag: "🇲🇽",
    name: "México",
    nameEn: "Mexico",
    sku: "143870",
    presentation: "Caja 28 sticks × 5 g",
    presentationEn: "Box 28 sticks × 5 g",
    sticks: 28,
    price: 950,
    currency: "MXN",
    formattedPrice: "$ 950.00 MXN",
    shortPrice: "$ 950 MXN",
    perStick: "$ 33.93 MXN",
    shopUrl: "https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/",
  },
  EC: {
    code: "EC",
    flag: "🇪🇨",
    name: "Ecuador",
    nameEn: "Ecuador",
    sku: "147566",
    presentation: "Doypack 28 sticks × 5 g",
    presentationEn: "Doypack 28 sticks × 5 g",
    sticks: 28,
    price: 51.3,
    currency: "USD",
    formattedPrice: "$ 51.30 USD",
    shortPrice: "$ 51.30",
    perStick: "$ 1.83 USD",
    shopUrl: "https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/",
  },
  GT: {
    code: "GT",
    flag: "🇬🇹",
    name: "Guatemala",
    nameEn: "Guatemala",
    sku: "145746",
    presentation: "Caja 28 sticks × 5 g",
    presentationEn: "Box 28 sticks × 5 g",
    sticks: 28,
    price: 375,
    currency: "GTQ",
    formattedPrice: "Q 375.00 GTQ",
    shortPrice: "Q 375",
    perStick: "Q 13.39 GTQ",
    shopUrl: "https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/",
  },
};

export const COUNTRY_LIST: CountryStoreInfo[] = [
  COUNTRY_STORES.PE,
  COUNTRY_STORES.CO,
  COUNTRY_STORES.US,
  COUNTRY_STORES.MX,
  COUNTRY_STORES.EC,
  COUNTRY_STORES.GT,
];

export function getVisitor() {
  try {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v) {
      v = "v-" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(VISITOR_KEY, v);
    }
    return v;
  } catch {
    return "anon";
  }
}

export function getStoredCountry(defaultLocale: "es" | "en" = "es"): CountryCode {
  try {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(COUNTRY_KEY) as CountryCode | null;
      if (saved && saved in COUNTRY_STORES) return saved;
      if (window.location.pathname.startsWith("/en")) return "US";
    }
  } catch {
    /* noop */
  }
  return defaultLocale === "en" ? "US" : "PE";
}

export function setStoredCountry(code: CountryCode) {
  try {
    localStorage.setItem(COUNTRY_KEY, code);
    window.dispatchEvent(new CustomEvent(COUNTRY_EVENT, { detail: code }));
  } catch {
    /* noop */
  }
}

/** Registra un clic hacia la tienda oficial (sendBeacon, sin bloquear la navegación). */
export function trackClick(source: string, extra: Record<string, unknown> = {}) {
  try {
    const country = (extra.country as CountryCode) || getStoredCountry();
    const store = COUNTRY_STORES[country] || COUNTRY_STORES.PE;
    const body = JSON.stringify({
      mode: "track_click",
      source,
      country,
      visitor_id: getVisitor(),
      shop_url: (extra.shop_url as string) || store.shopUrl,
      page_url: typeof window !== "undefined" ? window.location.href : "https://floraliv.click/",
      ...extra,
    });
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      navigator.sendBeacon(CHAT_ENDPOINT_PUBLIC, new Blob([body], { type: "text/plain" }));
    } else {
      fetch(CHAT_ENDPOINT_PUBLIC, { method: "POST", body, keepalive: true }).catch(() => {});
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).gtag?.("event", "click_tienda", { source, country });
  } catch {
    /* noop */
  }
}
