import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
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
      ? "Legal Notice & Terms of Use | floraliv.click"
      : "Aviso Legal y Condiciones de Uso | floraliv.click",
    description: isEn
      ? `Legal notice and ownership of floraliv.click: CARLOS LINGAN BORJA, domiciled in Lima, Peru (${LEGAL_EMAIL}).`
      : `Aviso legal, titularidad e información del sitio floraliv.click: CARLOS LINGAN BORJA, domiciliado en Lima, Perú (${LEGAL_EMAIL}).`,
    alternates: { canonical: `${SITE_URL}/${isEn ? "en" : "es"}/aviso-legal/` },
  };
}

export default async function AvisoLegalPage({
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
      title={isEn ? "Legal Notice & Terms of Use" : "Aviso legal y condiciones de uso"}
      crumb={isEn ? "Legal Notice" : "Aviso legal"}
      href={`/${locale}/aviso-legal/`}
      intro={
        isEn
          ? "Identification of the website owner, intellectual property, affiliate disclosure, and health disclaimer."
          : "Identificación del titular del sitio web, propiedad intelectual, divulgación de enlaces de afiliado y exención de responsabilidad médica."
      }
    >
      <h2>{isEn ? "1. Website Owner Identification" : "1. Identificación del titular del sitio web"}</h2>
      <ul>
        <li>
          <strong>{isEn ? "Owner / Responsible Party:" : "Titular y responsable:"}</strong>{" "}
          {LEGAL_OWNER} ({LEGAL_FULL_NAME})
        </li>
        <li>
          <strong>{isEn ? "Role:" : "Condición:"}</strong>{" "}
          {isEn
            ? "Independent Authorized FuXion Distributor"
            : "Distribuidor independiente autorizado de FuXion"}
        </li>
        <li>
          <strong>{isEn ? "Domicile:" : "Domicilio:"}</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>{isEn ? "Official Contact Email:" : "Correo electrónico oficial:"}</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
        <li>
          <strong>{isEn ? "Domain:" : "Dominio:"}</strong> {SITE_URL}
        </li>
        <li>
          <strong>{isEn ? "Official Linked Store:" : "Tienda oficial vinculada:"}</strong>{" "}
          <a href={product.shopUrl} target="_blank" rel="sponsored noopener">
            {product.shopUrl}
          </a>
        </li>
      </ul>

      <h2>{isEn ? "2. Nature of This Website" : "2. Naturaleza del sitio web"}</h2>
      <p>
        {isEn ? (
          <>
            <strong>floraliv.click</strong> is an independent informational portal operated by{" "}
            <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong> (email:{" "}
            <strong>{LEGAL_EMAIL}</strong>). It is not the corporate website of FuXion Biotech
            S.A.C. All purchases are completed directly on the official FuXion store platform (
            <code>carlos-lingan.site.fuxion.com</code>) across the 6 enabled countries (Peru,
            Colombia, United States, Mexico, Ecuador, and Guatemala).
          </>
        ) : (
          <>
            <strong>floraliv.click</strong> es un sitio web informativo independiente operado por{" "}
            <strong>{LEGAL_OWNER}</strong>, domiciliado en <strong>{LEGAL_LOCATION}</strong> (correo
            electrónico: <strong>{LEGAL_EMAIL}</strong>). No es el portal corporativo de FuXion
            Biotech S.A.C. Todas las compras se realizan directamente en la plataforma oficial de
            FuXion (<code>carlos-lingan.site.fuxion.com</code>) en los 6 países habilitados (Perú,
            Colombia, Estados Unidos, México, Ecuador y Guatemala).
          </>
        )}
      </p>

      <h2>{isEn ? "3. Affiliate & Commercial Disclosure" : "3. Divulgación comercial y de afiliado"}</h2>
      <p>
        {isEn
          ? "In compliance with consumer protection regulations and FTC guidelines, we inform visitors that all product cards and purchase links on floraliv.click direct to the official FuXion distributor store (carlos-lingan.site.fuxion.com). The owner receives a distributor/affiliate commission from FuXion for qualified purchases, at no additional cost to the customer."
          : "En cumplimiento de la Ley N.º 29571 (Código de Protección y Defensa del Consumidor del Perú) y las directrices internacionales de transparencia comercial (FTC), informamos que las tarjetas de producto y enlaces de compra de floraliv.click dirigen a la tienda oficial FuXion del distribuidor (carlos-lingan.site.fuxion.com), generando una comisión de distribuidor/afiliado sin costo adicional alguno para el consumidor."}
      </p>

      <h2>{isEn ? "4. Health & Nutritional Disclaimer" : "4. Descargo de responsabilidad de salud"}</h2>
      <p>
        {isEn
          ? "Flora Liv is a functional food product containing freeze-dried fruit pulp, prebiotic chicory inulin fiber, probiotic cultures, and micronutrients. It is not a pharmaceutical drug and is not intended to diagnose, treat, cure, or prevent any disease. Information on this site does not replace medical advice."
          : "Flora Liv es un alimento funcional en polvo con pulpa de fruta liofilizada, fibra prebiótica de inulina de achicoria, cultivos probióticos y micronutrientes. No es un medicamento y no está destinado a diagnosticar, tratar, curar ni prevenir enfermedades. La información publicada es estrictamente educativa y no sustituye la consulta médica."}
      </p>
    </SimplePage>
  );
}
