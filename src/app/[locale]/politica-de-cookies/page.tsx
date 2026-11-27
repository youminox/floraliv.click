import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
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
      ? "Cookie Policy | floraliv.click"
      : "Política de Cookies | floraliv.click",
    description: isEn
      ? `Cookie and local storage policy for floraliv.click (${LEGAL_OWNER}, ${LEGAL_LOCATION}, ${LEGAL_EMAIL}).`
      : `Política de cookies y almacenamiento local de floraliv.click (${LEGAL_OWNER}, ${LEGAL_LOCATION}, ${LEGAL_EMAIL}).`,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/politica-de-cookies/`,
    },
  };
}

export default async function CookiesPage({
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
      title={isEn ? "Cookie Policy" : "Política de cookies"}
      crumb={isEn ? "Cookies" : "Cookies"}
      href={`/${locale}/politica-de-cookies/`}
      intro={
        isEn
          ? "Transparent breakdown of technical cookies and browser storage used on floraliv.click."
          : "Detalle transparente de las cookies técnicas y almacenamiento local que utiliza floraliv.click."
      }
    >
      <h2>{isEn ? "1. Responsible Party" : "1. Titular responsable"}</h2>
      <p>
        {isEn
          ? `This website is operated by ${LEGAL_OWNER}, domiciled in ${LEGAL_LOCATION}, email: ${LEGAL_EMAIL}.`
          : `Esta web es operada por ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION}, correo electrónico: ${LEGAL_EMAIL}.`}
      </p>

      <h2>{isEn ? "2. Technical Cookies & Local Storage Used" : "2. Cookies técnicas y almacenamiento local utilizados"}</h2>
      <ul>
        <li>
          <code>NEXT_LOCALE</code>:{" "}
          {isEn
            ? "Stores your preferred language (/es or /en) when you manually switch languages."
            : "Recuerda tu preferencia de idioma (/es o /en) cuando cambias manualmente en el encabezado."}
        </li>
        <li>
          <code>fl_country</code>:{" "}
          {isEn
            ? "Remembers your selected FuXion country store (PE, CO, US, MX, EC, GT)."
            : "Guarda el país seleccionado (PE, CO, US, MX, EC, GT) para mostrarte el precio y enlace oficial de tu país."}
        </li>
        <li>
          <code>fl_visitor</code>, <code>fl_chat_session</code>, <code>fl_chat_messages</code>:{" "}
          {isEn
            ? "Maintains your AI Advisor chat history in your browser."
            : "Mantiene el historial de tu conversación con el asesor virtual en tu propio navegador."}
        </li>
      </ul>
    </SimplePage>
  );
}
