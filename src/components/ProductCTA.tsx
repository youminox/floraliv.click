"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import BuyLink from "./BuyLink";
import product from "@/data/product.json";
import {
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  setStoredCountry,
  trackClick,
  type CountryCode,
} from "@/lib/client-constants";

export default function ProductCTA({
  text,
  source,
  compact = false,
  locale = "es",
}: {
  text?: string;
  source: string;
  compact?: boolean;
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const [country, setCountry] = useState<CountryCode>(isEn ? "US" : "PE");

  useEffect(() => {
    setCountry(getStoredCountry(locale));
    const onCountry = (e: Event) => {
      const next = (e as CustomEvent<CountryCode>).detail;
      if (next && next in COUNTRY_STORES) setCountry(next);
    };
    window.addEventListener(COUNTRY_EVENT, onCountry);
    return () => window.removeEventListener(COUNTRY_EVENT, onCountry);
  }, [locale]);

  const store = COUNTRY_STORES[country] || COUNTRY_STORES.PE;
  const sheetHref = isEn ? "/en/buy-flora-liv/" : "/es/comprar-flora-liv/";

  return (
    <div className="not-prose relative my-9 overflow-hidden rounded-[26px] bg-gradient-to-br from-[#06324d] via-[#0b1820] to-[#451a03] p-6 text-white shadow-xl sm:p-7">
      <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-drinklight/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-fxblue/40 blur-3xl" />

      <div
        className={`relative grid items-center gap-5 ${
          compact ? "sm:grid-cols-[135px_1fr]" : "sm:grid-cols-[185px_1fr]"
        }`}
      >
        <div className="relative mx-auto">
          <Image
            src={product.images.hero}
            alt="Flora Liv de FuXion: 10 mil millones de cultivos probióticos + inulina de achicoria + granadilla y aguaymanto"
            width={compact ? 135 : 185}
            height={compact ? 135 : 185}
            sizes={compact ? "135px" : "185px"}
            className="mx-auto h-auto rounded-2xl drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
          />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-fxlime px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#1f3105] shadow">
            10×10⁹ Probióticos
          </span>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-fxlime">
              {isEn
                ? `Official FuXion Store · ${store.flag} ${store.nameEn}`
                : `Tienda Oficial FuXion · ${store.flag} ${store.name}`}
            </p>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/85">
              SKU #{store.sku}
            </span>
          </div>

          <p className="mt-1.5 font-display text-xl font-extrabold leading-tight sm:text-2xl">
            {text ||
              (isEn
                ? "Order Original Flora Liv at Official Catalog Price"
                : "Compra Flora Liv original al precio oficial de catálogo")}
          </p>

          <p className="mt-1.5 text-sm text-white/80">
            {isEn ? store.presentationEn : store.presentation} ·{" "}
            <strong className="text-fxlime text-base">{store.formattedPrice}</strong>{" "}
            ({store.perStick} / stick)
          </p>

          {/* Selector rápido de los 6 países */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-white/60 mr-1">
              {isEn ? "Select country:" : "Elige tu país:"}
            </span>
            {COUNTRY_LIST.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setStoredCountry(c.code)}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${
                  country === c.code
                    ? "bg-fxlime text-[#1f3105] shadow"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                {c.flag} {c.code} · {c.shortPrice}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <BuyLink
              source={`${source}-${store.code.toLowerCase()}`}
              country={store.code}
              href={store.shopUrl}
              className="btn btn-lime shine !py-3 text-sm sm:text-base"
            >
              {isEn
                ? `Buy in ${store.nameEn} (${store.formattedPrice}) →`
                : `Comprar en ${store.name} (${store.formattedPrice}) →`}
            </BuyLink>

            {store.altPresentation && (
              <a
                href={store.altPresentation.shopUrl}
                target="_blank"
                rel="sponsored noopener"
                onClick={() =>
                  trackClick(`${source}-co-7sticks`, {
                    country: "CO",
                    shop_url: store.altPresentation!.shopUrl,
                  })
                }
                className="btn btn-glass !py-2.5 text-xs sm:text-sm"
              >
                🇨🇴 7 sticks ({store.altPresentation.formattedPrice}) ↗
              </a>
            )}

            {!compact && (
              <Link href={sheetHref} className="btn btn-glass !py-3 text-sm">
                {isEn ? "Full Product Sheet" : "Ver ficha técnica"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
