import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import BuyLink from "@/components/BuyLink";
import ClientEffects from "@/components/ClientEffects";
import ProductGallery, { type GalleryImage } from "@/components/ProductGallery";
import PurchasePanel from "@/components/PurchasePanel";
import VideoFacade from "@/components/VideoFacade";
import LegalNotice from "@/components/LegalNotice";
import {
  SITE_URL,
  LEGAL_LINE,
  LEGAL_LINE_EN,
  LEGAL_EMAIL,
  NOT_MEDICINE,
  NOT_MEDICINE_EN,
  PRICE_VERIFIED_LABEL,
  PRODUCT_PATH_ES,
  PRODUCT_PATH_EN,
  ambient,
  product,
  productLd,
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
  const { locale: rawLoc } = await params;
  const isEn = rawLoc === "en";
  const pathUrl = isEn ? PRODUCT_PATH_EN : PRODUCT_PATH_ES;
  const title = isEn
    ? "Buy Original Flora Liv by FuXion | Official Prices in 6 Countries ($53 US · S/ 154 PE)"
    : "Comprar Flora Liv FuXion Original | Precios Oficiales en 6 Países (S/ 154 PE · $ 165.700 CO · $ 53 US)";
  const description = isEn
    ? "Order authentic Flora Liv by FuXion (28 sticks × 5 g with 10 billion live probiotics + prebiotic chicory inulin + passion fruit): USA $53.00, Peru S/ 154.00, Colombia $165,700 COP, Mexico $950 MXN, Ecuador $51.30, Guatemala Q375. Official nutrition label, cold-water prep, and direct shipping."
    : "Compra Flora Liv de FuXion original (28 sticks × 5 g con 10 mil millones de cultivos probióticos + inulina de achicoria + granadilla): Perú S/ 154.00, Colombia $ 165.700 (y 7 sticks $ 46.400), EE. UU. $ 53.00, México $ 950.00, Ecuador $ 51.30 y Guatemala Q 375.00. Etiqueta nutricional, preparación en agua fría y envío oficial.";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}${pathUrl}`,
      languages: {
        es: `${SITE_URL}${PRODUCT_PATH_ES}`,
        en: `${SITE_URL}${PRODUCT_PATH_EN}`,
        "x-default": `${SITE_URL}${PRODUCT_PATH_ES}`,
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${pathUrl}`,
      title,
      description,
      images: [
        {
          url: product.images.pack28,
          width: 800,
          height: 800,
          alt: "Flora Liv FuXion 28 sticks",
        },
      ],
    },
  };
}

const n = product.nutrition;

