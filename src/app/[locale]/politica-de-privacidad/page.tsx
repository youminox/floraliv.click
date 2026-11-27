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
      ? "Privacy Policy | floraliv.click"
      : "Política de Privacidad | floraliv.click",
    description: isEn
      ? `Privacy Policy for floraliv.click, owned by ${LEGAL_OWNER}, domiciled in ${LEGAL_LOCATION} (${LEGAL_EMAIL}).`
      : `Política de privacidad y protección de datos personales de floraliv.click, titularidad de ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION} (${LEGAL_EMAIL}).`,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/politica-de-privacidad/`,
    },
  };
}

export default async function PrivacidadPage({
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
      title={isEn ? "Privacy Policy" : "Política de privacidad"}
      crumb={isEn ? "Privacy Policy" : "Privacidad"}
      href={`/${locale}/politica-de-privacidad/`}
      intro={
        isEn
          ? `How we protect personal data in accordance with Peruvian Law No. 29733 and international privacy standards.`
          : `Tratamiento y protección de datos personales conforme a la Ley N.º 29733 (Ley de Protección de Datos Personales del Perú).`
      }
    >
      <h2>{isEn ? "1. Data Controller" : "1. Responsable del tratamiento"}</h2>
      <p>
        {isEn ? (
          <>
            The data controller of <strong>floraliv.click</strong> is{" "}
            <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong>, contact
            email: <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
          </>
        ) : (
          <>
            El titular y responsable del tratamiento de los datos recabados en{" "}
            <strong>floraliv.click</strong> es <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
            <strong>{LEGAL_LOCATION}</strong>, con correo electrónico de contacto:{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
          </>
        )}
      </p>

      <h2>{isEn ? "2. Data We Collect" : "2. Datos que recopilamos"}</h2>
      <ul>
        <li>
          <strong>{isEn ? "AI Chat Advisor:" : "Asesor de Chat IA:"}</strong>{" "}
          {isEn
            ? "Anonymous random visitor identifier, questions typed in the chat widget, and page URL to provide relevant answers about Flora Liv."
            : "Identificador aleatorio anónimo del visitante, mensajes enviados al asistente virtual y URL de la página para responder dudas sobre Flora Liv."}
        </li>
        <li>
          <strong>{isEn ? "Customer Reviews Form:" : "Formulario de Opiniones:"}</strong>{" "}
          {isEn
            ? "Name, city, country, optional email and order reference (used exclusively to verify purchase authenticity), rating, and review text."
            : "Nombre, ciudad, país, correo opcional y número de pedido (usados únicamente para verificar la compra), valoración y comentario."}
        </li>
      </ul>

      <h2>{isEn ? "3. ARCO Rights (Access, Rectification, Cancellation, Opposition)" : "3. Ejercicio de derechos ARCO"}</h2>
      <p>
        {isEn ? (
          <>
            You may exercise your rights of access, rectification, deletion, or opposition at any
            time by writing to{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>
              <strong>{LEGAL_EMAIL}</strong>
            </a>{" "}
            attending to <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}).
          </>
        ) : (
          <>
            Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO) en
            cualquier momento escribiendo a{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>
              <strong>{LEGAL_EMAIL}</strong>
            </a>{" "}
            a la atención de <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}).
          </>
        )}
      </p>
    </SimplePage>
  );
}
