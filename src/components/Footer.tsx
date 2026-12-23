import Link from "next/link";
import Image from "next/image";
import {
  getCategories,
  getArticlesIn,
  LEGAL_LINE,
  LEGAL_LINE_EN,
  LEGAL_EMAIL,
  NOT_MEDICINE,
  NOT_MEDICINE_EN,
  product,
  type Locale,
} from "@/lib/content";
import BuyLink from "./BuyLink";
import { LogoMark } from "./Logo";

export default function Footer({ locale = "es" }: { locale?: Locale }) {
  const cats = getCategories();
  const isEn = locale === "en";
  const productHref = isEn ? "/en/buy-flora-liv/" : "/es/comprar-flora-liv/";

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#0b1820] text-white/80">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-fxblue/25 blur-3xl" />
      <div className="pointer-events-none absolute -top-40 right-0 h-80 w-[30rem] rounded-full bg-prune/30 blur-3xl" />
      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-[1.25fr_2fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-2xl font-extrabold text-white">
            <LogoMark className="h-10 w-10" />
            <span>
              Flora<span className="text-fxlime">Liv</span> · FuXion
            </span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {isEn
              ? "Independent guide to Flora Liv by FuXion: 10 billion live probiotic cultures, prebiotic chicory inulin, passion fruit & goldenberry, cold-water preparation, and official store links across 6 countries."
              : "Guía independiente sobre Flora Liv de FuXion: 10 mil millones de cultivos probióticos, fibra prebiótica de inulina de achicoria, granadilla y aguaymanto, preparación en agua fría y compra oficial en 6 países."}
          </p>

          {/* 6 Country Official Store Direct Links */}
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-fxlime">
              {isEn
                ? "Official FuXion Store in 6 Countries:"
                : "Tienda Oficial FuXion en 6 Países:"}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.countries.map((c) => (
                <a
                  key={c.code}
                  href={c.shopUrl}
                  target="_blank"
                  rel="sponsored noopener"
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/90 transition hover:border-fxlime hover:bg-white/15"
                >
                  {c.flag} {isEn ? c.nameEn : c.name} ({c.formattedPrice})
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <BuyLink source="footer" className="btn btn-lime shine">
              {isEn ? "Buy at Official FuXion Store" : "Comprar en tienda oficial"}
            </BuyLink>
            <Link href={productHref} className="btn btn-glass">
              {isEn ? "Product Sheet" : "Ficha del producto"}
            </Link>
          </div>
          <Image
            src={product.images.seals}
            alt="Clean Label, Non-GMO, Gluten-Free, Zero Added Sugar seals"
            width={1000}
            height={104}
            className="mt-8 h-auto w-full max-w-sm opacity-90"
          />
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {cats.map((c) => (
            <div key={c.slug}>
              <Link
                href={`/${locale}/${c.slug}/`}
                className="font-display font-bold text-white hover:text-fxlime"
              >
                {isEn ? c.nameEn : c.name}
              </Link>
              <ul className="mt-3 space-y-1.5 text-sm">
                {getArticlesIn(c.slug, locale)
                  .slice(0, 4)
                  .map((a) => (
                    <li key={a.path}>
                      <Link href={a.path} className="hover:text-white">
                        {a.title.length > 48
                          ? a.title.slice(0, 46) + "…"
                          : a.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap relative">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs leading-relaxed text-white/65">
          <p>
            <strong className="text-white/90">
              {isEn ? LEGAL_LINE_EN : LEGAL_LINE}.
            </strong>{" "}
            {isEn
              ? `floraliv.click is an independent informational portal of an authorized FuXion distributor domiciled in Lima, Peru (contact email: ${LEGAL_EMAIL}) and not the corporate website of FuXion Biotech S.A.C. All purchases are processed directly on the official FuXion store (carlos-lingan.site.fuxion.com).`
              : `floraliv.click no es la web corporativa de FuXion ni de FuXion Biotech S.A.C.; es un portal informativo de un distribuidor independiente autorizado domiciliado en Lima, Perú (correo de contacto: ${LEGAL_EMAIL}). Las compras se procesan directamente en la tienda oficial FuXion del distribuidor (carlos-lingan.site.fuxion.com).`}
          </p>
          <p className="mt-2">
            {isEn
              ? "Affiliate & Commercial Disclosure: As an independent authorized FuXion distributor, Carlos Eden Lingan Borja earns a commission on purchases made through the official store links on this site, at no extra cost to you."
              : "Divulgación comercial y de afiliado (Ley N.º 29571, Código de Protección y Defensa del Consumidor / FTC Guidelines): el distribuidor recibe una comisión por las compras realizadas a través de los enlaces hacia carlos-lingan.site.fuxion.com, sin costo adicional para el comprador."}
          </p>
          <p className="mt-2">
            Flora Liv {isEn ? NOT_MEDICINE_EN : NOT_MEDICINE}.{" "}
            {isEn
              ? "Content is for informational purposes only and does not replace medical advice."
              : "El contenido es informativo y no reemplaza la consulta con un profesional de salud."}
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-white/85">
              {isEn ? (
                <>
                  This website is owned by{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="font-semibold text-fxlime underline decoration-fxlime/50 underline-offset-2 hover:text-white"
                  >
                    CARLOS EDEN LINGAN BORJA
                  </Link>
                  .
                </>
              ) : (
                <>
                  Esta web es Propiedad de{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="font-semibold text-fxlime underline decoration-fxlime/50 underline-offset-2 hover:text-white"
                  >
                    CARLOS EDEN LINGAN BORJA
                  </Link>
                  .
                </>
              )}
            </p>
            <p>
              © 2026 floraliv.click · Lima, Perú ·{" "}
              <a href={`mailto:${LEGAL_EMAIL}`} className="underline hover:text-white">
                {LEGAL_EMAIL}
              </a>
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
            <Link href="/carlos-eden-lingan-borja/" className="hover:text-white">
              {isEn ? "Site Owner" : "Titular de la web"}
            </Link>
            <Link href={`/${locale}/sobre-el-distribuidor/`} className="hover:text-white">
              {isEn ? "About the Distributor" : "Sobre el distribuidor"}
            </Link>
            <Link href={`/${locale}/contacto/`} className="hover:text-white">
              {isEn ? "Contact" : "Contacto"}
            </Link>
            <Link href={`/${locale}/envios-y-devoluciones/`} className="hover:text-white">
              {isEn ? "Shipping & Returns" : "Envíos y devoluciones"}
            </Link>
            <Link href={`/${locale}/aviso-legal/`} className="hover:text-white">
              {isEn ? "Legal Notice" : "Aviso legal"}
            </Link>
            <Link href={`/${locale}/politica-de-privacidad/`} className="hover:text-white">
              {isEn ? "Privacy Policy" : "Privacidad"}
            </Link>
            <Link href={`/${locale}/politica-de-cookies/`} className="hover:text-white">
              {isEn ? "Cookies" : "Cookies"}
            </Link>
            <Link href={`/${locale}/politica-editorial/`} className="hover:text-white">
              {isEn ? "Editorial Policy" : "Política editorial"}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
