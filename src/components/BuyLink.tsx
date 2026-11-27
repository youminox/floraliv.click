"use client";

import { useEffect, useState } from "react";
import {
  COUNTRY_EVENT,
  COUNTRY_STORES,
  getStoredCountry,
  SHOP,
  trackClick,
  type CountryCode,
} from "@/lib/client-constants";

type Props = {
  source: string;
  country?: CountryCode;
  href?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  magnetic?: boolean;
};

/**
 * Enlace de compra hacia la tienda oficial FuXion del distribuidor (carlos-lingan.site.fuxion.com).
 * Adapta automáticamente la URL al país elegido por el visitante (PE, CO, US, MX, EC, GT),
 * o usa el `href` / `country` explícito cuando se indica.
 */
export default function BuyLink({
  source,
  country,
  href,
  className = "btn btn-buy shine",
  children,
  ariaLabel,
  magnetic = false,
}: Props) {
  const [activeCountry, setActiveCountry] = useState<CountryCode>(country || "PE");

  useEffect(() => {
    if (country) {
      setActiveCountry(country);
      return;
    }
    setActiveCountry(getStoredCountry());
    const onCountry = (e: Event) => {
      const next = (e as CustomEvent<CountryCode>).detail;
      if (next && next in COUNTRY_STORES) setActiveCountry(next);
    };
    window.addEventListener(COUNTRY_EVENT, onCountry);
    return () => window.removeEventListener(COUNTRY_EVENT, onCountry);
  }, [country]);

  const store = COUNTRY_STORES[country || activeCountry] || COUNTRY_STORES.PE;
  const targetUrl = href || store.shopUrl || SHOP;

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="sponsored noopener"
      className={className}
      aria-label={ariaLabel}
      data-magnetic={magnetic ? "" : undefined}
      data-source={source}
      onClick={() =>
        trackClick(source, {
          country: store.code,
          shop_url: targetUrl,
        })
      }
    >
      {children}
    </a>
  );
}
