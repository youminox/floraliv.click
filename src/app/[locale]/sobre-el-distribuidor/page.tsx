import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import BuyLink from "@/components/BuyLink";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_FULL_NAME,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  product,
  type Locale,
} from "@/lib/content";

export function generateStaticParams() {
  return [{ locale: "es" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn
      ? `About the Distributor: ${LEGAL_OWNER} | floraliv.click`
      : `Sobre el Distribuidor: ${LEGAL_OWNER} | floraliv.click`,
    description: isEn
      ? `Information about ${LEGAL_OWNER}, independent authorized FuXion distributor domiciled in ${LEGAL_LOCATION} (${LEGAL_EMAIL}).`
      : `Información sobre ${LEGAL_OWNER}, distribuidor independiente autorizado de FuXion domiciliado en ${LEGAL_LOCATION} (${LEGAL_EMAIL}).`,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/sobre-el-distribuidor/`,
    },
  };
}

export default async function SobreElDistribuidorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "es";
  const isEn = locale === "en";

  return (
    <SimplePage
      locale={locale}
      title={
        isEn
          ? `About the Authorized Distributor: ${LEGAL_OWNER}`
          : `Sobre el distribuidor autorizado: ${LEGAL_OWNER}`
      }
      crumb={isEn ? "About the Distributor" : "Sobre el distribuidor"}
      href={`/${locale}/sobre-el-distribuidor/`}
      intro={
        isEn
          ? "Who is behind floraliv.click and how your official FuXion purchase works across 6 countries."
          : "Quién está detrás de floraliv.click y cómo funciona tu compra oficial de Flora Liv en los 6 países."
      }
    >
      <h2>{isEn ? "Verified Distributor Details" : "Datos verificados del distribuidor"}</h2>
      <ul>
        <li>
          <strong>{isEn ? "Name:" : "Nombre completo:"}</strong> {LEGAL_OWNER} (
          {LEGAL_FULL_NAME})
        </li>
        <li>
          <strong>{isEn ? "Status:" : "Relación con FuXion:"}</strong>{" "}
          {isEn
            ? "Independent Authorized FuXion Distributor"
            : "Distribuidor independiente autorizado FuXion"}
        </li>
        <li>
          <strong>{isEn ? "Domicile:" : "Domicilio:"}</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>{isEn ? "Official Contact Email:" : "Correo electrónico oficial:"}</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
        <li>
          <strong>{isEn ? "Official Store:" : "Tienda oficial FuXion:"}</strong>{" "}
          <a href={product.shopUrl} target="_blank" rel="sponsored noopener">
            {product.shopUrl}
          </a>
        </li>
      </ul>

      <h2>{isEn ? "Official Store Coverage in 6 Countries" : "Cobertura oficial en 6 países"}</h2>
      <p>
        {isEn
          ? "Through the official FuXion e-commerce system, Carlos Lingan Borja's distributor store fulfills orders directly from FuXion warehouses in Peru, Colombia, the United States, Mexico, Ecuador, and Guatemala:"
          : "A través del sistema oficial de comercio electrónico de FuXion, la tienda del distribuidor Carlos Lingan Borja despacha directamente desde los almacenes de FuXion en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala:"}
      </p>
      <ul>
        {product.countries.map((c) => (
          <li key={c.code}>
            {c.flag} <strong>{isEn ? c.nameEn : c.name}:</strong>{" "}
            <a href={c.shopUrl} target="_blank" rel="sponsored noopener">
              {c.shopUrl}
            </a>{" "}
            ({c.formattedPrice})
          </li>
        ))}
      </ul>

      <div className="not-prose mt-8">
        <BuyLink source="sobre-distribuidor" className="btn btn-buy shine">
          {isEn
            ? "Go to Official FuXion Store →"
            : "Ir a la Tienda Oficial FuXion →"}
        </BuyLink>
      </div>
    </SimplePage>
  );
}
