import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ArticleBody from "./ArticleBody";
import ArticleCard from "./ArticleCard";
import ProductCTA from "./ProductCTA";
import BuyLink from "./BuyLink";
import ClientEffects from "./ClientEffects";
import ReadingProgress from "./ReadingProgress";
import ReviewForm from "./ReviewForm";
import ApprovedReviews from "./ApprovedReviews";
import ManufacturerClaims from "./ManufacturerClaims";
import VideoFacade from "./VideoFacade";
import { slugify, stripMd } from "./Inline";
import type { Article, Block, Locale } from "@/lib/content";
import {
  SITE_URL,
  OG_DEFAULT,
  PRODUCT_PATH_ES,
  PRODUCT_PATH_EN,
  LEGAL_OWNER,
  LEGAL_EMAIL,
  absolute,
  ambient,
  getArticlesIn,
  getByPath,
  getCategory,
  product,
} from "@/lib/content";

export default function ArticleLayout({
  a,
  locale = "es",
}: {
  a: Article;
  locale?: Locale;
}) {
  const isEn = locale === "en";
  const cat = getCategory(a.pillar)!;
  const url = `${SITE_URL}${a.path}`;
  const productHref = isEn ? PRODUCT_PATH_EN : PRODUCT_PATH_ES;
  const fmt = (d: string) =>
    new Date(d + "T12:00:00").toLocaleDateString(isEn ? "en-US" : "es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const h2s = a.blocks.filter((b) => b.type === "h2") as {
    type: "h2";
    text: string;
  }[];
  const steps = a.blocks.find((b) => b.type === "steps") as
    | { type: "steps"; items: { name: string; text: string }[] }
    | undefined;
  const related = a.related
    .map((p) => getByPath(p, locale))
    .filter(Boolean) as Article[];
  const children = a.isPillar ? getArticlesIn(a.pillar, locale) : [];
  const catName = isEn ? cat.nameEn : cat.name;
  const crumbs = a.isPillar
    ? [{ name: catName, href: `/${locale}/${cat.slug}/` }]
    : [
        { name: catName, href: `/${locale}/${cat.slug}/` },
        { name: a.title, href: a.path },
      ];
  const image = a.imageUrl ? absolute(a.imageUrl) : absolute(OG_DEFAULT());
  const isOpiniones = a.pillar === "seguridad-y-perfiles";
  const isPrep = a.pillar === "como-preparar-flora-liv";

  let videoAt = -1;
  if (isPrep) {
    const vid = a.blocks.findIndex(
      (b) => b.type === "h2" && /video/i.test((b as { text: string }).text)
    );
    if (vid >= 0) videoAt = vid + 1;
    else if (a.isPillar) {
      const h2idx = a.blocks
        .map((b, i) => (b.type === "h2" ? i : -1))
        .filter((i) => i >= 0);
      videoAt = h2idx.length > 1 ? h2idx[1] : a.blocks.length;
    } else videoAt = a.blocks.length;
  }
  const bodyA: Block[] = videoAt >= 0 ? a.blocks.slice(0, videoAt) : a.blocks;
  const bodyB: Block[] = videoAt >= 0 ? a.blocks.slice(videoAt) : [];
  const poster = ambient("preparacion-paso-3", product.images.pack28Glass);

  const graph: Record<string, unknown>[] = [
    {
      "@type": a.isPillar ? "CollectionPage" : "Article",
      "@id": `${url}#article`,
      ...(a.isPillar ? { name: a.title } : { headline: a.title }),
      description: a.metaDescription,
      image,
      inLanguage: isEn ? "en-US" : "es-PE",
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: { "@id": `${SITE_URL}/#carlos` },
      publisher: { "@id": `${SITE_URL}/#org` },
      mainEntityOfPage: url,
      about: {
        "@type": "Product",
        name: "Flora Liv",
        brand: { "@type": "Brand", name: "FuXion" },
        url: `${SITE_URL}${productHref}`,
      },
      ...(a.isPillar
        ? {
            hasPart: children
              .slice(0, 60)
              .map((c) => ({
                "@type": "Article",
                headline: c.title,
                url: `${SITE_URL}${c.path}`,
              })),
          }
        : {}),
    },
  ];
  if (a.faqs?.length)
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: stripMd(f.q),
        acceptedAnswer: { "@type": "Answer", text: stripMd(f.a) },
      })),
    });
  if (steps)
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: a.title,
      image,
      totalTime: "PT2M",
      supply: [
        { "@type": "HowToSupply", name: "1 stick of Flora Liv (5 g)" },
        {
          "@type": "HowToSupply",
          name: "180 ml (1 glass) of cold or room-temperature water",
        },
      ],
      tool: [{ "@type": "HowToTool", name: "Glass or shaker and spoon" }],
      step: steps.items.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: stripMd(s.text),
      })),
    });

  return (
    <>
      <ReadingProgress />
      <Header locale={locale} />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <main className="pt-[68px]">
        <section className="relative overflow-hidden bg-gradient-to-b from-fxsky via-white to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-drink/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-fxblue/10 blur-3xl" />
          <div className="wrap relative pb-10 pt-10">
            <Breadcrumbs items={crumbs} locale={locale} />
            <div
              className={`mt-6 grid items-center gap-10 ${
                a.imageUrl ? "lg:grid-cols-[1.15fr_1fr]" : ""
              }`}
            >
              <div>
                <Link
                  href={`/${locale}/${cat.slug}/`}
                  className="eyebrow hover:underline"
                >
                  {a.isPillar
                    ? isEn
                      ? "Pillar Guide"
                      : "Guía principal"
                    : catName}
                </Link>
                <h1 className="mt-3 text-[2.1rem] font-extrabold leading-[1.05] sm:text-5xl">
                  {a.title}
                </h1>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--muted)]">
                  <span>
                    {isEn ? "Reviewed by " : "Revisado por "}
                    <Link
                      href={`/${locale}/sobre-el-distribuidor/`}
                      className="font-semibold text-fxink hover:text-fxblue"
                    >
                      Carlos Lingan Borja
                    </Link>
                  </span>
                  <span aria-hidden>·</span>
                  <time dateTime={a.dateModified}>
                    {isEn ? "Updated " : "Actualizado el "}
                    {fmt(a.dateModified)}
                  </time>
                  <span aria-hidden>·</span>
                  <span>
                    {a.readingMinutes || 6}{" "}
                    {isEn ? "min read" : "min de lectura"}
                  </span>
                </div>
                <div className="mt-6 rounded-2xl border-l-4 border-fxlime bg-white p-5 shadow-[0_10px_40px_-25px_rgba(0,80,130,0.5)]">
                  <p className="text-xs font-bold uppercase tracking-wider text-fxblue">
                    {isEn ? "Quick Answer" : "Respuesta rápida"}
                  </p>
                  <p className="mt-1.5 text-[1.05rem] leading-relaxed text-fxink">
                    {stripMd(a.quickAnswer)}
                  </p>
                </div>
              </div>
              {a.imageUrl && (
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src={a.imageUrl}
                    alt={a.image.alt}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="wrap grid grid-cols-1 gap-12 pb-10 lg:grid-cols-[minmax(0,1fr)_310px]">
          <article className="min-w-0">
            {h2s.length > 2 && (
              <details className="toc mb-6 rounded-2xl border border-[var(--line)] p-4 text-sm lg:hidden">
                <summary className="cursor-pointer font-display font-bold text-fxink">
                  {isEn ? "In this guide" : "En esta guía"}
                </summary>
                <ol className="mt-3 space-y-2">
                  {h2s.map((h) => (
                    <li key={h.text}>
                      <a href={`#${slugify(h.text)}`}>{stripMd(h.text)}</a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <ArticleBody blocks={bodyA} source={a.slug} locale={locale} />
            {videoAt >= 0 && (
              <section
                aria-label={
                  isEn ? "Official Flora Liv Video" : "Video oficial de Flora Liv"
                }
              >
                <VideoFacade poster={poster} locale={locale} />
              </section>
            )}
            {bodyB.length > 0 && (
              <ArticleBody
                blocks={bodyB}
                source={`${a.slug}-b`}
                locale={locale}
              />
            )}

            {a.isPillar && children.length > 0 && (
              <section className="mt-14">
                <h2
                  className="font-display text-3xl font-extrabold"
                  id="todas-las-guias"
                >
                  {isEn
                    ? `All guides in ${catName} (${children.length})`
                    : `Todas las guías de ${catName.toLowerCase()} (${children.length})`}
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {children.map((c) => (
                    <ArticleCard key={c.path} a={c} locale={locale} />
                  ))}
                </div>
              </section>
            )}

            {isOpiniones && (
              <>
                <ApprovedReviews locale={locale} />
                <ManufacturerClaims locale={locale} />
                <ReviewForm compact={!a.isPillar} locale={locale} />
              </>
            )}

            {a.faqs?.length > 0 && (
              <section className="mt-14" aria-labelledby="faq">
                <h2 id="faq" className="font-display text-3xl font-extrabold">
                  {isEn
                    ? "Frequently Asked Questions"
                    : "Preguntas frecuentes"}
                </h2>
                <div className="mt-5 space-y-3">
                  {a.faqs.map((f) => (
                    <details key={f.q} className="card group p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                        {stripMd(f.q)}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxblue transition group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-[var(--muted)]">{stripMd(f.a)}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Mandatory Transactional Product Card at bottom of every article */}
            <ProductCTA
              source={`${a.slug}-final`}
              locale={locale}
              text={
                isEn
                  ? "Ready to order Flora Liv? Buy it sealed & authentic at the Official FuXion Store"
                  : "¿Listo para pedir Flora Liv? Cómpralo original y sellado en la Tienda Oficial FuXion"
              }
            />

            {a.sources && a.sources.length > 0 && (
              <section className="mt-10 rounded-2xl bg-fxsky/60 p-6 text-sm">
                <h2 className="font-display text-lg font-bold">
                  {isEn ? "Sources & References" : "Fuentes y referencias"}
                </h2>
                <ul className="mt-3 space-y-1.5">
                  <li>
                    {isEn
                      ? "Official Flora Liv Nutrition Facts & Ingredients Label (IN_PE_6778), FuXion Biotech."
                      : "Etiqueta oficial de Flora Liv (información nutricional IN_PE_6778, ingredientes y modo de empleo), FuXion Biotech."}
                  </li>
                  {a.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener nofollow"
                        className="text-fxblue hover:underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-10 flex gap-5 rounded-3xl border border-[var(--line)] p-6">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fxblue to-prune font-display text-xl font-extrabold text-white">
                CL
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-fxbluedeep">
                  {isEn ? "Editorial & Distributor Review" : "Revisión editorial"}
                </p>
                <p className="font-display text-lg font-bold">
                  {isEn
                    ? `Reviewed by ${LEGAL_OWNER} – Authorized Independent FuXion Distributor · Lima, Peru (${LEGAL_EMAIL})`
                    : `Revisado por ${LEGAL_OWNER} – Distribuidor autorizado independiente FuXion · Lima, Perú (${LEGAL_EMAIL})`}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {isEn ? (
                    <>
                      Every guide is verified against the official Flora Liv label and public
                      scientific literature. The distributor earns a commission on purchases made
                      through official store links. Flora Liv is a functional food supplement, not a
                      medicine.{" "}
                      <Link
                        href={`/${locale}/politica-editorial/`}
                        className="text-fxblue hover:underline"
                      >
                        Editorial Policy
                      </Link>
                    </>
                  ) : (
                    <>
                      Cada guía se contrasta con la etiqueta oficial de Flora Liv y fuentes
                      públicas. El distribuidor recibe una comisión por las compras hechas hacia la
                      tienda oficial FuXion (Ley N.º 29571). Flora Liv no es un medicamento; no
                      diagnostica, trata, cura ni previene enfermedades.{" "}
                      <Link
                        href={`/${locale}/politica-editorial/`}
                        className="text-fxblue hover:underline"
                      >
                        Política editorial
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              {h2s.length > 2 && (
                <nav
                  className="toc rounded-2xl border border-[var(--line)] p-5 text-sm"
                  aria-label="Table of contents"
                >
                  <p className="mb-3 font-display font-bold text-fxink">
                    {isEn ? "In this guide" : "En esta guía"}
                  </p>
                  <ol className="space-y-2">
                    {h2s.map((h) => (
                      <li key={h.text}>
                        <a href={`#${slugify(h.text)}`}>{stripMd(h.text)}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#0b1820] to-[#451a03] p-5 text-white shadow-xl">
                <Image
                  src={product.images.hero}
                  alt="Flora Liv de FuXion: 28 sticks con 10 mil millones de probióticos"
                  width={260}
                  height={253}
                  sizes="260px"
                  className="mx-auto h-auto w-full rounded-xl"
                />
                <p className="mt-3 font-display text-lg font-bold">
                  Flora Liv · FuXion
                </p>
                <p className="text-xs text-white/75">
                  {isEn
                    ? "10 Billion Probiotics + Chicory Inulin + Passion Fruit"
                    : "10 Mil Millones de Probióticos + Inulina + Granadilla"}
                </p>
                <div className="mt-3 space-y-1 text-xs text-white/85">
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
                  source={`${a.slug}-sidebar`}
                  className="btn btn-lime shine mt-4 w-full text-sm"
                >
                  {isEn ? "Buy at Official Store →" : "Comprar en tienda oficial →"}
                </BuyLink>
                <Link
                  href={productHref}
                  className="mt-2 block text-center text-xs text-white/60 hover:text-white"
                >
                  {isEn ? "View full nutrition facts" : "Ver ficha técnica completa"}
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="bg-fxsky py-16">
            <div className="wrap">
              <h2 className="font-display text-3xl font-extrabold">
                {isEn ? "Keep Reading" : "Sigue leyendo"}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {related.slice(0, 4).map((r) => (
                  <ArticleCard key={r.path} a={r} locale={locale} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
      <ClientEffects stickySource={`${a.slug}-sticky`} locale={locale} />
    </>
  );
}
