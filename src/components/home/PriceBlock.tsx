"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import BuyLink from "../BuyLink";
import {
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  setStoredCountry,
  trackClick,
  type CountryCode,
} from "@/lib/client-constants";

const WEEKS_PER_MONTH = 4.33;

function formatCurrency(amount: number, code: CountryCode): string {
  if (code === "CO") return `$ ${Math.round(amount).toLocaleString("es-CO")} COP`;
  if (code === "PE") return `S/ ${amount.toFixed(2)}`;
  if (code === "MX") return `$ ${amount.toFixed(2)} MXN`;
  if (code === "GT") return `Q ${amount.toFixed(2)} GTQ`;
  return `$ ${amount.toFixed(2)} USD`;
}

/**
 * Bloque de precio interactivo para los 6 países oficiales de FuXion (PE, CO, US, MX, EC, GT)
 * + calculadora de presupuesto mensual según cuántos vasos de Flora Liv preparas a la semana.
 */
export default function PriceBlock({
  verified,
  imgSrc,
  locale = "es",
}: {
  verified: string;
  imgSrc: string;
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const [country, setCountry] = useState<CountryCode>(isEn ? "US" : "PE");
  const [perWeek, setPerWeek] = useState(7);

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
  const sticks = Math.ceil(perWeek * WEEKS_PER_MONTH);
  const packs = Math.max(1, Math.ceil(sticks / store.sticks));
  const cost = packs * store.price;

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1.05fr_1fr]">
      <div className="card card-static spot relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-drink/10 blur-3xl" />
        <div className="relative">
          <div
            className="flex flex-wrap gap-1.5 rounded-2xl bg-fxsky p-1.5"
            role="tablist"
            aria-label={isEn ? "Select country" : "Seleccionar país"}
          >
            {COUNTRY_LIST.map((c) => (
              <button
                key={c.code}
                role="tab"
                type="button"
                aria-selected={c.code === country}
                onClick={() => setStoredCountry(c.code)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition sm:text-sm ${
                  c.code === country
                    ? "bg-white text-fxbluedeep shadow"
                    : "text-[var(--muted)] hover:text-fxink"
                }`}
              >
                {c.flag} {isEn ? c.nameEn : c.name}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative mx-auto aspect-square w-full max-w-[230px]">
              <Image
                src={imgSrc}
                alt={`Flora Liv FuXion — ${store.name}`}
                fill
                sizes="230px"
                className="rounded-2xl object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-fxblue">
                {store.flag} {isEn ? store.nameEn : store.name} · SKU #{store.sku}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
                {isEn ? store.presentationEn : store.presentation}
              </p>
              <p
                className="mt-1 font-display text-4xl font-extrabold tracking-tight text-fxink sm:text-5xl"
                aria-live="polite"
              >
                {store.formattedPrice}
              </p>
              <p className="mt-1 text-lg">
                <strong className="text-prune">{store.perStick}</strong>{" "}
                <span className="text-[var(--muted)]">
                  {isEn ? "per stick (5 g)" : "por stick (5 g)"}
                </span>
              </p>
              <p className="mt-3 text-xs text-[var(--muted)]">
                {isEn
                  ? `Official catalog price verified on ${verified}. Direct shipping calculated at checkout.`
                  : `Precio oficial de catálogo verificado el ${verified}. Envío directo calculado en el checkout.`}
              </p>
            </div>
          </div>

          <BuyLink
            source={`home-precio-${store.code.toLowerCase()}`}
            country={store.code}
            href={store.shopUrl}
            className="btn btn-buy shine mt-7 w-full"
            magnetic
          >
            {isEn
              ? `Buy Flora Liv in ${store.flag} ${store.nameEn} · ${store.formattedPrice}`
              : `Comprar Flora Liv en ${store.flag} ${store.name} · ${store.formattedPrice}`}
          </BuyLink>

          {store.altPresentation && (
            <a
              href={store.altPresentation.shopUrl}
              target="_blank"
              rel="sponsored noopener"
              onClick={() =>
                trackClick("home-precio-co-7sticks", {
                  country: "CO",
                  shop_url: store.altPresentation!.shopUrl,
                })
              }
              className="btn btn-ghost mt-3 w-full text-xs sm:text-sm"
            >
              🇨🇴{" "}
              {isEn
                ? `Also available in Colombia: ${store.altPresentation.labelEn} — ${store.altPresentation.formattedPrice}`
                : `También en Colombia: ${store.altPresentation.label} — ${store.altPresentation.formattedPrice}`}
            </a>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#06324d] via-[#0b1820] to-[#451a03] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-fxlime/15 blur-3xl" />
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fxlime">
          {isEn
            ? `Monthly Budget Calculator (${store.flag} ${store.currency})`
            : `Calculadora de presupuesto (${store.flag} ${store.currency})`}
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          {isEn
            ? "How much would you invest per month?"
            : "¿Cuánto invertirías al mes en tu país?"}
        </h3>
        <p className="mt-2 text-sm text-white/70">
          {isEn
            ? "Slide according to how many glasses per week you prepare. This is a cost calculator only, not a medical dosage prescription."
            : "Mueve el control según cuántos vasos por semana preparas. Solo calcula el costo en la moneda de tu país; sigue siempre el modo de empleo de la etiqueta."}
        </p>
        <label
          htmlFor="fl-week"
          className="mt-6 flex items-center justify-between text-sm font-semibold"
        >
          <span>{isEn ? "Glasses per week" : "Vasos por semana"}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 font-display text-lg">
            {perWeek}
          </span>
        </label>
        <input
          id="fl-week"
          type="range"
          min={1}
          max={7}
          step={1}
          value={perWeek}
          onChange={(e) => setPerWeek(Number(e.target.value))}
          className="mt-3 w-full accent-[#8CC63F]"
        />
        <div className="mt-1 flex justify-between text-[0.7rem] text-white/45">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            [isEn ? "Sticks / mo" : "Sticks / mes", String(sticks)],
            [
              isEn ? `Packs of ${store.sticks}` : `Empaques de ${store.sticks}`,
              String(packs),
            ],
            [
              isEn ? "Monthly cost" : "Costo mensual",
              formatCurrency(cost, store.code),
            ],
          ].map(([l, val], i) => (
            <div
              key={l}
              className={`glass flex flex-col-reverse p-3 ${
                i === 2 ? "border-fxlime/50 bg-fxlime/10" : ""
              }`}
            >
              <dt className="mt-1 text-[0.7rem] leading-tight text-white/60">
                {l}
              </dt>
              <dd
                className={`font-display font-extrabold ${
                  i === 2
                    ? "text-base text-fxlime sm:text-xl"
                    : "text-2xl sm:text-3xl"
                }`}
              >
                {val}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-white/55">
          {isEn
            ? `Estimate: ${perWeek} × 4.33 weeks = ${sticks} sticks. With the ${store.sticks}-stick pack you need ${packs} pack(s)${
                packs * store.sticks > sticks
                  ? ` (${packs * store.sticks - sticks} sticks left over for next month)`
                  : ""
              }.`
            : `Estimación: ${perWeek} × 4.33 semanas = ${sticks} sticks. Con la presentación de ${store.sticks} sticks necesitarías ${packs} ${
                packs === 1 ? "empaque" : "empaques"
              }${
                packs * store.sticks > sticks
                  ? ` (te sobrarían ${
                      packs * store.sticks - sticks
                    } sticks para el mes siguiente)`
                  : ""
              }.`}
        </p>
      </div>
    </div>
  );
}
