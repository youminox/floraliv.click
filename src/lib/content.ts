import fs from "node:fs";
import path from "node:path";
import product from "@/data/product.json";
import categories from "@/data/categories.json";

export type Locale = "es" | "en";

export const SITE_URL = "https://floraliv.click";
export const SITE_NAME = "Flora Liv · FuXion";
export const SHOP_URL = product.shopUrl;
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_FULL_NAME = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Perú";
export const LEGAL_EMAIL = "info@charlielingan.com";
export const LEGAL_LINE =
  "Distribuidor autorizado independiente: CARLOS EDEN LINGAN BORJA, domiciliado en Lima, Perú (info@charlielingan.com)";
export const LEGAL_LINE_EN =
  "Independent Authorized FuXion Distributor: CARLOS EDEN LINGAN BORJA, domiciled in Lima, Peru (info@charlielingan.com)";
export const NOT_MEDICINE =
  "no es un medicamento; no diagnostica, trata, cura ni previene enfermedades";
export const NOT_MEDICINE_EN =
  "is a functional food supplement, not a medicine; it does not diagnose, treat, cure, or prevent any disease";
export const PUBLISHED = "2026-11-26";
export const PRICE_VERIFIED_LABEL = "26/11/2026";
export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/floraliv-chat";
export const PRODUCT_PATH_ES = "/es/comprar-flora-liv/";
export const PRODUCT_PATH_EN = "/en/buy-flora-liv/";
export const PRODUCT_PATH = "/es/comprar-flora-liv/";

export { product };

export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: "callout";
      variant: "etiqueta" | "fabricante" | "aviso" | "tip";
      title?: string;
      text: string;
    }
  | { type: "steps"; items: { name: string; text: string }[] }
  | { type: "cta"; text: string };

export type Article = {
  slug: string;
  pillar: string;
  path: string;
  locale?: Locale;
  isPillar: boolean;
  intentType?: "informational" | "transactional";
  countryFocus?: string;
  primaryKeyword: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  readingMinutes: number;
  image: { prompt: string; alt: string };
  blocks: Block[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  related: string[];
  datePublished: string;
  dateModified: string;
  imageUrl: string | null;
};

export type Category = (typeof categories)[number];

const DIR_ES = path.join(process.cwd(), "src/content/articles");
const DIR_EN = path.join(process.cwd(), "src/content/articles-en");
const PUBLIC = path.join(process.cwd(), "public");

const cache: Record<Locale, Article[] | null> = { es: null, en: null };

function isValidArticle(a: Partial<Article>): a is Article {
  return Boolean(
    a &&
      a.slug &&
      a.pillar &&
      a.title &&
      Array.isArray(a.blocks) &&
      a.blocks.length > 0
  );
}

export function normalizePath(p: string, locale: Locale = "es"): string {
  if (!p) return `/${locale}/`;
  let clean = p.startsWith("/") ? p : `/${p}`;
  if (!clean.endsWith("/")) clean += "/";
  if (clean.startsWith("/es/") || clean.startsWith("/en/")) {
    return `/${locale}/${clean.slice(4)}`;
  }
  return `/${locale}${clean}`;
}

export function getAllContent(locale: Locale = "es"): Article[] {
  if (cache[locale]) return cache[locale]!;
  const dir = locale === "en" && fs.existsSync(DIR_EN) && fs.readdirSync(DIR_EN).some((f) => f.endsWith(".json")) ? DIR_EN : DIR_ES;
  const files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
    : [];
  const list: Article[] = [];
  const seen = new Set<string>();

  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      if (!isValidArticle(a)) continue;
      const artPath = a.isPillar
        ? `/${locale}/${a.pillar}/`
        : `/${locale}/${a.pillar}/${a.slug}/`;
      if (seen.has(artPath)) continue;
      seen.add(artPath);

      const img = path.join(PUBLIC, "img/articulos", `${a.slug}.webp`);
      const ambImg = path.join(PUBLIC, "img/ambiente", `cat-${a.pillar}.webp`);
      let resolvedImageUrl: string | null = null;
      if (fs.existsSync(img)) {
        resolvedImageUrl = `/img/articulos/${a.slug}.webp`;
      } else if (fs.existsSync(ambImg)) {
        resolvedImageUrl = `/img/ambiente/cat-${a.pillar}.webp`;
      } else {
        resolvedImageUrl = product.images.hero;
      }

      list.push({
        ...a,
        locale,
        path: artPath,
        isPillar: Boolean(a.isPillar),
        image:
          a.image && a.image.alt ? a.image : { prompt: "", alt: a.title },
        faqs: Array.isArray(a.faqs) ? a.faqs : [],
        related: Array.isArray(a.related)
          ? a.related.map((r: string) => normalizePath(r, locale))
          : [],
        quickAnswer: a.quickAnswer || a.excerpt || "",
        excerpt: a.excerpt || a.metaDescription || "",
        seoTitle: a.seoTitle || a.title,
        metaDescription: a.metaDescription || a.excerpt || "",
        datePublished: a.datePublished || PUBLISHED,
        dateModified: a.dateModified || PUBLISHED,
        imageUrl: resolvedImageUrl,
      });
    } catch {
      // ignore malformed JSON
    }
  }

  cache[locale] = list;
  return list;
}

