"use client";

import { useEffect, useState } from "react";
import BuyLink from "./BuyLink";
import {
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  setStoredCountry,
  trackClick,
  type CountryCode,
} from "@/lib/client-constants";

export default function PurchasePanel({
  verified,
  locale = "es",
}: {
  verified: string;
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

  const choose = (code: CountryCode) => {
    setStoredCountry(code);
    window.dispatchEvent(new CustomEvent("fl:presentation", { detail: code }));
  };

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-semibold text-fxink">
          {isEn
            ? "Select your country (Official FuXion Store in 6 Countries)"
            : "Elige tu país (Tienda Oficial FuXion en 6 países)"}
        </legend>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {COUNTRY_LIST.map((c) => {
            const on = c.code === country;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => choose(c.code)}
                aria-pressed={on}
                className={`relative rounded-2xl border-2 p-3 text-left transition ${
                  on
                    ? "border-fxblue bg-fxsky shadow-[0_10px_30px_-18px_rgba(0,147,221,0.8)]"
                    : "border-[var(--line)] bg-white hover:border-fxblue/50"
                }`}
              >
                <span className="flex items-center justify-between gap-1 font-display font-bold leading-tight text-fxink">
                  <span>
                    {c.flag} {isEn ? c.nameEn : c.name}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-[var(--muted)]">
                    {c.currency}
                  </span>
                </span>
                <span className="mt-1 block font-display text-base font-extrabold text-fxbluedeep">
                  {c.formattedPrice}
                </span>
                <span className="block text-xs text-[var(--muted)]">
                  {c.perStick} / stick · 28 sticks
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
        <p
          className="whitespace-nowrap font-display text-4xl font-extrabold text-fxink sm:text-5xl"
          aria-live="polite"
        >
          {store.formattedPrice}
        </p>
        <p className="pb-1.5 text-[var(--muted)]">
          <strong className="text-fxink">{store.perStick}</strong>{" "}
          {isEn ? "per stick" : "por stick"} ·{" "}
          {isEn ? store.presentationEn : store.presentation} (SKU #{store.sku})
        </p>
      </div>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {isEn
          ? `Official catalog price verified on ${verified} at carlos-lingan.site.fuxion.com. Shipping is calculated at checkout.`
          : `Precio oficial de catálogo verificado el ${verified} en carlos-lingan.site.fuxion.com. El envío se calcula en el checkout según tu dirección.`}
      </p>

      <BuyLink
        source={`ficha-principal-${store.code.toLowerCase()}`}
        country={store.code}
        href={store.shopUrl}
        className="btn btn-buy shine mt-6 w-full text-base sm:text-lg"
        magnetic
      >
        {isEn
          ? `Buy Flora Liv in ${store.flag} ${store.nameEn} (${store.formattedPrice}) →`
          : `Comprar Flora Liv en ${store.flag} ${store.name} (${store.formattedPrice}) →`}
      </BuyLink>

      {store.altPresentation && (
        <a
          href={store.altPresentation.shopUrl}
          target="_blank"
          rel="sponsored noopener"
          onClick={() =>
            trackClick("ficha-co-7sticks", {
              country: "CO",
              shop_url: store.altPresentation!.shopUrl,
            })
          }
          className="btn btn-ghost mt-3 w-full text-sm"
        >
          🇨🇴{" "}
          {isEn
            ? `Also available in Colombia: ${store.altPresentation.labelEn} — ${store.altPresentation.formattedPrice} (${store.altPresentation.perStick}/stick) →`
            : `También disponible en Colombia: ${store.altPresentation.label} — ${store.altPresentation.formattedPrice} (${store.altPresentation.perStick}/stick) →`}
        </a>
      )}

      <p className="mt-2.5 text-center text-xs text-[var(--muted)]">
        {isEn
          ? `You will be directed to the official FuXion ${store.nameEn} store (${store.shopUrl}).`
          : `Serás dirigido a la ficha oficial de Flora Liv en ${store.name} (${store.shopUrl}).`}
      </p>
    </div>
  );
}
