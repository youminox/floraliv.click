import {
  LEGAL_LINE,
  LEGAL_LINE_EN,
  LEGAL_EMAIL,
  NOT_MEDICINE,
  NOT_MEDICINE_EN,
  type Locale,
} from "@/lib/content";

/** Bloque legal obligatorio en todas las páginas legales/informativas. */
export default function LegalNotice({ locale = "es" }: { locale?: Locale }) {
  const isEn = locale === "en";
  return (
    <aside className="not-prose mt-12 rounded-2xl border border-[var(--line)] bg-fxsky/60 p-5 text-sm leading-relaxed text-[#1f3340]">
      <p className="font-display text-base font-bold text-fxink">
        {isEn ? "Legal & Distributor Disclosure" : "Información legal y del distribuidor"}
      </p>
      <p className="mt-2">
        <strong>{isEn ? LEGAL_LINE_EN : LEGAL_LINE}.</strong>
      </p>
      <p className="mt-2">
        {isEn ? (
          <>
            This website (<strong>floraliv.click</strong>) is owned and operated by{" "}
            <strong>CARLOS EDEN LINGAN BORJA</strong>, domiciled in <strong>Lima, Peru</strong>, email:{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-fxblue underline">
              {LEGAL_EMAIL}
            </a>
            . It is an independent informational portal of an authorized FuXion distributor and not
            the corporate website of FuXion Biotech S.A.C.
          </>
        ) : (
          <>
            Esta web (<strong>floraliv.click</strong>) pertenece y es operada por{" "}
            <strong>CARLOS EDEN LINGAN BORJA</strong>, domiciliado en <strong>Lima, Perú</strong>, correo
            electrónico:{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-fxblue underline">
              {LEGAL_EMAIL}
            </a>
            . Este sitio no es la web corporativa de FuXion ni de FuXion Biotech S.A.C.; es un
            portal informativo independiente de un distribuidor autorizado.
          </>
        )}
      </p>
      <p className="mt-2">
        {isEn
          ? "Commercial & Affiliate Disclosure: The distributor receives a commission for purchases completed through the official FuXion store links (carlos-lingan.site.fuxion.com) on this website, at no extra cost to the buyer."
          : "Divulgación comercial conforme a la Ley N.º 29571 (Código de Protección y Defensa del Consumidor): el distribuidor recibe una comisión por las compras realizadas a través de los enlaces de este sitio hacia carlos-lingan.site.fuxion.com, sin costo adicional para el comprador."}
      </p>
      <p className="mt-2">Flora Liv {isEn ? NOT_MEDICINE_EN : NOT_MEDICINE}.</p>
    </aside>
  );
}