export const getCategories = (): Category[] => categories;
export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
export const getPillar = (slug: string, locale: Locale = "es") =>
  getAllContent(locale).find((a) => a.isPillar && a.pillar === slug);
export const getArticle = (
  pillar: string,
  slug: string,
  locale: Locale = "es"
) =>
  getAllContent(locale).find(
    (a) => !a.isPillar && a.pillar === pillar && a.slug === slug
  );
export const getArticlesIn = (pillar: string, locale: Locale = "es") =>
  getAllContent(locale).filter((a) => !a.isPillar && a.pillar === pillar);
export const getByPath = (p: string, locale: Locale = "es") => {
  const norm = normalizePath(p, locale);
  return getAllContent(locale).find((a) => a.path === norm);
};

export function safeHref(p: string, locale: Locale = "es"): string {
  const norm = normalizePath(p, locale);
  if (getByPath(norm, locale)) return norm;
  const parts = norm.split("/").filter(Boolean);
  const pillar = parts[1];
  if (pillar && getCategory(pillar)) return `/${locale}/${pillar}/`;
  return `/${locale}/`;
}

export function ambient(
  name: string,
  fallback = product.images.lifestyle
): string {
  const rel = `/img/ambiente/${name}.webp`;
  return fs.existsSync(path.join(PUBLIC, rel)) ? rel : fallback;
}

export const hasAmbient = (name: string) =>
  fs.existsSync(path.join(PUBLIC, `/img/ambiente/${name}.webp`));

export const OG_DEFAULT = () => ambient("og-default", product.images.lifestyle);

export function absolute(url: string) {
  return url.startsWith("http") ? url : `${SITE_URL}${url}`;
}

export function trimTitle(t: string) {
  return t.replace(/\s*\|\s*Flora Liv.*$/i, "");
}

export function getOrganizationLd(locale: Locale = "es") {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: SITE_NAME,
    url: `${SITE_URL}/${locale}/`,
    logo: `${SITE_URL}/icon.svg`,
    founder: { "@id": `${SITE_URL}/#carlos` },
    email: LEGAL_EMAIL,
    areaServed: ["PE", "CO", "US", "MX", "EC", "GT"],
    description:
      locale === "en"
        ? "Independent informational guide on Flora Liv by FuXion managed by authorized independent distributor Carlos Eden Lingan Borja in Lima, Peru."
        : "Guía independiente sobre Flora Liv de FuXion gestionada por el distribuidor autorizado independiente Carlos Eden Lingan Borja en Lima, Perú.",
  };
}

export function getPersonLd(locale: Locale = "es") {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#carlos`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: LEGAL_EMAIL,
    jobTitle:
      locale === "en"
        ? "Owner, Editorial Director & Independent Authorized FuXion Distributor"
        : "Titular, director editorial y distribuidor autorizado independiente FuXion",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    sameAs: ["https://charlielingan.com"],
  };
}

export const organizationLd = getOrganizationLd("es");
export const personLd = getPersonLd("es");

export function productLd(locale: Locale = "es") {
  const pathUrl = locale === "en" ? PRODUCT_PATH_EN : PRODUCT_PATH_ES;
  return {
    "@type": "Product",
    "@id": `${SITE_URL}${pathUrl}#product`,
    name:
      locale === "en"
        ? "Flora Liv by FuXion – 28 Sticks × 5 g (10 Billion Probiotics + Prebiotic Inulin)"
        : "Flora Liv de FuXion – Doypack / Caja 28 sticks × 5 g (10 Mil Millones de Probióticos)",
    sku: product.sku,
    mpn: product.sku,
    brand: { "@type": "Brand", name: "FuXion" },
    manufacturer: {
      "@type": "Organization",
      name: product.manufacturer.name,
      address: product.manufacturer.address,
    },
    image: [
      absolute(product.images.pack28),
      absolute(product.images.hero),
      absolute(product.images.label),
    ],
    description:
      locale === "en"
        ? `${product.taglineEn}. ${product.packDescriptionEn}.`
        : `${product.tagline}. ${product.packDescription}.`,
    category:
      locale === "en"
        ? "Probiotic & Prebiotic Functional Powder Beverage"
        : "Bebida funcional simbiótica en polvo (probióticos + fibra prebiótica)",
    weight: { "@type": "QuantitativeValue", value: 140, unitCode: "GRM" },
    countryOfOrigin: "PE",
    url: `${SITE_URL}${pathUrl}`,
    offers: product.countries.map((c) => ({
      "@type": "Offer",
      name: `Flora Liv FuXion — ${locale === "en" ? c.nameEn : c.name} (${c.presentation})`,
      sku: c.sku,
      url: c.shopUrl,
      price: c.price.toFixed(2),
      priceCurrency: c.currency,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      priceValidUntil: "2027-12-31",
      seller: {
        "@type": "Organization",
        name: "Tienda Oficial FuXion – Carlos Eden Lingan Borja",
        url: c.shopUrl,
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: c.code,
        },
      },
    })),
  };
}
