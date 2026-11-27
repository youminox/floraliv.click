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
      ? "Editorial Policy & Fact-Checking | floraliv.click"
      : "Política Editorial y Verificación de Datos | floraliv.click",
    description: isEn
      ? `Editorial standards and label verification policy for floraliv.click (${LEGAL_OWNER}, ${LEGAL_LOCATION}, ${LEGAL_EMAIL}).`
      : `Estándares editoriales y verificación con la etiqueta oficial de Flora Liv en floraliv.click (${LEGAL_OWNER}, ${LEGAL_LOCATION}, ${LEGAL_EMAIL}).`,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/politica-editorial/`,
    },
  };
}

export default async function PoliticaEditorialPage({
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
      title={isEn ? "Editorial Policy" : "Política editorial"}
      crumb={isEn ? "Editorial Policy" : "Política editorial"}
      href={`/${locale}/politica-editorial/`}
      intro={
        isEn
          ? "How we write, fact-check, and separate official nutrition label data from commercial brand statements."
          : "Cómo redactamos, verificamos cifras con la etiqueta oficial y separamos datos nutricionales de afirmaciones comerciales."
      }
    >
      <h2>{isEn ? "1. Editorial Responsibility" : "1. Responsabilidad editorial"}</h2>
      <p>
        {isEn
          ? `All content on floraliv.click is supervised by ${LEGAL_OWNER}, domiciled in ${LEGAL_LOCATION} (contact: ${LEGAL_EMAIL}).`
          : `Todo el contenido de floraliv.click es supervisado y revisado por ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION} (contacto: ${LEGAL_EMAIL}).`}
      </p>

      <h2>{isEn ? "2. Single Source of Truth: The Official Label" : "2. Fuente primaria: la etiqueta oficial"}</h2>
      <p>
        {isEn
          ? "Every nutritional figure (19 kcal, 1.9 g prebiotic fiber, 0 g added sugars, 2.3 mg Iron, 2.3 mg Zinc, 10 billion CFU probiotics) comes directly from the official FuXion Flora Liv nutritional sheet (IN_PE_6778). When an exact quantity is not itemized on the label, we explicitly state so."
          : "Todas las cifras nutricionales (19 kcal, 1.9 g de fibra prebiótica, 0 g de azúcares añadidos, 2.3 mg de Hierro, 2.3 mg de Zinc, 10 mil millones de UFC de cultivos probióticos) provienen de la ficha nutricional oficial de Flora Liv (IN_PE_6778). Cuando una cantidad no está desglosada en la etiqueta, lo indicamos expresamente."}
      </p>

      <h2>{isEn ? "3. Separation of Evidence, Label & Commercial Claims" : "3. Separación entre evidencia, etiqueta y comunicación comercial"}</h2>
      <ul>
        <li>
          <strong>{isEn ? "According to the label:" : "Según la etiqueta:"}</strong>{" "}
          {isEn
            ? "Verified composition, serving size (1 stick of 5 g in 180 ml cold water), and allergens."
            : "Composición declarada, porción (1 stick de 5 g en 180 ml de agua fría) y alérgenos."}
        </li>
        <li>
          <strong>{isEn ? "What the brand communicates:" : "Lo que comunica el fabricante:"}</strong>{" "}
          {isEn
            ? "Commercial statements by FuXion, always marked inside a dedicated callout."
            : "Afirmaciones comerciales de FuXion, siempre identificadas en un recuadro específico."}
        </li>
        <li>
          <strong>{isEn ? "Scientific literature:" : "Evidencia científica de ingredientes:"}</strong>{" "}
          {isEn
            ? "Public references (PubMed, NIH, EFSA, FAO/WHO) on Lactobacillus, Bifidobacterium, and chicory inulin."
            : "Referencias públicas (PubMed, NIH, EFSA, FAO/OMS) sobre Lactobacillus, Bifidobacterium e inulina de achicoria."}
        </li>
      </ul>
    </SimplePage>
  );
}
