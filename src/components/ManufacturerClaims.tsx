import { product, type Locale } from "@/lib/content";

/** Bloque separado con las afirmaciones oficiales de FuXion, marcadas como comerciales (no testimonios). */
export default function ManufacturerClaims({ locale = "es" }: { locale?: Locale }) {
  const isEn = locale === "en";
  const benefits = isEn ? product.officialBenefitsEn : product.officialBenefits;
  return (
    <section
      className="not-prose mt-12 rounded-3xl border border-amber-300/60 bg-amber-50/70 p-6 sm:p-7"
      aria-labelledby="afirmaciones-fabricante"
    >
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
        📣 {isEn ? "Commercial Brand Claims" : "Comunicación comercial"}
      </p>
      <h2 id="afirmaciones-fabricante" className="mt-1 font-display text-2xl font-extrabold">
        {isEn
          ? "Manufacturer Statements (Commercial Claims)"
          : "Afirmaciones del fabricante (comerciales)"}
      </h2>
      <p className="mt-2 text-sm text-[#5b4a1f]">
        {isEn
          ? "This is what FuXion communicates about Flora Liv on its official product sheet. They are commercial statements by the brand, separated here from verified customer reviews."
          : "Esto es lo que FuXion comunica sobre Flora Liv en su ficha oficial. No son opiniones de clientes ni resultados clínicos garantizados: las mostramos aparte para que puedas distinguirlas."}
      </p>
      <ul className="mt-4 grid gap-2">
        {benefits.map((b) => (
          <li
            key={b}
            className="flex gap-3 rounded-xl bg-white/80 px-4 py-3 text-[0.97rem] text-fxink"
          >
            <span className="mt-0.5 shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-amber-800">
              {isEn ? "FuXion states" : "FuXion dice"}
            </span>
            {b}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-[#5b4a1f]">
        {isEn
          ? `Official description: “${product.officialDescriptionEn}” · Handling notice: ${product.officialRestrictionsEn}`
          : `Descripción oficial: “${product.officialDescription}” · Cuidado de preparación: ${product.officialRestrictions}`}
      </p>
    </section>
  );
}