export default async function ComprarFloraLivPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLoc } = await params;
  if (rawLoc !== "es" && rawLoc !== "en") notFound();
  const locale: Locale = rawLoc;
  const isEn = locale === "en";
  const pathUrl = isEn ? PRODUCT_PATH_EN : PRODUCT_PATH_ES;

  const ROWS: [string, string, string, string][] = [
    [
      isEn ? "Energy" : "Energía",
      `${n.per100ml.kcal.toFixed(1)} kcal / ${n.per100ml.kj} kJ`,
      `${n.perServing.kcal.toFixed(1)} kcal / ${n.perServing.kj} kJ`,
      `${n.dailyValuePct.kcal}%`,
    ],
    [
      isEn ? "Total Fat" : "Grasa total",
      `${n.per100ml.fat.toFixed(1)} g`,
      `${n.perServing.fat.toFixed(1)} g`,
      `${n.dailyValuePct.fat.toFixed(1)}%`,
    ],
    [
      isEn ? "Saturated Fat" : "Grasa saturada",
      `${n.per100ml.satFat.toFixed(1)} g`,
      `${n.perServing.satFat.toFixed(1)} g`,
      `${n.dailyValuePct.satFat.toFixed(1)}%`,
    ],
    [
      isEn ? "Trans Fat" : "Grasa trans",
      `${n.per100ml.transFat.toFixed(1)} g`,
      `${n.perServing.transFat.toFixed(1)} g`,
      "—",
    ],
    [
      isEn ? "Cholesterol" : "Colesterol",
      `${n.per100ml.cholesterolMg.toFixed(1)} mg`,
      `${n.perServing.cholesterolMg.toFixed(1)} mg`,
      `${n.dailyValuePct.cholesterol.toFixed(1)}%`,
    ],
    [
      isEn ? "Sodium" : "Sodio",
      `${n.per100ml.sodiumMg} mg`,
      `${n.perServing.sodiumMg.toFixed(1)} mg`,
      `${n.dailyValuePct.sodium}%`,
    ],
    [
      isEn ? "Total Carbohydrates" : "Carbohidratos totales",
      `${n.per100ml.carbs} g`,
      `${n.perServing.carbs} g`,
      `${n.dailyValuePct.carbs}%`,
    ],
    [
      isEn ? "Dietary Fiber (Chicory Inulin)" : "Fibra dietaria (Inulina de achicoria)",
      `${n.per100ml.fiber} g`,
      `${n.perServing.fiber} g`,
      `${n.dailyValuePct.fiber.toFixed(1)}%`,
    ],
    [
      isEn ? "Total Sugars" : "Azúcares totales",
      `${n.per100ml.sugars} g`,
      `${n.perServing.sugars} g`,
      "—",
    ],
    [
      isEn ? "Added Sugars" : "Azúcares añadidos",
      `${n.per100ml.addedSugars.toFixed(1)} g`,
      `${n.perServing.addedSugars.toFixed(1)} g`,
      `${n.dailyValuePct.addedSugars.toFixed(1)}%`,
    ],
    [
      isEn ? "Protein" : "Proteínas",
      `${n.per100ml.protein.toFixed(1)} g`,
      `${n.perServing.protein.toFixed(1)} g`,
      `${n.dailyValuePct.protein.toFixed(1)}%`,
    ],
    [
      isEn ? "Iron" : "Hierro",
      `${n.per100ml.ironMg} mg`,
      `${n.perServing.ironMg} mg`,
      `${n.dailyValuePct.iron}%`,
    ],
    [
      isEn ? "Zinc" : "Zinc",
      `${n.per100ml.zincMg} mg`,
      `${n.perServing.zincMg} mg`,
      `${n.dailyValuePct.zinc}%`,
    ],
  ];

  const FAQ = isEn
    ? [
        {
          q: "Where do I buy authentic Flora Liv online?",
          a: "At the official FuXion online store of authorized independent distributor Carlos Lingan Borja (carlos-lingan.site.fuxion.com). Selecting your country (USA, Peru, Colombia, Mexico, Ecuador, or Guatemala) sends you straight to the official Flora Liv product page with local currency and local delivery.",
        },
        {
          q: "What are the exact prices of Flora Liv in all 6 countries?",
          a: `Verified on ${PRICE_VERIFIED_LABEL}: United States $53.00 USD (28 sticks, $1.89/stick); Peru S/ 154.00 PEN (28 sticks, S/ 5.50/stick); Colombia $165,700 COP (28 sticks) and $46,400 COP (7 sticks); Mexico $950.00 MXN (28 sticks, $33.93/stick); Ecuador $51.30 USD (28 sticks, $1.83/stick); Guatemala Q375.00 GTQ (28 sticks, Q13.39/stick).`,
        },
        {
          q: "Why must Flora Liv be prepared in cold water?",
          a: "Each stick contains 10 billion freeze-dried live probiotic bacteria (Lactobacillus casei, Lactobacillus acidophilus, and Bifidobacterium bifidum). Boiling or very hot water damages live bacterial cultures, so always mix 1 stick in 180 ml of cold or room-temperature water.",
        },
        {
          q: "Do I need a FuXion membership to buy?",
          a: "No. You can purchase directly as a Preferred Customer at the official catalog price with home delivery.",
        },
      ]
    : [
        {
          q: "¿Dónde se compra Flora Liv original en los 6 países?",
          a: "En la tienda oficial FuXion del distribuidor autorizado independiente Carlos Lingan Borja (carlos-lingan.site.fuxion.com). Al elegir tu país (Perú, Colombia, Estados Unidos, México, Ecuador o Guatemala) accedes directamente a la ficha oficial de Flora Liv con tu moneda local y despacho directo de fábrica.",
        },
        {
          q: "¿Cuál es el precio oficial de Flora Liv en cada país?",
          a: `Precios oficiales verificados el ${PRICE_VERIFIED_LABEL}: Perú S/ 154.00 PEN (28 sticks, S/ 5.50/stick); Colombia $ 165.700 COP (28 sticks) y $ 46.400 COP (doypack 7 sticks); Estados Unidos $ 53.00 USD (28 sticks, $ 1.89/stick); México $ 950.00 MXN (28 sticks, $ 33.93/stick); Ecuador $ 51.30 USD (28 sticks, $ 1.83/stick); Guatemala Q 375.00 GTQ (28 sticks, Q 13.39/stick).`,
        },
        {
          q: "¿Por qué debe prepararse siempre en agua fría o al tiempo?",
          a: "Cada stick contiene 10 mil millones de bacterias probióticas vivas liofilizadas (L. casei, L. acidophilus y B. bifidum). El agua hirviendo o muy caliente inactiva los cultivos vivos; por eso la etiqueta indica disolver 1 stick (5 g) en 180 ml de agua fría.",
        },
        {
          q: "¿Necesito ser socio de FuXion para comprar?",
          a: "No. Puedes comprar directamente como cliente preferente al precio oficial de catálogo con envío a domicilio.",
        },
      ];

  const GALLERY: GalleryImage[] = [
    {
      key: "PE",
      src: product.images.hero,
      alt: "Flora Liv FuXion: 28 sticks × 5 g sabor granadilla con 10 mil millones de probióticos",
      w: 800,
      h: 800,
      contain: true,
    },
    {
      key: "CO",
      src: product.images.pack28,
      alt: "Flora Liv FuXion: empaque oficial Doypack / Caja 28 sticks",
      w: 900,
      h: 900,
      contain: true,
    },
    {
      key: "US",
      src: product.images.label,
      alt: "Tabla de información nutricional e ingredientes de Flora Liv (IN_PE_6778)",
      w: 659,
      h: 1244,
      contain: true,
    },
  ];

  const poster = ambient("preparacion-paso-3", product.images.hero);

  return (
    <>
      <Header locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            productLd(locale),
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}${pathUrl}#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main className="pt-[68px]">
        <section className="relative overflow-hidden bg-gradient-to-b from-fxsky to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-drink/15 blur-3xl" />
          <div className="wrap relative pb-16 pt-8">
            <Breadcrumbs
              items={[
                {
                  name: isEn ? "Buy Flora Liv" : "Comprar Flora Liv",
                  href: pathUrl,
                },
              ]}
              locale={locale}
            />
            <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-12">
              <ProductGallery images={GALLERY} locale={locale} />
              <div>
                <p className="eyebrow">
                  FuXion · {isEn ? product.lineEn : product.line}
                </p>
                <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">
                  {isEn
                    ? "Buy Original Flora Liv by FuXion"
                    : "Comprar Flora Liv de FuXion original"}
                </h1>
                <p className="mt-3 text-lg text-[var(--muted)]">
                  {isEn ? product.taglineEn : product.tagline}.{" "}
                  {isEn ? product.presentationEn : product.presentation} (
                  {product.netWeight}).
                </p>
                <div className="mt-6">
                  <PurchasePanel
                    verified={PRICE_VERIFIED_LABEL}
                    locale={locale}
                  />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  {[
                    [isEn ? "Probiotics" : "Probióticos", "10×10⁹ UFC"],
                    [isEn ? "Prebiotic Inulin" : "Inulina", "1.9 g / stick"],
                    [isEn ? "Serving" : "Por stick", "5 g (19 kcal)"],
                    [isEn ? "Cold Water" : "Agua fría", "180 ml"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-2xl border border-[var(--line)] bg-white p-3 text-center"
                    >
                      <p className="text-xs text-[var(--muted)]">{k}</p>
                      <p className="font-display font-bold">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap grid grid-cols-1 gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="prose-fx min-w-0">
            <h2 id="precios-6-paises">
              {isEn
                ? "Official Flora Liv Prices & Direct Store Links in 6 Countries"
                : "Precios oficiales y enlaces directos de Flora Liv en los 6 países"}
            </h2>
            <p>
              {isEn
                ? "All purchases are processed directly on the official FuXion country store of authorized independent distributor Carlos Lingan Borja:"
                : "Todas las compras se procesan directamente en la tienda oficial FuXion de cada país del distribuidor autorizado independiente Carlos Lingan Borja:"}
            </p>
            <figure className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)]">
              <table>
                <thead>
                  <tr>
                    <th>{isEn ? "Country" : "País"}</th>
                    <th>SKU</th>
                    <th>{isEn ? "Presentation" : "Presentación"}</th>
                    <th>{isEn ? "Official Price" : "Precio Oficial"}</th>
                    <th>{isEn ? "Per Stick" : "Por Stick"}</th>
                    <th>{isEn ? "Official Store" : "Tienda Oficial"}</th>
                  </tr>
                </thead>
                <tbody>
                  {product.countries.map((c) => (
                    <tr key={c.code}>
                      <td>
                        <strong>
                          {c.flag} {isEn ? c.nameEn : c.name}
                        </strong>
                      </td>
                      <td>#{c.sku}</td>
                      <td>{isEn ? c.presentationEn : c.presentation}</td>
                      <td>
                        <strong>{c.formattedPrice}</strong>
                      </td>
                      <td>{c.perStick}</td>
                      <td>
                        <a
                          href={c.shopUrl}
                          target="_blank"
                          rel="sponsored noopener"
                          className="font-bold text-fxblue underline"
                        >
                          {isEn ? `Buy in ${c.nameEn} ↗` : `Comprar en ${c.name} ↗`}
                        </a>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <strong>🇨🇴 Colombia (7 sticks)</strong>
                    </td>
                    <td>#149132</td>
                    <td>Doypack 7 sticks × 5 g (35 g)</td>
                    <td>
                      <strong>$ 46.400 COP</strong>
                    </td>
                    <td>$ 6.629 COP</td>
                    <td>
                      <a
                        href="https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/"
                        target="_blank"
                        rel="sponsored noopener"
                        className="font-bold text-fxblue underline"
                      >
                        {isEn ? "Buy 7-Stick Pack ↗" : "Comprar 7 sticks ↗"}
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </figure>

            <h2 id="que-dice-la-etiqueta">
              {isEn ? "What the Official Label States" : "Lo que dice la etiqueta oficial"}
            </h2>
            <p>
              {isEn ? (
                <>
                  Official designation: <strong>“{product.taglineEn}”</strong>. Highlighted
                  functional components:
                </>
              ) : (
                <>
                  Denominación oficial: <strong>“{product.tagline}”</strong>. Componentes destacados
                  en el empaque:
                </>
              )}
            </p>
            <ul>
              {(isEn ? product.packClaimsEn : product.packClaims).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>
              {isEn ? "Declared Clean Label seals: " : "Sellos declarados en el empaque: "}
              {(isEn ? product.sealsEn : product.seals).join(" · ")}.
            </p>

            <aside className="my-6 rounded-2xl border border-amber-300/60 bg-amber-50 p-5">
              <p className="!mb-1 text-xs font-bold uppercase tracking-wider text-amber-700">
                📣{" "}
                {isEn
                  ? "What FuXion Communicates (Commercial Claim)"
                  : "Lo que comunica FuXion (afirmación comercial)"}
              </p>
              <ul className="!mb-0">
                {(isEn ? product.officialBenefitsEn : product.officialBenefits).map(
                  (b) => (
                    <li key={b}>{b}</li>
                  )
                )}
              </ul>
              <p className="!mb-0 mt-2 text-sm">
                Flora Liv {isEn ? NOT_MEDICINE_EN : NOT_MEDICINE}.
              </p>
            </aside>

            <h2 id="ingredientes">
              {isEn
                ? "Ingredients & Active Symbiotic Components"
                : "Ingredientes y componentes simbióticos"}
            </h2>
            <figure className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)]">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{isEn ? "Ingredient" : "Ingrediente"}</th>
                    <th>{isEn ? "Role in Formula" : "Función en la fórmula"}</th>
                  </tr>
                </thead>
                <tbody>
                  {product.ingredients.map((ing, i) => (
                    <tr key={ing.slug}>
                      <td>{i + 1}</td>
                      <td>
                        <strong>{isEn ? ing.nameEn : ing.name}</strong>
                      </td>
                      <td>{isEn ? ing.roleEn : ing.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <figcaption className="px-4 py-2 text-xs text-[var(--muted)]">
                {product.ingredientsText}
              </figcaption>
            </figure>

            <h2 id="tabla-nutricional">
              {isEn ? "Nutrition Facts (IN_PE_6778)" : "Información nutricional (IN_PE_6778)"}
            </h2>
            <figure className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)]">
              <table className="nowrap-table">
                <thead>
                  <tr>
                    <th>{isEn ? "Nutrient" : "Nutriente"}</th>
                    <th>{isEn ? "Per 100 ml" : "Por 100 ml"}</th>
                    <th>{isEn ? "Per Serving (180 ml)" : "Por porción (180 ml)"}</th>
                    <th>% {isEn ? "DV*" : "VD*"}</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <figcaption className="px-4 py-2 text-xs text-[var(--muted)]">
                {n.servingSize}. {n.servingsPerPack} sticks. *{n.dvBasis}.{" "}
                {n.labelVersion}.
              </figcaption>
            </figure>

            <h2 id="modo-de-empleo">
              {isEn
                ? "Cold-Water Preparation Directions"
                : "Modo de empleo en agua fría"}
            </h2>
            <ol>
              {(isEn ? product.preparation.stepsEn : product.preparation.steps).map(
                (s) => (
                  <li key={s}>{s}</li>
                )
              )}
            </ol>
            <p>
              <em>
                “
                {isEn
                  ? product.preparation.labelTextEn
                  : product.preparation.labelText}
                ”
              </em>
            </p>

            <h2 id="video-oficial">
              {isEn ? "Official FuXion Video" : "Video oficial de FuXion"}
            </h2>
            <VideoFacade poster={poster} locale={locale} />

            <h2 id="confianza">
              {isEn ? "Distributor & Manufacturer" : "Distribuidor y fabricante"}
            </h2>
            <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
              <div className="card card-static p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-fxbluedeep">
                  {isEn ? "Authorized Distributor" : "Distribuidor autorizado"}
                </p>
                <p className="mt-1 font-display text-lg font-bold">
                  {isEn ? LEGAL_LINE_EN : LEGAL_LINE}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Email:{" "}
                  <a
                    href={`mailto:${LEGAL_EMAIL}`}
                    className="font-semibold text-fxblue underline"
                  >
                    {LEGAL_EMAIL}
                  </a>
                </p>
                <Link
                  href={`/${locale}/sobre-el-distribuidor/`}
                  className="mt-2 inline-block text-sm font-semibold text-fxbluedeep hover:underline"
                >
                  {isEn ? "About the distributor →" : "Sobre el distribuidor →"}
                </Link>
              </div>
              <div className="card card-static p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-fxbluedeep">
                  {isEn ? "Manufacturer" : "Fabricante"}
                </p>
                <p className="mt-1 font-display text-lg font-bold">
                  {product.manufacturer.name}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {product.manufacturer.address}.
                </p>
              </div>
            </div>

            <h2 id="preguntas">
              {isEn ? "Purchase FAQs" : "Preguntas frecuentes de compra"}
            </h2>
            {FAQ.map((f) => (
              <details
                key={f.q}
                className="card card-static group mb-3 p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxbluedeep transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="!mb-0 mt-3 text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
            <LegalNotice locale={locale} />
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 overflow-hidden rounded-3xl bg-gradient-to-b from-[#0b1820] to-[#451a03] p-6 text-white shadow-xl">
              <Image
                src={product.images.hero}
                alt="Flora Liv de FuXion"
                width={300}
                height={292}
                sizes="300px"
                className="mx-auto h-auto w-full rounded-2xl"
              />
              <p className="mt-3 font-display text-xl font-bold">
                Flora Liv · 28 sticks
              </p>
              <p className="text-xs text-white/70">
                10×10⁹ {isEn ? "CFU Probiotics + Chicory Inulin" : "UFC Probióticos + Inulina"}
              </p>
              <div className="mt-3 space-y-1.5 text-xs">
                {product.countries.map((c) => (
                  <div
                    key={c.code}
                    className="flex items-center justify-between border-b border-white/10 pb-1"
                  >
                    <span>
                      {c.flag} {isEn ? c.nameEn : c.name}
                    </span>
                    <strong className="text-fxlime">{c.formattedPrice}</strong>
                  </div>
                ))}
              </div>
              <BuyLink
                source="ficha-sidebar"
                className="btn btn-lime shine mt-5 w-full"
                magnetic
              >
                {isEn ? "Buy at Official Store →" : "Comprar ahora →"}
              </BuyLink>
              <p className="mt-4 text-xs text-white/60">
                {isEn
                  ? "Direct checkout at carlos-lingan.site.fuxion.com."
                  : "Serás dirigido a la tienda oficial FuXion de Carlos Lingan Borja (carlos-lingan.site.fuxion.com)."}
              </p>
            </div>
          </aside>
        </section>
      </main>
      <Footer locale={locale} />
      <ClientEffects stickySource="ficha-sticky" locale={locale} />
    </>
  );
}
