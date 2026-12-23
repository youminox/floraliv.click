import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import {
  LEGAL_LOCATION,
  NOT_MEDICINE,
  NOT_MEDICINE_EN,
  SITE_NAME,
  SITE_URL,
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
      ? "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | Owner of floraliv.click"
      : "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | Propietario de floraliv.click",
    description: isEn
      ? "Official publisher identity, Flora Liv label-verification mission, and entrepreneurial credentials of CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of floraliv.click."
      : "Página oficial de titularidad, rigor editorial y trayectoria empresarial de CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario y director editorial de floraliv.click.",
    alternates: {
      canonical: `${SITE_URL}/carlos-eden-lingan-borja/`,
    },
    openGraph: {
      type: "profile",
      locale: isEn ? "en_US" : "es_PE",
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      title: isEn
        ? "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of floraliv.click"
        : "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de floraliv.click",
      siteName: SITE_NAME,
    },
  };
}

export default async function LocalizedOwnerProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "es";
  const isEn = locale === "en";

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    name: isEn
      ? "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of floraliv.click"
      : "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de floraliv.click",
    inLanguage: isEn ? "en" : "es",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: isEn
        ? "Founder, Owner, Editorial Director & Independent Authorized FuXion Distributor"
        : "Fundador, propietario legal, director editorial y distribuidor autorizado independiente FuXion",
    },
  };

  const brands = isEn
    ? [
        {
          name: "You Minox",
          role: "Digital Publishing & Consumer Brand",
          text: "Independent digital brand rooted in clear ingredient analysis, verified specifications, and transparent buyer guidance.",
        },
        {
          name: "Venzzio",
          role: "Commercial Brand Development",
          text: "Commercial initiative built on disciplined positioning, dependable customer communication, and structured brand equity.",
        },
        {
          name: "Proflimsa",
          role: "Established Operational Venture",
          text: "Commercial enterprise reflecting hands-on operational discipline, supply accountability, and real-world customer service.",
        },
      ]
    : [
        {
          name: "You Minox",
          role: "Marca Digital y Divulgación al Consumidor",
          text: "Iniciativa digital consolidada bajo criterios de análisis claro de producto, transparencia de ingredientes y relación honesta con el comprador.",
        },
        {
          name: "Venzzio",
          role: "Desarrollo Comercial de Marca",
          text: "Proyecto empresarial enfocado en posicionamiento sólido, propuesta de valor verificable y estándares consistentes de atención al cliente.",
        },
        {
          name: "Proflimsa",
          role: "Operación Comercial Consolidada",
          text: "Referencia de trayectoria empresarial orientada a ejecución seria, gestión de abastecimiento y cumplimiento operativo más allá del entorno web.",
        },
      ];

  return (
    <>
      <JsonLd data={profileSchema} />
      <Header locale={locale} />
      <main className="pt-[68px]">
        <section className="relative overflow-hidden border-b border-[var(--line)] bg-gradient-to-b from-fxsky via-white to-white py-12 sm:py-16">
          <div className="wrap relative max-w-4xl">
            <Breadcrumbs
              locale={locale}
              items={[
                {
                  name: "CARLOS EDEN LINGAN BORJA",
                  href: `/${locale}/carlos-eden-lingan-borja/`,
                },
              ]}
            />
            <div className="mt-6">
              <span className="eyebrow">
                {isEn
                  ? "E-E-A-T Transparency & Official Ownership"
                  : "Transparencia E-E-A-T y Titularidad Oficial"}
              </span>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fxink">
                CARLOS EDEN LINGAN BORJA
                <span className="mt-2 block text-xl sm:text-2xl font-bold text-fxbluedeep">
                  {isEn
                    ? "Better known as Charlie Lingan — Founder & Owner of floraliv.click"
                    : "Más conocido como Charlie Lingan — Fundador y propietario de floraliv.click"}
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--muted)]">
                {isEn ? (
                  <>
                    This official publisher page documents the legal ownership, editorial direction,
                    and direct contact channel of{" "}
                    <strong className="text-fxink">floraliv.click</strong> in alignment with Google
                    AdSense policies, the Amazon Associates Operating Agreement, and Google E-E-A-T
                    guidelines.
                  </>
                ) : (
                  <>
                    Este documento acredita oficialmente la propiedad legal, la dirección editorial
                    y los canales directos de comunicación de{" "}
                    <strong className="text-fxink">floraliv.click</strong> en cumplimiento de las
                    políticas de Google AdSense, el Acuerdo Operativo de Amazon Afiliados y las
                    directrices E-E-A-T de Google.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>

        <section className="wrap max-w-4xl py-12 sm:py-16 space-y-8">
          <article className="card card-static p-7 sm:p-9">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              {isEn
                ? "Verified Ownership & Editorial Accountability for floraliv.click"
                : "Titularidad verificada y dirección editorial en floraliv.click"}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              {isEn ? (
                <>
                  <strong>floraliv.click</strong> is owned, published, and editorially supervised by{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, founder,
                  legal owner, editorial director, and independent authorized FuXion distributor
                  domiciled in Lima, Peru. floraliv.click is an independent educational portal and{" "}
                  <strong>not the corporate website of FuXion Biotech S.A.C.</strong> Flora Liv{" "}
                  {NOT_MEDICINE_EN}.
                </>
              ) : (
                <>
                  <strong>floraliv.click</strong> es propiedad exclusiva de{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>,
                  fundador, propietario legal, director editorial y distribuidor autorizado
                  independiente de FuXion domiciliado en {LEGAL_LOCATION}. floraliv.click es un
                  portal educativo independiente y{" "}
                  <strong>no es el sitio corporativo de FuXion Biotech S.A.C.</strong> Flora Liv{" "}
                  {NOT_MEDICINE}.
                </>
              )}
            </p>
          </article>

          <article className="card card-static p-7 sm:p-9">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              {isEn
                ? "Our 6-Country Flora Liv Official Label Verification Mission"
                : "Misión informativa sobre la etiqueta oficial de Flora Liv en 6 países"}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              {isEn
                ? "floraliv.click was created to provide clear, official-label facts about FuXion's Flora Liv probiotic drink—covering its 10 billion live probiotic cultures, prebiotic chicory inulin fiber, passion fruit and goldenberry pulp, cold-water preparation rules, and verified official store prices across Peru, Colombia, the United States, Mexico, Ecuador, and Guatemala so families can avoid counterfeit resellers and make informed choices that save time and money."
                : "floraliv.click fue creado para ofrecer información clara y verificada con la etiqueta oficial de Flora Liv de FuXion: 10 mil millones de cultivos probióticos, fibra prebiótica de inulina de achicoria, granadilla y aguaymanto, preparación en agua fría y precios oficiales vigentes en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala para decidir con datos reales y ahorrar tiempo y dinero."}
            </p>
          </article>

          <article className="rounded-[22px] bg-[#0b1820] p-7 sm:p-10 text-white shadow-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {isEn
                ? "Entrepreneurial Brands Behind floraliv.click: You Minox, Venzzio & Proflimsa"
                : "Trayectoria de marcas junto a floraliv.click: You Minox, Venzzio y Proflimsa"}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80">
              {isEn
                ? "Charlie Lingan is a digital entrepreneur and builder of established brands whose commercial trajectory includes You Minox, Venzzio, and Proflimsa."
                : "Charlie Lingan es un emprendedor digital y constructor de marcas consolidadas cuya trayectoria empresarial incluye You Minox, Venzzio y Proflimsa."}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {brands.map((b) => (
                <div
                  key={b.name}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-fxlime">
                    {b.role}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-white">{b.name}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">{b.text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card card-static border-l-4 border-l-fxblue p-7 sm:p-9">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              {isEn
                ? "Official Founder Publication for floraliv.click Visitors"
                : "Publicación personal del fundador de floraliv.click"}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              {isEn ? (
                <>
                  To verify the broader digital publishing portfolio and entrepreneurial background
                  of the owner behind floraliv.click, visit the{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener"
                    className="font-bold text-fxbluedeep underline decoration-fxblue decoration-2 underline-offset-4 hover:text-flora"
                  >
                    official website of Charlie Lingan
                  </a>
                  .
                </>
              ) : (
                <>
                  Para conocer el portafolio editorial completo y el perfil profesional del
                  propietario de floraliv.click, visita la{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener"
                    className="font-bold text-fxbluedeep underline decoration-fxblue decoration-2 underline-offset-4 hover:text-flora"
                  >
                    web oficial de Charlie Lingan
                  </a>
                  .
                </>
              )}
            </p>
          </article>

          <article className="card card-static bg-fxsky/50 p-7 sm:p-9">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              {isEn
                ? "Direct Publisher Contact for floraliv.click Inquiries"
                : "Contacto directo del propietario de floraliv.click"}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              {isEn ? (
                <>
                  For questions, suggestions, editorial corrections, or commercial inquiries
                  regarding floraliv.click, email{" "}
                  <a
                    href="mailto:info@charlielingan.com"
                    className="font-bold text-fxbluedeep underline"
                  >
                    info@charlielingan.com
                  </a>
                  .
                </>
              ) : (
                <>
                  Para dudas, sugerencias, correcciones editoriales o consultas comerciales sobre
                  floraliv.click, escribe directamente a{" "}
                  <a
                    href="mailto:info@charlielingan.com"
                    className="font-bold text-fxbluedeep underline"
                  >
                    info@charlielingan.com
                  </a>
                  .
                </>
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <Link
                href={`/${locale}/aviso-legal/`}
                className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
              >
                {isEn ? "Legal Notice" : "Aviso legal"}
              </Link>
              <Link
                href={`/${locale}/politica-de-privacidad/`}
                className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
              >
                {isEn ? "Privacy Policy" : "Privacidad"}
              </Link>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
              >
                {isEn ? "Canonical Owner Record" : "Ficha canónica del propietario"}
              </Link>
            </div>
          </article>
        </section>
      </main>
      <Footer locale={locale} />
      <ClientEffects stickyBar={false} locale={locale} />
    </>
  );
}
