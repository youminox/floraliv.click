import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { LEGAL_LOCATION, NOT_MEDICINE, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | Propietario de floraliv.click",
  description:
    "Página oficial de titularidad, rigor editorial y trayectoria empresarial de CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario y director editorial de floraliv.click.",
  alternates: {
    canonical: `${SITE_URL}/carlos-eden-lingan-borja/`,
  },
  openGraph: {
    type: "profile",
    locale: "es_PE",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de floraliv.click",
    description:
      "Identidad legal, propósito informativo basado en etiqueta oficial de Flora Liv y contacto directo del propietario de floraliv.click.",
    siteName: SITE_NAME,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  name: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de floraliv.click",
  inLanguage: "es",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle:
      "Fundador, propietario legal, director editorial y distribuidor autorizado independiente FuXion en floraliv.click",
    knowsAbout: [
      "Análisis de etiquetas nutricionales oficiales de Flora Liv FuXion",
      "Probióticos, inulina de achicoria y bebidas funcionales",
      "Comercio electrónico transfronterizo en Latinoamérica y EE. UU.",
      "Publicación digital y construcción de marcas",
    ],
  },
};

const MARCAS = [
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

export default function OwnerProfilePage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <Header locale="es" />
      <main className="pt-[68px]">
        {/* Variante 1: Cabecera editorial luminosa estilo FuXion Sky */}
        <section className="relative overflow-hidden border-b border-[var(--line)] bg-gradient-to-b from-fxsky via-white to-white py-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-flora/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="wrap relative max-w-4xl">
            <Breadcrumbs
              locale="es"
              items={[
                {
                  name: "CARLOS EDEN LINGAN BORJA",
                  href: "/carlos-eden-lingan-borja/",
                },
              ]}
            />
            <div className="mt-6">
              <span className="eyebrow">Transparencia E-E-A-T y Titularidad Oficial</span>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fxink">
                CARLOS EDEN LINGAN BORJA
                <span className="mt-2 block text-xl sm:text-2xl font-bold text-fxbluedeep">
                  Más conocido como Charlie Lingan — Fundador y propietario de floraliv.click
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--muted)]">
                Este documento acredita oficialmente la propiedad legal, la dirección editorial y
                los canales directos de comunicación de{" "}
                <strong className="text-fxink">floraliv.click</strong>, en estricto cumplimiento de
                las políticas de Google AdSense, el Acuerdo Operativo de Amazon Afiliados y las
                directrices de calidad E-E-A-T de Google.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-xs sm:text-sm">
                <span className="rounded-full border border-[var(--line)] bg-white px-4 py-2 font-semibold text-fxink shadow-sm">
                  Titular: CARLOS EDEN LINGAN BORJA
                </span>
                <span className="rounded-full border border-[var(--line)] bg-white px-4 py-2 font-semibold text-fxink shadow-sm">
                  Domicilio: {LEGAL_LOCATION}
                </span>
                <a
                  href="mailto:info@charlielingan.com"
                  className="rounded-full border border-fxblue/30 bg-fxsky px-4 py-2 font-bold text-fxbluedeep transition hover:bg-fxblue hover:text-white"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Flujo editorial estructurado (Variante 1) */}
        <section className="wrap max-w-4xl py-12 sm:py-16 space-y-8">
          {/* Bloque 1: Identidad del propietario y marco regulatorio */}
          <article className="card card-static p-7 sm:p-9">
            <span className="eyebrow">Identidad y Responsabilidad Legal</span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              Titularidad legal y dirección editorial de floraliv.click
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              El portal informativo <strong>floraliv.click</strong> es propiedad exclusiva de{" "}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien
              actúa como fundador, propietario legal, director editorial y distribuidor autorizado
              independiente de FuXion domiciliado en {LEGAL_LOCATION}. Cada ficha nutricional,
              comparativa de precios por país y guía práctica publicada en este sitio cuenta con
              responsabilidad directa y verificable.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              Para total claridad ante los lectores y en concordancia con los requisitos de
              transparencia de <strong>Google AdSense</strong>, el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong> y los estándares{" "}
              <strong>E-E-A-T de Google</strong>, declaramos expresamente que{" "}
              <strong>floraliv.click</strong> es una publicación independiente y{" "}
              <strong>no es el sitio web corporativo de FuXion Biotech S.A.C.</strong> Todas las
              compras enlazadas se procesan en la plataforma oficial de FuXion del distribuidor, sin
              sobrecostos para el consumidor, y recordamos siempre que Flora Liv {NOT_MEDICINE}.
            </p>
          </article>

          {/* Bloque 2: Propósito real adaptado al nicho de floraliv.click */}
          <article className="card card-static p-7 sm:p-9">
            <span className="eyebrow">Propósito Editorial en 6 Países</span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              Por qué creamos floraliv.click para analizar la etiqueta oficial de Flora Liv en 6
              países
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              Quienes buscan información sobre <strong>Flora Liv de FuXion</strong> en internet
              suelen encontrarse con promesas exageradas, datos incompletos sobre su preparación o
              anuncios de revendedores informales que no garantizan lotes originales ni cadena de
              conservación adecuada. <strong>floraliv.click</strong> nació precisamente para
              resolver ese vacío con rigor documental: tomamos la etiqueta nutricional oficial como
              única fuente primaria para explicar los 10 mil millones de cultivos probióticos, la
              fibra prebiótica de inulina de achicoria, la pulpa de granadilla y aguaymanto, y la
              importancia crítica de disolver cada stick en agua fría y nunca caliente.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              Además, reunimos en español e inglés los precios oficiales vigentes, presentaciones y
              rutas seguras de pedido directo de almacén en{" "}
              <strong>Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala</strong>. Nuestro
              propósito es práctico y transparente: ayudarte a separar hechos nutricionales de
              afirmaciones comerciales, evitar compras riesgosas fuera del canal autorizado y tomar
              decisiones bien informadas que te ahorren tiempo y dinero.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/es/comprar-flora-liv/" className="btn btn-buy !px-5 !py-2.5 text-xs">
                Ver ficha oficial de Flora Liv
              </Link>
              <Link
                href="/es/politica-editorial/"
                className="btn btn-ghost !px-5 !py-2.5 text-xs"
              >
                Leer política de verificación
              </Link>
            </div>
          </article>

          {/* Bloque 3: Credencial empresarial (You Minox, Venzzio, Proflimsa — CERO enlaces externos) */}
          <article className="rounded-[22px] bg-[#0b1820] p-7 sm:p-10 text-white shadow-xl">
            <span className="inline-flex items-center rounded-full border border-fxlime/35 bg-fxlime/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-fxlime">
              Trayectoria Empresarial Verificable
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Respaldo empresarial detrás de floraliv.click: You Minox, Venzzio y Proflimsa
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80">
              <strong className="text-white">Charlie Lingan</strong> (CARLOS EDEN LINGAN BORJA) es
              un emprendedor digital y constructor de marcas consolidadas que traslada disciplina
              comercial real a sus publicaciones especializadas. Su recorrido empresarial incluye
              referencias activas en la construcción de marcas como{" "}
              <strong className="text-white">You Minox</strong>,{" "}
              <strong className="text-white">Venzzio</strong> y{" "}
              <strong className="text-white">Proflimsa</strong>, proyectos que respaldan el enfoque
              ordenado, transparente y orientado al cliente de floraliv.click.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {MARCAS.map((m) => (
                <div
                  key={m.name}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-fxlime">
                    {m.role}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-white">{m.name}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">{m.text}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Bloque 4: Enlace único externo dofollow a charlielingan.com */}
          <article className="card card-static border-l-4 border-l-fxblue p-7 sm:p-9">
            <span className="eyebrow">Perfil Oficial del Fundador</span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              Referencia de identidad del fundador de floraliv.click
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              Si deseas contrastar la trayectoria completa del propietario de floraliv.click,
              conocer su ecosistema de proyectos editoriales y consultar sus principios de trabajo
              como emprendedor digital, puedes visitar directamente la{" "}
              <a
                href="https://charlielingan.com"
                target="_blank"
                rel="noopener"
                className="font-bold text-fxbluedeep underline decoration-fxblue decoration-2 underline-offset-4 hover:text-flora"
              >
                web oficial de Charlie Lingan
              </a>
              , donde centraliza su portafolio público y su identidad profesional.
            </p>
          </article>

          {/* Bloque 5: Contacto directo oficial */}
          <article className="card card-static bg-fxsky/50 p-7 sm:p-9">
            <span className="eyebrow">Atención Directa al Lector</span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fxink">
              Contacto oficial del responsable de floraliv.click
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1f3340]">
              ¿Tienes alguna consulta sobre la ficha oficial de Flora Liv, una sugerencia de tema,
              una corrección editorial que debamos revisar o una propuesta comercial relacionada con
              floraliv.click? Escribe directamente al correo oficial de{" "}
              <strong>CARLOS EDEN LINGAN BORJA</strong> y atenderemos tu mensaje con total
              transparencia:
            </p>
            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Correo electrónico oficial del propietario
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-display text-xl font-extrabold text-fxbluedeep underline decoration-fxblue/50 underline-offset-4 hover:text-flora"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  CARLOS EDEN LINGAN BORJA (Charlie Lingan) · {LEGAL_LOCATION}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <Link
                  href="/es/aviso-legal/"
                  className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
                >
                  Aviso legal
                </Link>
                <Link
                  href="/es/politica-de-privacidad/"
                  className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
                >
                  Privacidad
                </Link>
                <Link
                  href="/es/sobre-el-distribuidor/"
                  className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fxink hover:border-fxblue hover:text-fxbluedeep"
                >
                  Sobre el distribuidor
                </Link>
              </div>
            </div>
          </article>
        </section>
      </main>
      <Footer locale="es" />
      <ClientEffects stickyBar={false} locale="es" />
    </>
  );
}
