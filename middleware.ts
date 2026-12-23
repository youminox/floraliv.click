import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["es", "en"] as const;
const ENGLISH_COUNTRIES = new Set([
  "US",
  "GB",
  "CA",
  "AU",
  "NZ",
  "IE",
  "SG",
  "ZA",
  "JM",
  "TT",
  "BS",
  "BB",
]);

function detectLocale(req: NextRequest): "es" | "en" {
  // 1. Explicit user preference cookie
  const cookieLocale = req.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale === "es" || cookieLocale === "en") {
    return cookieLocale;
  }

  // 2. Geo IP country header (Vercel / Cloudflare) — English-speaking countries get /en automatically
  const country = (
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    ""
  ).toUpperCase();
  if (country && ENGLISH_COUNTRIES.has(country)) {
    return "en";
  }

  // 3. Browser Accept-Language header
  const acceptLang = (req.headers.get("accept-language") || "").toLowerCase();
  if (acceptLang) {
    const primary = acceptLang.split(",")[0]?.trim() || "";
    if (primary.startsWith("en")) {
      return "en";
    }
    if (primary.startsWith("es")) {
      return "es";
    }
  }

  return "es";
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip static assets, API, images, robots, sitemap, and canonical owner page
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/img") ||
    pathname === "/carlos-eden-lingan-borja" ||
    pathname === "/carlos-eden-lingan-borja/" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment === "es" || firstSegment === "en") {
    return NextResponse.next();
  }

  // Automatically redirect root or unprefixed path to detected locale (/es or /en)
  const locale = detectLocale(req);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "/" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next|img|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|ads\\.txt|llms\\.txt|google07464c8c60a81e7a\\.html).*)",
  ],
};
