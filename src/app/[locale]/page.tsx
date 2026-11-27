import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BuyLink from "@/components/BuyLink";
import ClientEffects from "@/components/ClientEffects";
import ArticleCard from "@/components/ArticleCard";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import ApprovedReviews from "@/components/ApprovedReviews";
import OpenChatButton from "@/components/OpenChatButton";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import FiberGel from "@/components/home/FiberGel";
import IngredientOrbit, { type OrbitItem } from "@/components/home/IngredientOrbit";
import NutritionCounters, { type NutriItem } from "@/components/home/NutritionCounters";
import DayNightSlider from "@/components/home/DayNightSlider";
import MomentsCarousel, { type Moment } from "@/components/home/MomentsCarousel";
import PriceBlock from "@/components/home/PriceBlock";
import {
  SITE_URL,
  OG_DEFAULT,
  PRICE_VERIFIED_LABEL,
  NOT_MEDICINE,
  NOT_MEDICINE_EN,
  ambient,
  getAllContent,
  getArticlesIn,
  getCategories,
  product,
  safeHref,
  type Article,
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

  const title = isEn
    ? "Flora Liv by FuXion: 10 Billion Probiotics, Price in 6 Countries & How to Take"
    : "Flora Liv de FuXion: 10 Mil Millones de Probióticos, Precio en 6 Países y Cómo Tomar";
  const description = isEn
    ? "Complete official-label guide to Flora Liv by FuXion: 10 billion live probiotic cultures (L. casei, L. acidophilus, B. bifidum), prebiotic chicory inulin, passion fruit & goldenberry. Official prices in the US ($53), Peru (S/ 154), Colombia ($165,700), Mexico ($950), Ecuador ($51.30), and Guatemala (Q375)."
    : "Flora Liv de FuXion explicado según su etiqueta oficial: bebida simbiótica con 10 mil millones de cultivos probióticos, fibra prebiótica de inulina de achicoria, granadilla y aguaymanto. 19 kcal, 0 g azúcares añadidos. Precios oficiales en Perú (S/ 154), Colombia ($ 165.700), EE. UU. ($ 53), México ($ 950), Ecuador ($ 51.30) y Guatemala (Q 375).";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${isEn ? "en" : "es"}/`,
      languages: {
        "es-PE": `${SITE_URL}/es/`,
        es: `${SITE_URL}/es/`,
        "en-US": `${SITE_URL}/en/`,
        en: `${SITE_URL}/en/`,
        "x-default": `${SITE_URL}/es/`,
      },
    },
    openGraph: {
      type: "website",
      locale: isEn ? "en_US" : "es_PE",
      url: `${SITE_URL}/${isEn ? "en" : "es"}/`,
      title,
      description,
      images: [
        {
          url: OG_DEFAULT(),
          width: 1200,
          height: 675,
          alt: "Flora Liv de FuXion: 10 mil millones de probióticos + inulina + granadilla",
        },
      ],
    },
  };
}

const FAQ_ES = [
  {
    q: "¿Qué es Flora Liv de FuXion?",
    a: "Es una bebida funcional simbiótica (prebiótico + probióticos) en polvo elaborada por FuXion a base de pulpa de granadilla liofilizada, aguaymanto (Physalis peruviana), fibra prebiótica de inulina de achicoria y 10 mil millones (10 × 10⁹ UFC) de cultivos probióticos vivos (Lactobacillus casei, Lactobacillus acidophilus y Bifidobacterium bifidum), enriquecida con hierro y zinc y endulzada con estevia.",
  },
  {
    q: "¿Cuánto cuesta Flora Liv en los 6 países oficiales?",
    a: `Precios oficiales de catálogo por 28 sticks × 5 g (verificados el ${PRICE_VERIFIED_LABEL}): Perú S/ 154.00 PEN (S/ 5.50/stick), Colombia $ 165.700 COP (y versión de 7 sticks a $ 46.400 COP), Estados Unidos $ 53.00 USD ($ 1.89/stick), México $ 950.00 MXN ($ 33.93/stick), Ecuador $ 51.30 USD ($ 1.83/stick) y Guatemala Q 375.00 GTQ (Q 13.39/stick).`,
  },
  {
    q: "¿Cómo se prepara Flora Liv correctamente?",
    a: "Según la etiqueta oficial: disuelve el contenido de 1 stick (5 g) en un vaso de 180 ml de AGUA FRÍA o al tiempo (nunca en agua hirviendo ni caliente, ya que el calor extremo inactiva los cultivos probióticos vivos). Revuelve o agita bien y consúmelo en su totalidad recién preparado.",
  },
  {
    q: "¿Cuál es la diferencia entre Flora Liv y Prunex1?",
    a: "Prunex1 es una infusión caliente de fibras solubles y extracto de guindón pensada para episodios puntuales de tránsito intestinal lento. Flora Liv es una bebida fría de uso diario con 10 mil millones de bacterias probióticas y fibra prebiótica de inulina diseñada para regenerar, equilibrar y proteger la microbiota intestinal y las defensas.",
  },
  {
    q: "¿Flora Liv tiene azúcar o gluten?",
    a: "No tiene azúcares añadidos (0 g) ni gluten. Cada stick de 5 g aporta solo 19 kcal y 0.3 g de azúcares totales propios de la fruta liofilizada, endulzado con glicósidos de esteviol de estevia y con certificación Clean Label.",
  },
  {
    q: "¿Se puede tomar después de un tratamiento con antibióticos?",
    a: "FuXion comunica como uno de sus usos principales recuperar la flora intestinal tras tratamientos que alteran el ecosistema digestivo. Si estás tomando antibióticos actualmente, suele recomendarse espaciar cualquier alimento con probióticos al menos 2 a 3 horas respecto a la dosis del antibiótico y consultar siempre con tu médico tratante.",
  },
  {
    q: "¿Dónde comprar Flora Liv original con envío oficial?",
    a: "En la tienda oficial FuXion del distribuidor autorizado independiente Carlos Lingan Borja (carlos-lingan.site.fuxion.com/producto/flora-liv/), con despacho directo de fábrica en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala.",
  },
];

const FAQ_EN = [
  {
    q: "What is Flora Liv by FuXion?",
    a: "Flora Liv is an instant symbiotic (prebiotic + probiotic) powder drink by FuXion made with freeze-dried passion fruit (granadilla) pulp, goldenberry (aguaymanto), prebiotic chicory root inulin fiber, and 10 billion CFU (10 × 10⁹) live probiotic cultures (Lactobacillus casei, Lactobacillus acidophilus, and Bifidobacterium bifidum), enriched with bioavailable iron and zinc and sweetened with stevia.",
  },
  {
    q: "How much does Flora Liv cost across all 6 official countries?",
    a: `Official catalog prices for the 28-stick × 5 g pack (verified ${PRICE_VERIFIED_LABEL}): United States $53.00 USD ($1.89/stick), Peru S/ 154.00 PEN (S/ 5.50/stick), Colombia $165,700 COP (plus a 7-stick pack at $46,400 COP), Mexico $950.00 MXN ($33.93/stick), Ecuador $51.30 USD ($1.83/stick), and Guatemala Q375.00 GTQ (Q13.39/stick).`,
  },
  {
    q: "How do you prepare Flora Liv?",
    a: "According to the official label: dissolve the contents of 1 stick (5 g) in a 180 ml (6 oz) glass of COLD or room-temperature water (never boiling or hot water, because high heat damages live probiotic bacteria). Stir or shake well and drink immediately.",
  },
  {
    q: "What is the difference between Flora Liv and Prunex1?",
    a: "Prunex1 is a hot prune-and-fiber herbal tea designed for occasional slow intestinal transit. Flora Liv is a cold daily symbiotic beverage with 10 billion live probiotics and chicory inulin designed to replenish, balance, and maintain your gut microbiota and immune defenses.",
  },
  {
    q: "Does Flora Liv contain added sugar, gluten, or lactose?",
    a: "No. Flora Liv contains 0 g of added sugars, is gluten-free, lactose-free, Non-GMO, and Clean Label certified. Each 5 g stick has just 19 kcal and is naturally sweetened with stevia.",
  },
  {
    q: "Can I take Flora Liv after antibiotics?",
    a: "One of FuXion's main stated commercial benefits for Flora Liv is helping restore gut flora after treatments that disrupt the intestinal ecosystem. If you are currently on antibiotics, space any probiotic food at least 2 to 3 hours apart from your antibiotic dose and consult your physician.",
  },
  {
    q: "Where can I buy authentic Flora Liv online?",
    a: "Directly from the official FuXion store of authorized independent distributor Carlos Lingan Borja (carlos-lingan.site.fuxion.com/us/producto/flora-liv/ for the USA or the corresponding country store for Peru, Colombia, Mexico, Ecuador, and Guatemala).",
  },
];

const CLAIMS_ES = [
  "10 Mil Millones de Probióticos",
  "Inulina de Achicoria Prebiótica",
  "Pulpa de Granadilla Liofilizada",
  "Aguaymanto Andino",
  "0 g Azúcares Añadidos",
  "Agua Fría 180 ml",
  "Sin Gluten · Clean Label",
  "28 Sticks × 5 g",
];
const CLAIMS_2_ES = [
  "Lactobacillus casei",
  "Lactobacillus acidophilus",
  "Bifidobacterium bifidum",
  "1.9 g Fibra Prebiótica",
  "19 kcal por vaso",
  "Hierro 16% VD",
  "Zinc 21% VD",
  "Envío Oficial en 6 Países",
];

const CLAIMS_EN = [
  "10 Billion Live Probiotics (CFU)",
  "Prebiotic Chicory Root Inulin",
  "Freeze-Dried Passion Fruit Pulp",
  "Andean Goldenberry Extract",
  "0 g Added Sugars · Stevia",
  "180 ml Cold Water Prep",
  "Gluten-Free · Clean Label",
  "28 Sticks × 5 g",
];
const CLAIMS_2_EN = [
  "Lactobacillus casei",
  "Lactobacillus acidophilus",
  "Bifidobacterium bifidum",
  "1.9 g Prebiotic Fiber",
  "19 kcal per glass",
  "Iron 16% DV",
  "Zinc 21% DV",
  "Official Store in 6 Countries",
];

const ICONS: Record<string, string> = {
  leaf: "🌿",
  tag: "🏷️",
  flask: "🧬",
  cup: "🥤",
  chat: "🛡️",
  atom: "⚖️",
};

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "es" && rawLocale !== "en") notFound();
  const locale: Locale = rawLocale;
  const isEn = locale === "en";

  const cats = getCategories();
  const all = getAllContent(locale);
  const FAQ = isEn ? FAQ_EN : FAQ_ES;
  const CLAIMS = isEn ? CLAIMS_EN : CLAIMS_ES;
  const CLAIMS_2 = isEn ? CLAIMS_2_EN : CLAIMS_2_ES;
  const productHref = isEn ? "/en/buy-flora-liv/" : "/es/comprar-flora-liv/";

  const orbit: OrbitItem[] = [
    {
      k: "probioticos",
      name: isEn ? "10×10⁹ CFU Probiotics" : "Probióticos (10×10⁹ UFC)",
      img: null,
      icon: "🧬",
      role: isEn
        ? "L. casei + L. acidophilus + B. bifidum"
        : "L. casei + L. acidophilus + B. bifidum",
      d: isEn
        ? "10 billion freeze-dried beneficial bacteria per stick that rehydrate in cold water to colonize and balance the intestinal microbiota."
        : "10 mil millones de bacterias benéficas liofilizadas por stick que se activan en agua fría para poblar y equilibrar la microbiota intestinal.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "inulina",
      name: isEn ? "Chicory Inulin" : "Inulina de achicoria",
      img: null,
      icon: "🌱",
      role: isEn
        ? "Soluble Prebiotic Fiber (1.9 g)"
        : "Fibra soluble prebiótica (1.9 g)",
      d: isEn
        ? "Fermentable prebiotic fiber from chicory root that acts as selective food for probiotic bacteria in the colon, producing short-chain fatty acids."
        : "Fibra prebiótica fermentable de la raíz de achicoria que sirve de alimento selectivo a las bacterias probióticas en el colon.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "granadilla",
      name: isEn ? "Granadilla Pulp" : "Pulpa de granadilla",
      img: null,
      icon: "🍊",
      role: isEn
        ? "Freeze-dried Passiflora ligularis"
        : "Fruta andina liofilizada (Passiflora ligularis)",
      d: isEn
        ? "Sweet Andean passion fruit traditionally prized for its gentle digestive soothing properties; gives Flora Liv its refreshing golden flavor."
        : "Fruta andina tradicionalmente apreciada por su suavidad sobre la mucosa digestiva; da a Flora Liv su sabor fresco y color dorado natural.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "aguaymanto",
      name: isEn ? "Goldenberry (Aguaymanto)" : "Aguaymanto andino",
      img: null,
      icon: "🟡",
      role: isEn
        ? "Dehydrated Physalis peruviana"
        : "Superfruta andina (Physalis peruviana)",
      d: isEn
        ? "Andean goldenberry rich in natural carotenoids, polyphenols, and bright citrus acidity that complements passion fruit."
        : "Fruta andina rica en carotenoides, polifenoles antioxidantes y un toque cítrico natural que equilibra el dulzor de la granadilla.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "zinc",
      name: isEn ? "Bioavailable Zinc" : "Zinc biodisponible",
      img: null,
      icon: "🛡️",
      role: isEn ? "2.3 mg per stick (20.9% DV)" : "2.3 mg por stick (20.9% VD)",
      d: isEn
        ? "Essential trace mineral for tight-junction intestinal barrier integrity and normal immune system function."
        : "Micronutriente clave para la integridad de la barrera epitelial intestinal y el funcionamiento normal del sistema inmune.",
      href: safeHref(`/${locale}/flora-intestinal-y-defensas/`, locale),
    },
    {
      k: "hierro",
      name: isEn ? "Bioavailable Iron" : "Hierro biodisponible",
      img: null,
      icon: "⚡",
      role: isEn ? "2.3 mg per stick (16.4% DV)" : "2.3 mg por stick (16.4% VD)",
      d: isEn
        ? "Provides 16.4% of the recommended Daily Value of iron per serving, supporting oxygen transport and cellular energy."
        : "Aporta el 16.4 % del Valor Diario recomendado de hierro por porción, apoyando el transporte de oxígeno y la vitalidad celular.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "estevia",
      name: isEn ? "Stevia Extract" : "Estevia natural",
      img: null,
      icon: "🍃",
      role: isEn
        ? "Zero-calorie botanical sweetener"
        : "Edulcorante vegetal sin calorías (0 g añadidos)",
      d: isEn
        ? "Steviol glycosides from Stevia rebaudiana provide pleasant sweetness without feeding opportunistic gut yeast or spiking blood sugar."
        : "Los glicósidos de esteviol endulzan sin aportar calorías ni azúcares añadidos (0 g), cuidando el equilibrio de la microbiota.",
      href: safeHref(`/${locale}/ingredientes-flora-liv/`, locale),
    },
    {
      k: "tapioca",
      name: isEn ? "Tapioca & Lecithin" : "Tapioca y lecitina",
      img: null,
      icon: "💧",
      role: isEn
        ? "Cold-water dissolution matrix"
        : "Matriz vegetal de disolución en frío",
      d: isEn
        ? "Protects freeze-dried probiotic strains from moisture inside the stick and helps the powder disperse smoothly in 180 ml of cold water."
        : "Protege las cepas liofilizadas dentro del sobre y permite que los 5 g se disuelvan fácilmente en un vaso de 180 ml de agua fría.",
      href: safeHref(`/${locale}/como-preparar-flora-liv/`, locale),
    },
  ];

  const n = product.nutrition.perServing;
  const dv = product.nutrition.dailyValuePct;
  const nutri: NutriItem[] = [
    {
      v: n.kcal,
      dec: 0,
      u: "kcal",
      l: isEn ? "Energy" : "Energía",
      pct: dv.kcal,
    },
    {
      v: n.fiber,
      dec: 1,
      u: "g",
      l: isEn ? "Prebiotic Fiber" : "Fibra prebiótica",
      pct: dv.fiber,
    },
    {
      v: n.addedSugars,
      dec: 0,
      u: "g",
      l: isEn ? "Added Sugars" : "Azúcares añadidos",
      pct: dv.addedSugars,
    },
    {
      v: n.ironMg,
      dec: 1,
      u: "mg",
      l: isEn ? "Iron" : "Hierro",
      pct: dv.iron,
    },
    {
      v: n.zincMg,
      dec: 1,
      u: "mg",
      l: isEn ? "Zinc" : "Zinc",
      pct: dv.zinc,
    },
    {
      v: n.sodiumMg,
      dec: 1,
      u: "mg",
      l: isEn ? "Sodium" : "Sodio",
      pct: dv.sodium,
    },
  ];

  const moments: Moment[] = [
    {
      img: ambient("home-manana-fresca", product.images.hero),
      t: isEn ? "Morning on an empty stomach" : "En ayunas por la mañana",
      d: isEn
        ? "Why taking probiotics with cold water before breakfast helps transit to the intestine."
        : "Por qué un vaso frío antes del desayuno facilita el paso de los probióticos al intestino.",
      href: safeHref(`/${locale}/rutinas-y-horarios/`, locale),
      alt: "Vaso frío de Flora Liv por la mañana",
    },
    {
      img: ambient("home-post-antibioticos", product.images.pack28),
      t: isEn ? "After Antibiotics" : "Después de antibióticos",
      d: isEn
        ? "How to space Flora Liv 2–3 hours from antibiotic doses to replenish gut diversity."
        : "Cómo espaciar Flora Liv 2 a 3 horas respecto a los antibióticos para cuidar tu flora.",
      href: safeHref(`/${locale}/flora-intestinal-y-defensas/`, locale),
      alt: "Recuperación de flora intestinal tras antibióticos",
    },
    {
      img: ambient("home-agua-fria", product.images.hero),
      t: isEn ? "Why Never Boiling Water?" : "¿Por qué nunca agua hirviendo?",
      d: isEn
        ? "How temperature affects the 10 billion live Lactobacillus and Bifidobacterium cells."
        : "Qué pasa con las bacterias vivas si usas agua muy caliente y cuál es la temperatura ideal.",
      href: safeHref(`/${locale}/como-preparar-flora-liv/`, locale),
      alt: "Preparación de Flora Liv en vaso de agua fría",
    },
    {
      img: ambient("home-vs-prunex1", product.images.pack28),
      t: isEn ? "Flora Liv vs Prunex1" : "Flora Liv vs Prunex1",
      d: isEn
        ? "Daily microbiota regeneration vs occasional slow transit cleanse: when to use each."
        : "Regeneración diaria de flora vs limpieza puntual para tránsito lento: cuándo elegir cada uno.",
      href: safeHref(`/${locale}/comparativas-flora-liv/`, locale),
      alt: "Comparativa entre Flora Liv y Prunex1 de FuXion",
    },
    {
      img: ambient("home-oficina-shaker", product.images.hero),
      t: isEn ? "At the Office or Gym" : "En la oficina o gimnasio",
      d: isEn
        ? "Carry 1 stick in your bag, pour into 180 ml of cold water or a shaker, and drink."
        : "Un stick en el bolsillo, 180 ml de agua fresca del dispensador o tomatodo, y listo.",
      href: safeHref(`/${locale}/rutinas-y-horarios/`, locale),
      alt: "Preparando Flora Liv en la oficina",
    },
    {
      img: ambient("home-6-paises", product.images.pack28),
      t: isEn ? "Official Store in 6 Countries" : "Compra oficial en 6 países",
      d: isEn
        ? "Direct FuXion delivery in the USA, Peru, Colombia, Mexico, Ecuador, and Guatemala."
        : "Envío oficial directo en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala.",
      href: safeHref(`/${locale}/precio-y-donde-comprar/`, locale),
      alt: "Tienda oficial FuXion Flora Liv en 6 países",
    },
  ];

  const popular: Article[] = all.filter((a) => !a.isPillar).slice(0, 6);

  return (
    <>
      <ReadingProgress />
      <Header variant="dark" locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/${locale}/#webpage`,
              url: `${SITE_URL}/${locale}/`,
              name: isEn
                ? "Flora Liv by FuXion: Official Guide & 6-Country Store"
                : "Flora Liv de FuXion: Guía Oficial y Tienda en 6 Países",
              inLanguage: isEn ? "en-US" : "es-PE",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}${productHref}#product` },
              primaryImageOfPage: `${SITE_URL}${product.images.hero}`,
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/${locale}/#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main>
        {/* 1–2. Hero 3D + Partículas + Selector 6 Países */}
        <Hero locale={locale} />

        {/* 3. Cinta doble Marquee de claims de la etiqueta */}
        <div className="relative border-b border-[var(--line)] bg-white py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-display text-lg font-bold text-fxink/80"
                aria-hidden={k === 1}
              >
                {CLAIMS.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-fxlime to-fxblue" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="marquee reverse mt-3" aria-hidden>
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track text-sm font-semibold uppercase tracking-[0.14em] text-prune/80"
              >
                {CLAIMS_2.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-drinklight" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4. Qué es Flora Liv */}
        <section id="que-es" className="wrap py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow" data-reveal>
                {isEn ? "What is Flora Liv" : "Qué es Flora Liv"}
              </span>
              <SplitHeading
                text={
                  isEn
                    ? "A cold passion-fruit symbiotic drink,"
                    : "Una bebida simbiótica sabor granadilla,"
                }
                accent={{
                  text: isEn
                    ? "explained by its official label"
                    : "explicada según su etiqueta",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                {isEn ? (
                  <>
                    Flora Liv is an{" "}
                    <strong className="text-fxink">
                      instant functional powder drink combining prebiotic chicory root inulin fiber,
                      freeze-dried granadilla (passion fruit) pulp, goldenberry (aguaymanto), iron,
                      zinc, and 10 billion (10 × 10⁹ CFU) live probiotic bacteria
                    </strong>{" "}
                    (<em>Lactobacillus casei</em>, <em>Lactobacillus acidophilus</em>, and{" "}
                    <em>Bifidobacterium bifidum</em>). Each box/doypack contains 28 sticks of 5 g.
                  </>
                ) : (
                  <>
                    Flora Liv es una{" "}
                    <strong className="text-fxink">
                      bebida funcional simbiótica en polvo que une fibra prebiótica de inulina de
                      achicoria, pulpa de granadilla liofilizada, aguaymanto, hierro, zinc y 10 mil
                      millones (10 × 10⁹ UFC) de bacterias probióticas vivas
                    </strong>{" "}
                    (<em>Lactobacillus casei</em>, <em>Lactobacillus acidophilus</em> y{" "}
                    <em>Bifidobacterium bifidum</em>). Viene en presentación de 28 sticks de 5 g.
                  </>
                )}
              </p>

              <div
                className="mt-6 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5"
                data-reveal
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                  📣{" "}
                  {isEn
                    ? "What the brand communicates"
                    : "Lo que comunica la marca"}
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.97rem] text-fxink">
                  {(isEn
                    ? product.officialBenefitsEn
                    : product.officialBenefits
                  ).map((b) => (
                    <li key={b} className="relative pl-4">
                      <span className="absolute left-0 top-0 text-amber-600">
                        “
                      </span>
                      {b.replace(/\.$/, "")}
                      <span className="text-amber-600">”</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-[#5b4a1f]">
                  {isEn
                    ? `These are commercial statements by FuXion. Flora Liv ${NOT_MEDICINE_EN}.`
                    : `Son afirmaciones comerciales de FuXion. Flora Liv ${NOT_MEDICINE}.`}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={`/${locale}/que-es-flora-liv/`}
                  className="btn btn-ghost"
                  data-magnetic
                >
                  {isEn
                    ? "Complete Guide: What is Flora Liv"
                    : "Guía completa: qué es y para qué sirve"}
                </Link>
                <Link
                  href={productHref}
                  className="btn btn-ghost"
                  data-magnetic
                >
                  {isEn
                    ? "Official Label & 6-Country Prices"
                    : "Etiqueta oficial y precios en 6 países"}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl bg-gradient-to-br from-fxsky via-white to-[#fef3c7] shadow-[0_30px_60px_-35px_rgba(11,24,32,0.5)]"
                data-reveal
              >
                <Image
                  src={product.images.hero}
                  alt="Empaque oficial de Flora Liv de FuXion junto a un vaso frío preparado"
                  fill
                  sizes="(max-width:1024px) 100vw, 600px"
                  className="object-contain p-4"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fxink shadow">
                  {isEn ? "Official FuXion Product" : "Foto oficial del producto"}
                </span>
              </div>
              {(isEn
                ? [
                    [
                      "🧬",
                      "10 Billion CFU",
                      "L. casei, L. acidophilus & B. bifidum per 5 g stick.",
                    ],
                    [
                      "🌱",
                      "Prebiotic Inulin",
                      "1.9 g of chicory root fiber that nourishes beneficial bacteria.",
                    ],
                    [
                      "🍊",
                      "Granadilla & Goldenberry",
                      "Freeze-dried Andean fruits with bioavailable Iron & Zinc.",
                    ],
                    [
                      "❄️",
                      "180 ml Cold Water",
                      "19 kcal · 0 g added sugars · always mixed in cold water.",
                    ],
                  ]
                : [
                    [
                      "🧬",
                      "10 Mil Millones UFC",
                      "L. casei, L. acidophilus y B. bifidum vivos en cada stick.",
                    ],
                    [
                      "🌱",
                      "Inulina Prebiótica",
                      "1.9 g de fibra de achicoria que alimenta tu flora benéfica.",
                    ],
                    [
                      "🍊",
                      "Granadilla y Aguaymanto",
                      "Pulpa liofilizada con Hierro (16% VD) y Zinc (21% VD).",
                    ],
                    [
                      "❄️",
                      "180 ml Agua Fría",
                      "19 kcal · 0 g azúcares añadidos · preparación en frío.",
                    ],
                  ]
              ).map(([e, t, d], i) => (
                <div
                  key={t}
                  className="card spot p-5"
                  data-reveal
                  data-reveal-delay={String(i)}
                >
                  <p className="text-2xl" aria-hidden>
                    {e}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-tight">
                    {t}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Historia fijada con GSAP ScrollTrigger: del stick a tu vaso de agua fría */}
        <ScrollStory locale={locale} />

        {/* 6. Cómo actúa la fórmula simbiótica (prebiótico + probióticos) */}
        <section className="relative isolate overflow-hidden bg-[#0b1820] py-24 text-white">
          <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-fxblue/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-prune/40 blur-3xl" />
          <div className="hero-grid opacity-50" />
          <div className="wrap relative grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                {isEn
                  ? "Symbiotic Science, Clearly Explained"
                  : "La ciencia simbiótica, sin humo"}
              </span>
              <SplitHeading
                text={isEn ? "How prebiotic inulin +" : "Cómo actúan la inulina +"}
                accent={{
                  text: isEn ? "10 billion probiotics work" : "10 mil millones de probióticos",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-white/75" data-reveal>
                {isEn ? (
                  <>
                    A <strong className="text-white">symbiotic</strong> formula combines live
                    probiotic microorganisms (
                    <strong className="text-white">
                      L. casei, L. acidophilus, and B. bifidum
                    </strong>
                    ) with their specific prebiotic substrate (
                    <strong className="text-white">chicory root inulin fiber</strong>). When
                    rehydrated in <strong className="text-white">180 ml of cold water</strong>, the
                    bacteria awaken while the inulin reaches the colon as fermentable nourishment.
                  </>
                ) : (
                  <>
                    Una fórmula <strong className="text-white">simbiótica</strong> une
                    microorganismos probióticos vivos (
                    <strong className="text-white">
                      L. casei, L. acidophilus y B. bifidum
                    </strong>
                    ) con su sustrato prebiótico específico (
                    <strong className="text-white">fibra de inulina de achicoria</strong>). Al
                    rehidratarse en <strong className="text-white">180 ml de agua fría</strong>,
                    los cultivos despiertan mientras la inulina llega al colon como alimento
                    selectivo.
                  </>
                )}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3" data-reveal>
                {(isEn
                  ? [
                      ["❄️", "Rehydrates Cold"],
                      ["🌱", "Prebiotic Fuel"],
                      ["🧬", "10×10⁹ Live CFU"],
                    ]
                  : [
                      ["❄️", "Se activa en frío"],
                      ["🌱", "Sustrato prebiótico"],
                      ["🧬", "10×10⁹ UFC vivas"],
                    ]
                ).map(([e, t]) => (
                  <div key={t} className="glass p-4 text-center">
                    <p className="text-2xl" aria-hidden>
                      {e}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{t}</p>
                  </div>
                ))}
              </div>
              <div className="glass mt-6 p-5 text-sm text-white/75" data-reveal>
                <strong className="text-white">
                  {isEn ? "Transparency Note:" : "Para ser claros:"}
                </strong>{" "}
                {isEn
                  ? `This describes the nutritional role of probiotics, chicory inulin, zinc (${n.zincMg} mg), and iron (${n.ironMg} mg). Flora Liv ${NOT_MEDICINE_EN}.`
                  : `Esto describe el mecanismo nutricional de los probióticos, la inulina de achicoria (${n.fiber} g), el zinc (${n.zincMg} mg) y el hierro (${n.ironMg} mg). Flora Liv ${NOT_MEDICINE}.`}
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={`/${locale}/microbiota-y-digestion/`}
                  className="btn btn-glass"
                  data-magnetic
                >
                  {isEn ? "Microbiota & Digestion Guides" : "Microbiota y digestión"}
                </Link>
                <Link
                  href={`/${locale}/flora-intestinal-y-defensas/`}
                  className="btn btn-glass"
                  data-magnetic
                >
                  {isEn ? "Post-Antibiotic Recovery" : "Recuperación post-antibióticos"}
                </Link>
              </div>
            </div>
            <div data-reveal>
              <FiberGel locale={locale} />
            </div>
          </div>
        </section>

        {/* 7. Órbita interactiva de ingredientes */}
        <section className="wrap py-24">
          <IngredientOrbit
            items={orbit}
            center={product.images.hero400}
            locale={locale}
          />
          <p className="mt-10 text-center text-sm text-[var(--muted)]">
            {isEn ? "Official declared composition: " : "Composición oficial según la etiqueta: "}
            {product.ingredientsText}{" "}
            <Link
              href={`/${locale}/ingredientes-flora-liv/`}
              className="font-semibold text-fxbluedeep underline"
            >
              {isEn ? "Explore all ingredients →" : "Ver todos los ingredientes →"}
            </Link>
          </p>
        </section>

        {/* 8. Etiqueta nutricional y contadores animados */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#06324d] via-[#0b1820] to-[#451a03] py-24 text-white">
          <div className="hero-aurora opacity-40" />
          <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                {isEn
                  ? "Official Nutrition Facts (IN_PE_6778)"
                  : "Información nutricional oficial (IN_PE_6778)"}
              </span>
              <SplitHeading
                text={isEn ? "What the label declares," : "Lo que dice la etiqueta,"}
                accent={{
                  text: isEn ? "number by number" : "cifra por cifra",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-4 max-w-xl text-white/75" data-reveal>
                {isEn
                  ? "Per serving: 1 stick (5 g) dissolved in 180 ml of cold water. 19 kcal, 1.9 g of dietary fiber, 0 g added sugars, 2.3 mg Iron (16.4% DV), and 2.3 mg Zinc (20.9% DV)."
                  : "Por porción: 1 stick (5 g) disuelto en 180 ml de agua fría. 19 kcal, 1.9 g de fibra dietaria prebiótica, 0 g de azúcares añadidos, 2.3 mg de Hierro (16.4% VD) y 2.3 mg de Zinc (20.9% VD)."}
              </p>
              <div className="mt-8">
                <NutritionCounters data={nutri} locale={locale} />
              </div>
              <p className="mt-4 text-xs text-white/55">
                *{product.nutrition.dvBasis}.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/ingredientes-flora-liv/`}
                  className="btn btn-glass"
                  data-magnetic
                >
                  {isEn
                    ? "How to Read the Nutrition Table"
                    : "Cómo leer la tabla nutricional"}
                </Link>
                <Link href={productHref} className="btn btn-glass" data-magnetic>
                  {isEn ? "Full Technical Sheet" : "Ficha técnica completa"}
                </Link>
              </div>
            </div>
            <figure
              className="mx-auto w-full max-w-[420px] rounded-3xl bg-white p-3 shadow-2xl"
              data-reveal
            >
              <Image
                src={product.images.label}
                alt="Tabla de información nutricional e ingredientes de Flora Liv (FuXion IN_PE_6778)"
                width={659}
                height={1244}
                sizes="(max-width:1024px) 90vw, 420px"
                className="h-auto w-full rounded-2xl"
              />
              <figcaption className="px-2 pt-2 text-center text-xs text-[var(--muted)]">
                {product.nutrition.labelVersion}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 9. Escena arrastrable Mañana ↔ Noche (Siempre en agua fría) */}
        <section className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                {isEn ? "A Simple Daily Ritual" : "Un ritual diario simple"}
              </span>
              <SplitHeading
                text={isEn ? "Morning or night," : "En ayunas o de noche,"}
                accent={{
                  text: isEn
                    ? "always in cold water"
                    : "siempre en agua fría",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <p className="text-lg text-[var(--muted)]" data-reveal>
              {isEn ? (
                <>
                  Drag the scene from morning to night. Whether you take Flora Liv fasted before
                  breakfast or before bed, the rule never changes:{" "}
                  <strong className="text-fxink">
                    1 stick (5 g) + 180 ml of cold or room-temperature water
                  </strong>
                  .
                </>
              ) : (
                <>
                  Arrastra la escena del día a la noche. Ya sea que tomes Flora Liv en ayunas o
                  antes de dormir, la regla de oro de la etiqueta no cambia:{" "}
                  <strong className="text-fxink">
                    1 stick (5 g) + 180 ml de agua fría o al tiempo
                  </strong>{" "}
                  para proteger los cultivos vivos.
                </>
              )}
            </p>
          </div>
          <div data-reveal>
            <DayNightSlider locale={locale} />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              [
                "180 ml",
                isEn ? "a glass of cold water" : "un vaso de agua fría o al tiempo",
                ambient("preparacion-paso-1", product.images.hero),
              ],
              [
                "1 stick",
                isEn ? "5 g golden passion fruit blend" : "5 g con 10 mil millones de probióticos",
                ambient("preparacion-paso-2", product.images.pack28),
              ],
              [
                isEn ? "Stir & Drink" : "Revuelve",
                isEn ? "and enjoy immediately" : "o agita en shaker y tómalo al instante",
                ambient("preparacion-paso-3", product.images.hero),
              ],
            ].map(([t, d, src], i) => (
              <div
                key={t}
                className="card spot overflow-hidden"
                data-reveal
                data-reveal-delay={String(i)}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-fxsky">
                  <Image
                    src={src}
                    alt={`${t} - ${d}`}
                    fill
                    sizes="(max-width:640px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center gap-4 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-fxblue to-prune font-display font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">
                      {t}
                    </p>
                    <p className="text-sm text-[var(--muted)]">{d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/como-preparar-flora-liv/`}
              className="btn btn-ghost"
              data-magnetic
            >
              {isEn
                ? "Preparation Guide with Official Video"
                : "Guía de preparación con video oficial"}
            </Link>
            <Link
              href={`/${locale}/rutinas-y-horarios/`}
              className="btn btn-ghost"
              data-magnetic
            >
              {isEn
                ? "Best Time of Day to Take Flora Liv"
                : "Mejor horario para tomar Flora Liv"}
            </Link>
          </div>
        </section>

        {/* 10. Carrusel de Momentos */}
        <section className="overflow-hidden bg-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                {isEn ? "Flora Liv in Daily Life" : "Flora Liv en tu día a día"}
              </span>
              <SplitHeading
                text={isEn ? "Moments and" : "Momentos y"}
                accent={{
                  text: isEn ? "real questions" : "dudas reales",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <MomentsCarousel items={moments} locale={locale} />
          </div>
        </section>

        {/* 11. Precios Oficiales en los 6 Países + Calculadora de Presupuesto */}
        <section id="precio" className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                {isEn
                  ? "Official Catalog Prices in 6 Countries"
                  : "Precios oficiales de catálogo en 6 países"}
              </span>
              <SplitHeading
                text={
                  isEn
                    ? "USA $53 · Peru S/ 154 · Colombia $165.7k"
                    : "Perú S/ 154 · Colombia $ 165.700 · USA $ 53"
                }
                accent={{
                  text: isEn
                    ? "Mexico $950 · Ecuador $51.30 · Guatemala Q375"
                    : "México $ 950 · Ecuador $ 51.30 · Guatemala Q 375",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <ul className="grid gap-2 text-[var(--muted)]" data-reveal>
              {(isEn
                ? [
                    "Factory-sealed product with lot number and expiration date",
                    "Secure checkout on the official FuXion country store",
                    "Direct delivery in Peru, Colombia, USA, Mexico, Ecuador & Guatemala",
                    "Support from authorized distributor Carlos Lingan Borja (Lima, Peru)",
                  ]
                : [
                    "Producto original y sellado, con lote y fecha de vencimiento",
                    "Pago seguro en la tienda oficial FuXion de tu país",
                    "Despacho oficial en Perú, Colombia, EE. UU., México, Ecuador y Guatemala",
                    "Atención del distribuidor autorizado Carlos Lingan Borja (Lima, Perú)",
                  ]
              ).map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fxlime/20 text-sm text-[#3b630c]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <PriceBlock
              verified={PRICE_VERIFIED_LABEL}
              imgSrc={product.images.hero}
              locale={locale}
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/precio-y-donde-comprar/`}
              className="btn btn-ghost"
              data-magnetic
            >
              {isEn
                ? "Prices, Shipping & Payment Methods by Country"
                : "Precios, envíos y formas de pago por país"}
            </Link>
            <Link href={productHref} className="btn btn-ghost" data-magnetic>
              {isEn ? "Full Product Sheet" : "Ficha técnica del producto"}
            </Link>
          </div>
        </section>

        {/* 12. Bento Grid de los 9 Pilares + Lo más consultado */}
        <section className="bg-gradient-to-b from-white to-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                {isEn ? "Specialized Guides" : "Guías especializadas"}
              </span>
              <SplitHeading
                text={isEn ? "Everything about Flora Liv," : "Todo sobre Flora Liv,"}
                accent={{
                  text: isEn ? "organized by topic" : "ordenado por tema",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>

            <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cats.map((c, i) => {
                const count = getArticlesIn(c.slug, locale).length;
                const big = i === 0;
                return (
                  <Link
                    key={c.slug}
                    href={`/${locale}/${c.slug}/`}
                    className={`card spot group flex flex-col p-7 ${
                      big
                        ? "spot-dark border-transparent bg-gradient-to-br from-fxblue via-[#0a4f7a] to-prune text-white md:col-span-2"
                        : ""
                    }`}
                    data-reveal
                    data-reveal-delay={String(i % 4)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
                          big ? "bg-white/15" : "bg-fxsky"
                        }`}
                        aria-hidden
                      >
                        {ICONS[c.icon] || "🌿"}
                      </span>
                      {count > 0 && (
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            big ? "text-fxlime" : "text-fxbluedeep"
                          }`}
                        >
                          {count} {isEn ? "guides" : "guías"}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-5 font-display font-extrabold ${
                        big ? "text-3xl sm:text-4xl" : "text-2xl"
                      }`}
                    >
                      {isEn ? c.nameEn : c.name}
                    </h3>
                    <p
                      className={`mt-2 ${
                        big ? "text-white/85" : "text-[var(--muted)]"
                      }`}
                    >
                      {isEn ? c.descriptionEn : c.description}
                    </p>
                    <span
                      className={`mt-auto pt-5 font-semibold ${
                        big ? "text-white" : "text-fxbluedeep"
                      }`}
                    >
                      {isEn ? "Explore guides →" : "Explorar guías →"}
                    </span>
                  </Link>
                );
              })}
            </div>

            {popular.length > 0 && (
              <div className="mt-16">
                <h3
                  className="font-display text-2xl font-extrabold sm:text-3xl"
                  data-reveal
                >
                  {isEn ? "Most Consulted Guides" : "Lo más consultado"}
                </h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {popular.map((a) => (
                    <div key={a.path} data-reveal>
                      <ArticleCard a={a} locale={locale} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 13. Opiniones Verificables */}
        <section className="wrap py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="eyebrow" data-reveal>
                {isEn ? "Reviews on Flora Liv" : "Opiniones sobre Flora Liv"}
              </span>
              <SplitHeading
                text={isEn ? "Verifiable reviews," : "Testimonios verificables,"}
                accent={{
                  text: isEn ? "not empty promises" : "no promesas vacías",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                {isEn
                  ? "We separate real customer feedback (with verified FuXion orders) from commercial brand statements. We never invent reviews or fake ratings."
                  : "Separamos lo que cuenta un cliente real (con pedido confirmado) de lo que comunica la marca. No inventamos testimonios ni puntuaciones."}
              </p>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={`/${locale}/seguridad-y-perfiles/`}
                  className="btn btn-ghost"
                  data-magnetic
                >
                  {isEn
                    ? "Safety, Profiles & Reviews"
                    : "Ver perfiles, seguridad y opiniones"}
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card spot p-6" data-reveal>
                <span className="inline-flex rounded-full bg-fxlime/20 px-3 py-1 text-xs font-bold text-[#3b630c]">
                  ✓ {isEn ? "Verifiable Customer Review" : "Testimonio verificable"}
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>
                    • {isEn ? "Real person with name and city" : "Persona real, con nombre y ciudad"}
                  </li>
                  <li>
                    • {isEn ? "Confirmed with FuXion order #" : "Compra confirmada con su pedido"}
                  </li>
                  <li>
                    • {isEn ? "Published with explicit consent" : "Publicado con su consentimiento"}
                  </li>
                </ul>
              </div>
              <div className="card spot p-6" data-reveal data-reveal-delay="1">
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  📣 {isEn ? "Commercial Claim" : "Afirmación comercial"}
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>
                    • {isEn ? "What the brand communicates" : "Lo que comunica la marca en su catálogo"}
                  </li>
                  <li>
                    • {isEn ? "Always clearly labeled as such" : "Aquí siempre la marcamos como tal"}
                  </li>
                  <li>
                    • {isEn ? "Not a medical guarantee" : "No reemplaza el consejo médico"}
                  </li>
                </ul>
              </div>
              <div className="sm:col-span-2">
                <ApprovedReviews
                  hideIfEmpty
                  limit={4}
                  locale={locale}
                  title={
                    isEn
                      ? "What real customers say"
                      : "Lo que dicen clientes reales"
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* 14. Preguntas Frecuentes */}
        <section className="wrap pb-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="eyebrow" data-reveal>
                {isEn ? "Frequently Asked Questions" : "Preguntas frecuentes"}
              </span>
              <SplitHeading
                text={isEn ? "Quick Answers" : "Respuestas rápidas"}
                className="section-title mt-3"
              />
              <p className="mt-4 text-[var(--muted)]" data-reveal>
                {isEn
                  ? "Still have questions? Our AI Advisor answers instantly with official label data and 6-country store links."
                  : "¿Te queda alguna duda? El asesor virtual responde al instante con la información de la etiqueta y los enlaces de los 6 países."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3" data-reveal>
                <OpenChatButton
                  label={isEn ? "Ask the AI Advisor" : "Preguntar al asesor IA"}
                  className="btn btn-buy"
                />
                <Link href={productHref} className="btn btn-ghost">
                  {isEn ? "Full Product Sheet" : "Ver ficha técnica"}
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="card card-static group p-5 open:shadow-lg"
                  data-reveal
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxbluedeep transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 15. Banner CTA Final 3D */}
        <section className="wrap pb-6">
          <div className="relative isolate overflow-hidden rounded-[36px] bg-gradient-to-br from-fxblue via-[#0a4f7a] to-prune px-6 py-14 text-white sm:px-14 sm:py-20">
            <Image
              src={ambient("home-hero-ambiente", product.images.lifestyle)}
              alt=""
              fill
              sizes="1200px"
              className="-z-[2] object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="hero-grid opacity-60" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-drinklight/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-fxlime/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div className="text-center lg:text-left">
                <SplitHeading
                  text={
                    isEn
                      ? "Your daily glass of Flora Liv,"
                      : "Tu vaso de Flora Liv,"
                  }
                  accent={{
                    text: isEn
                      ? "authentic at official catalog price"
                      : "original y al precio oficial de catálogo",
                    className: "text-fxlime",
                  }}
                  className="text-4xl font-extrabold sm:text-5xl"
                />
                <p className="mt-4 text-lg text-white/85">
                  {isEn
                    ? "28 sticks × 5 g with 10 billion live probiotic cultures + prebiotic chicory inulin. Direct shipping from the official FuXion store in the USA, Peru, Colombia, Mexico, Ecuador, and Guatemala."
                    : "28 sticks × 5 g con 10 mil millones de cultivos probióticos + inulina prebiótica. Compra directa en la tienda oficial FuXion en Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala."}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <BuyLink
                    source="home-final"
                    className="btn btn-lime shine text-base"
                    magnetic
                  >
                    {isEn ? "Buy Flora Liv Now →" : "Comprar Flora Liv ahora →"}
                  </BuyLink>
                  <Link
                    href={productHref}
                    className="btn btn-glass"
                    data-magnetic
                  >
                    {isEn ? "View Product Sheet" : "Ver ficha del producto"}
                  </Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[340px]">
                <div className="absolute inset-[12%] rounded-full bg-white/20 blur-3xl" />
                <Image
                  src={product.images.hero400}
                  alt="Flora Liv de FuXion: 28 sticks con vaso frío preparado"
                  width={400}
                  height={390}
                  sizes="340px"
                  className="float-y relative h-auto w-full rounded-3xl drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
      <ClientEffects stickySource="home-sticky" locale={locale} />
    </>
  );
}
