"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BuyLink from "./BuyLink";
import Logo from "./Logo";
import {
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  setStoredCountry,
  type CountryCode,
} from "@/lib/client-constants";

export function getNav(locale: "es" | "en") {
  if (locale === "en") {
    return [
      { href: "/en/que-es-flora-liv/", label: "What is it" },
      { href: "/en/precio-y-donde-comprar/", label: "Prices (6 Countries)" },
      { href: "/en/ingredientes-flora-liv/", label: "Probiotics & Inulin" },
      { href: "/en/como-preparar-flora-liv/", label: "How to Take" },
      { href: "/en/flora-intestinal-y-defensas/", label: "Immunity" },
      { href: "/en/comparativas-flora-liv/", label: "Comparisons" },
    ];
  }
  return [
    { href: "/es/que-es-flora-liv/", label: "Qué es" },
    { href: "/es/precio-y-donde-comprar/", label: "Precios (6 Países)" },
    { href: "/es/ingredientes-flora-liv/", label: "Probióticos" },
    { href: "/es/como-preparar-flora-liv/", label: "Preparación" },
    { href: "/es/flora-intestinal-y-defensas/", label: "Post-Antibióticos" },
    { href: "/es/comparativas-flora-liv/", label: "Comparativas" },
  ];
}

export default function Header({
  variant = "light",
  locale: propLocale,
}: {
  variant?: "light" | "dark";
  locale?: "es" | "en";
}) {
  const pathname = usePathname() || "/es/";
  const locale: "es" | "en" =
    propLocale || (pathname.startsWith("/en") ? "en" : "es");
  const nav = getNav(locale);
  const productHref =
    locale === "en" ? "/en/buy-flora-liv/" : "/es/comprar-flora-liv/";

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState<CountryCode>(
    locale === "en" ? "US" : "PE"
  );

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setCountry(getStoredCountry(locale));
    const onCountry = (e: Event) => {
      const next = (e as CustomEvent<CountryCode>).detail;
      if (next && next in COUNTRY_STORES) setCountry(next);
    };
    window.addEventListener(COUNTRY_EVENT, onCountry);
    return () => window.removeEventListener(COUNTRY_EVENT, onCountry);
  }, [locale]);

  const switchLangPath = (targetLocale: "es" | "en") => {
    if (
      pathname === "/carlos-eden-lingan-borja" ||
      pathname === "/carlos-eden-lingan-borja/"
    ) {
      return `/${targetLocale}/carlos-eden-lingan-borja/`;
    }
    if (pathname.startsWith("/es/") || pathname === "/es") {
      const rest = pathname.slice(3) || "/";
      if (rest.startsWith("/comprar-flora-liv")) return "/en/buy-flora-liv/";
      return `/en${rest.startsWith("/") ? rest : `/${rest}`}`;
    }
    if (pathname.startsWith("/en/") || pathname === "/en") {
      const rest = pathname.slice(3) || "/";
      if (rest.startsWith("/buy-flora-liv")) return "/es/comprar-flora-liv/";
      return `/es${rest.startsWith("/") ? rest : `/${rest}`}`;
    }
    return `/${targetLocale}/`;
  };

  const setLangCookie = (targetLocale: "es" | "en") => {
    try {
      document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
      if (targetLocale === "en" && country === "PE") setStoredCountry("US");
    } catch {
      /* noop */
    }
  };

  const store = COUNTRY_STORES[country] || COUNTRY_STORES.PE;
  const dark = variant === "dark" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        dark
          ? "bg-transparent text-white"
          : "bg-white/85 text-fxink shadow-[0_8px_30px_-20px_rgba(0,60,100,0.4)] backdrop-blur-xl"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-3">
        <Link
          href={`/${locale}/`}
          aria-label={
            locale === "en" ? "Flora Liv – Home" : "Flora Liv – Inicio"
          }
        >
          <Logo dark={dark} locale={locale} />
        </Link>

        <nav
          className="hidden items-center gap-0.5 xl:flex"
          aria-label={locale === "en" ? "Main navigation" : "Principal"}
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-2 text-[0.88rem] font-semibold transition ${
                dark
                  ? "hover:bg-white/10"
                  : "hover:bg-fxsky hover:text-fxbluedeep"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href={productHref}
            className={`ml-1 rounded-full border px-3 py-1.5 text-[0.86rem] font-semibold transition ${
              dark
                ? "border-white/25 hover:bg-white/10"
                : "border-[var(--line)] hover:border-fxblue hover:text-fxbluedeep"
            }`}
          >
            {locale === "en" ? "Product Sheet" : "Ficha Técnica"}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* Country Selector */}
          <label className="relative flex items-center">
            <span className="sr-only">
              {locale === "en" ? "Select country" : "Seleccionar país"}
            </span>
            <select
              value={country}
              onChange={(e) => setStoredCountry(e.target.value as CountryCode)}
              aria-label={
                locale === "en" ? "Country store" : "Tienda por país"
              }
              className={`cursor-pointer rounded-full border px-2.5 py-1.5 text-xs font-bold outline-none transition ${
                dark
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                  : "border-[var(--line)] bg-fxsky/80 text-fxink hover:border-fxblue"
              }`}
            >
              {COUNTRY_LIST.map((c) => (
                <option
                  key={c.code}
                  value={c.code}
                  className="bg-white text-fxink"
                >
                  {c.flag} {c.code} · {c.shortPrice}
                </option>
              ))}
            </select>
          </label>

          {/* Language Switcher (/es <-> /en) */}
          <div
            className={`inline-flex items-center rounded-full border p-0.5 text-xs font-bold ${
              dark
                ? "border-white/25 bg-white/10 text-white"
                : "border-[var(--line)] bg-slate-100 text-fxink"
            }`}
          >
            <Link
              href={switchLangPath("es")}
              onClick={() => setLangCookie("es")}
              className={`rounded-full px-2 py-1 transition ${
                locale === "es"
                  ? "bg-fxblue text-white"
                  : "opacity-75 hover:opacity-100"
              }`}
              aria-label="Español"
            >
              ES
            </Link>
            <Link
              href={switchLangPath("en")}
              onClick={() => setLangCookie("en")}
              className={`rounded-full px-2 py-1 transition ${
                locale === "en"
                  ? "bg-fxblue text-white"
                  : "opacity-75 hover:opacity-100"
              }`}
              aria-label="English"
            >
              EN
            </Link>
          </div>

          <BuyLink
            source="header"
            className="btn btn-buy shine !px-4 !py-2 text-xs sm:!px-5 sm:!py-2.5 sm:text-sm"
          >
            {locale === "en"
              ? `Buy ${store.flag} ${store.shortPrice}`
              : `Comprar ${store.flag} ${store.shortPrice}`}
          </BuyLink>

          <button
            className="grid h-10 w-10 place-items-center rounded-full xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="wrap grid gap-1 bg-white pb-5 pt-2 text-fxink shadow-xl xl:hidden"
          aria-label="Mobile"
          data-lenis-prevent
        >
          <div className="mb-2 flex flex-wrap gap-1.5 border-b border-[var(--line)] pb-3">
            {COUNTRY_LIST.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setStoredCountry(c.code)}
                className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                  country === c.code
                    ? "border-fxblue bg-fxblue text-white"
                    : "border-[var(--line)] bg-fxsky/60 text-fxink"
                }`}
              >
                {c.flag} {locale === "en" ? c.nameEn : c.name} ({c.shortPrice})
              </button>
            ))}
          </div>
          {[
            {
              href: productHref,
              label:
                locale === "en"
                  ? `Buy Flora Liv (${store.flag} ${store.formattedPrice})`
                  : `Comprar Flora Liv (${store.flag} ${store.formattedPrice})`,
            },
            ...nav,
          ].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 font-semibold hover:bg-fxsky"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
