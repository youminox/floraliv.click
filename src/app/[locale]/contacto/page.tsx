import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import OpenChatButton from "@/components/OpenChatButton";
import {
  SITE_URL,
  LEGAL_OWNER,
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
      ? `Contact ${LEGAL_OWNER} (${LEGAL_EMAIL}) | floraliv.click`
      : `Contacto: ${LEGAL_OWNER} (${LEGAL_EMAIL}) | floraliv.click`,
    description: isEn
      ? `Contact ${LEGAL_OWNER}, domiciled in ${LEGAL_LOCATION}, at ${LEGAL_EMAIL} for questions about Flora Liv by FuXion.`
      : `Contacta a ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION}, al correo ${LEGAL_EMAIL} para consultas sobre Flora Liv de FuXion.`,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/contacto/`,
    },
  };
}

export default async function ContactoPage({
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
      title={isEn ? "Contact" : "Contacto"}
      crumb={isEn ? "Contact" : "Contacto"}
      href={`/${locale}/contacto/`}
      intro={
        isEn
          ? "Direct contact channels with the site owner and authorized FuXion distributor."
          : "Canales de contacto directo con el titular del sitio web y distribuidor autorizado FuXion."
      }
    >
      <h2>{isEn ? "Direct Contact Information" : "Datos de contacto directo"}</h2>
      <ul>
        <li>
          <strong>{isEn ? "Responsible Owner:" : "Titular responsable:"}</strong>{" "}
          {LEGAL_OWNER}
        </li>
        <li>
          <strong>{isEn ? "Domicile:" : "Domicilio:"}</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>{isEn ? "Email:" : "Correo electrónico:"}</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
        <li>
          <strong>{isEn ? "Official FuXion Store:" : "Tienda Oficial FuXion:"}</strong>{" "}
          <a href={product.shopUrl} target="_blank" rel="sponsored noopener">
            {product.shopUrl}
          </a>
        </li>
      </ul>

      <h2>{isEn ? "24/7 Instant AI Advisor" : "Asesor virtual IA 24/7"}</h2>
      <p>
        {isEn
          ? "For immediate answers about Flora Liv ingredients, cold-water preparation, or official prices in the USA, Peru, Colombia, Mexico, Ecuador, and Guatemala, open our online AI Advisor:"
          : "Para respuestas inmediatas sobre los ingredientes de Flora Liv, su preparación en agua fría o los precios oficiales en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala, puedes abrir nuestro asesor virtual en línea:"}
      </p>
      <div className="not-prose mt-5">
        <OpenChatButton
          label={isEn ? "Open Online AI Advisor" : "Abrir asesor virtual en línea"}
          className="btn btn-buy"
        />
      </div>
    </SimplePage>
  );
}
