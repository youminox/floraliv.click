"use client";

import { useEffect, useRef } from "react";

const STEPS_ES = [
  {
    n: "01",
    t: "180 ml de agua fría o al tiempo",
    d: "Un vaso de agua fresca (nunca hirviendo). La temperatura baja o ambiental protege los 10 mil millones de cultivos probióticos vivos.",
  },
  {
    n: "02",
    t: "1 stick de 5 g de Flora Liv",
    d: "Vierte todo el contenido: pulpa de granadilla liofilizada, aguaymanto, fibra prebiótica de inulina de achicoria, hierro, zinc y probióticos.",
  },
  {
    n: "03",
    t: "Revuelve o agita y tómalo al instante",
    d: "Mezcla hasta que el polvo dorado se disuelva por completo y consúmelo recién preparado, en ayunas o antes de dormir.",
  },
];

const STEPS_EN = [
  {
    n: "01",
    t: "180 ml (6 oz) of cold or room-temp water",
    d: "One glass of cool water (never boiling). Cool or room temperature preserves the viability of the 10 billion live probiotic cultures.",
  },
  {
    n: "02",
    t: "1 stick (5 g) of Flora Liv",
    d: "Pour the entire packet: freeze-dried passion fruit (granadilla), goldenberry, prebiotic chicory inulin fiber, iron, zinc, and probiotics.",
  },
  {
    n: "03",
    t: "Stir or shake and drink immediately",
    d: "Mix until the golden powder dissolves completely and enjoy right away, either fasted in the morning or before bedtime.",
  },
];

/** Escena fijada con GSAP ScrollTrigger: el vaso se llena con agua fría, cae el polvo dorado de granadilla, se mezcla y brillan las microesferas probióticas. */
export default function ScrollStory({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const STEPS = isEn ? STEPS_EN : STEPS_ES;
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;
    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        if (reduce) {
          gsap.set(q(".water"), { attr: { y: 175, height: 205 } });
          gsap.set(q(".drink"), { opacity: 1 });
          gsap.set(q(".probiotics-g, .night, .moon, .stars"), { opacity: 1 });
          gsap.set(q(".step"), { opacity: 1 });
          gsap.set(q(".bar"), { scaleX: 1 });
          return;
        }
        gsap.set(q(".powder"), { opacity: 0 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=2000",
            scrub: 0.7,
            pin: q(".pin")[0],
            anticipatePin: 1,
          },
        });
        tl.to(q(".step-0"), { opacity: 1, duration: 0.2 }, 0)
          .to(
            q(".step-0 .dot"),
            { backgroundColor: "#0093DD", color: "#fff", duration: 0.2 },
            0
          )
          .to(q(".water"), { attr: { y: 175, height: 205 }, duration: 1 }, 0)
          .to(q(".pour"), { opacity: 1, duration: 0.15 }, 0)
          .to(q(".pour"), { opacity: 0, duration: 0.15 }, 0.9)
          .to(q(".step-0"), { opacity: 0.8, duration: 0.2 }, 1.05)
          .fromTo(
            q(".stick"),
            { opacity: 0, x: 120, y: -80, rotate: -10 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: -38,
              transformOrigin: "50% 50%",
              duration: 0.45,
              ease: "power2.out",
            },
            1
          )
          .to(q(".step-1"), { opacity: 1, duration: 0.2 }, 1)
          .to(
            q(".step-1 .dot"),
            { backgroundColor: "#D97706", color: "#fff", duration: 0.2 },
            1
          )
          .fromTo(
            q(".powder"),
            { y: 0, opacity: 0 },
            {
              y: 160,
              opacity: 1,
              stagger: 0.025,
              duration: 0.5,
              ease: "power1.in",
            },
            1.35
          )
          .to(
            q(".powder"),
            { opacity: 0, duration: 0.15, stagger: 0.025 },
            1.75
          )
          .to(q(".drink"), { opacity: 1, duration: 0.7 }, 1.6)
          .to(q(".stick"), { opacity: 0, y: -60, duration: 0.3 }, 2.1)
          .to(q(".step-1"), { opacity: 0.8, duration: 0.2 }, 2.2)
          .to(q(".step-2"), { opacity: 1, duration: 0.2 }, 2.2)
          .to(
            q(".step-2 .dot"),
            { backgroundColor: "#8CC63F", color: "#1f3105", duration: 0.2 },
            2.2
          )
          .to(q(".swirl"), { opacity: 0.95, duration: 0.2 }, 2.2)
          .to(
            q(".swirl"),
            { rotate: 900, svgOrigin: "200 280", duration: 1 },
            2.2
          )
          .to(q(".swirl"), { opacity: 0, duration: 0.3 }, 3)
          .to(q(".probiotics-g"), { opacity: 1, duration: 0.4 }, 2.75)
          .to(q(".night"), { opacity: 1, duration: 0.6 }, 2.9)
          .fromTo(
            q(".moon"),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            3
          )
          .to(q(".stars"), { opacity: 1, duration: 0.5 }, 3.1)
          .to(q(".done"), { opacity: 1, y: 0, duration: 0.4 }, 3.2)
          .to(q(".bar"), { scaleX: 1, duration: 3.6 }, 0);
      }, el);
    };
    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          init();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="del-stick-a-tu-vaso"
      ref={root}
      className="relative bg-gradient-to-b from-white via-fxsky to-white"
    >
      <div className="pin flex min-h-[100svh] items-center overflow-hidden py-10 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="eyebrow">
              {isEn
                ? "From the Stick to Your Cold Glass"
                : "Del stick a tu vaso de agua fría"}
            </span>
            <h2 className="section-title mt-3">
              {isEn ? "Three steps. " : "Tres pasos. "}
              <span className="text-prune">
                {isEn
                  ? "Always in cold water."
                  : "Siempre en agua fría."}
              </span>
            </h2>
            <div className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded bg-[var(--line)]">
              <div className="bar h-full origin-left scale-x-0 bg-gradient-to-r from-fxblue via-fxlime to-prune" />
            </div>
            <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-5">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`step step-${i} flex gap-4`}
                  style={{ opacity: 0.8 }}
                >
                  <span className="dot grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display font-extrabold text-fxink shadow-md">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold sm:text-xl">
                      {s.t}
                    </p>
                    <p className="text-sm text-[#46545f] sm:text-base">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p
              className="done mt-6 hidden text-sm text-[var(--muted)] sm:block"
              style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              {isEn
                ? "Official label directions: “Dissolve the contents of one stick (5 g) in a glass (180 ml) of cold water and stir well.”"
                : "Modo de empleo según la etiqueta: “Disolver el contenido de un stick (5 g) en un vaso (180 ml) de agua fría, y revolver bien.”"}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[230px] sm:max-w-[340px] lg:max-w-[420px]">
            <svg
              viewBox="0 0 400 440"
              className="relative w-full drop-shadow-[0_30px_50px_rgba(10,40,70,0.25)]"
              role="img"
              aria-label={
                isEn
                  ? "Animation: a glass fills with cold water, a Flora Liv stick pours golden granadilla powder, swirls, and live probiotics glow"
                  : "Animación: un vaso se llena de agua fría, se añade un stick de Flora Liv sabor granadilla, se mezcla y brillan los probióticos vivos"
              }
            >
              <defs>
                <linearGradient id="ss-day" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#bfe6fb" />
                  <stop offset="1" stopColor="#fef9c3" />
                </linearGradient>
                <linearGradient id="ss-night" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#06141f" />
                  <stop offset="0.65" stopColor="#0b1820" />
                  <stop offset="1" stopColor="#451a03" />
                </linearGradient>
                <linearGradient id="ss-drink" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FBBF24" />
                  <stop offset="0.5" stopColor="#F59E0B" />
                  <stop offset="1" stopColor="#D97706" />
                </linearGradient>
                <clipPath id="ss-glass">
                  <path d="M120 155 L280 155 L264 368 Q262 390 238 390 L162 390 Q138 390 136 368 Z" />
                </clipPath>
                <clipPath id="ss-panel">
                  <rect x="0" y="0" width="400" height="440" rx="36" />
                </clipPath>
              </defs>
              <g clipPath="url(#ss-panel)">
                <rect width="400" height="440" fill="url(#ss-day)" />
                <circle cx="330" cy="70" r="26" fill="#FFD166" opacity="0.85" />
                <rect
                  className="night"
                  width="400"
                  height="440"
                  fill="url(#ss-night)"
                  opacity="0"
                />
                <g className="stars" opacity="0" fill="#fff">
                  {[
                    [40, 40, 1.6],
                    [90, 90, 1.1],
                    [150, 30, 1.4],
                    [220, 70, 1],
                    [60, 150, 1.2],
                    [260, 30, 1.5],
                    [370, 150, 1.1],
                    [190, 120, 0.9],
                  ].map(([x, y, r], i) => (
                    <circle key={i} cx={x} cy={y} r={r} />
                  ))}
                </g>
                <g className="moon" opacity="0">
                  <circle cx="320" cy="78" r="26" fill="#fef3c7" />
                  <circle cx="332" cy="70" r="22" fill="#0b1820" />
                </g>

                {/* Base / Coaster */}
                <ellipse
                  cx="200"
                  cy="400"
                  rx="135"
                  ry="16"
                  fill="#ffffff"
                  opacity="0.92"
                />
                <ellipse cx="200" cy="397" rx="95" ry="9" fill="#dbeafe" />

                {/* Cold water stream */}
                <rect
                  className="pour"
                  x="196"
                  y="0"
                  width="8"
                  height="300"
                  rx="4"
                  fill="#7dd3fc"
                  opacity="0"
                />

                {/* Liquid inside tall glass */}
                <g clipPath="url(#ss-glass)">
                  <rect
                    x="110"
                    y="155"
                    width="180"
                    height="240"
                    fill="#ffffff"
                    opacity="0.35"
                  />
                  <rect
                    className="water"
                    x="110"
                    y="390"
                    width="180"
                    height="0"
                    fill="#bae6fd"
                    opacity="0.92"
                  />
                  <rect
                    className="drink"
                    x="110"
                    y="175"
                    width="180"
                    height="220"
                    fill="url(#ss-drink)"
                    opacity="0"
                  />
                  <g className="swirl" opacity="0">
                    <path
                      d="M200 280 m-55 0 a55 20 0 1 0 110 0 a55 20 0 1 0 -110 0"
                      fill="none"
                      stroke="#fde68a"
                      strokeWidth="5"
                      strokeDasharray="38 28"
                      strokeLinecap="round"
                    />
                    <path
                      d="M200 280 m-30 0 a30 11 0 1 0 60 0 a30 11 0 1 0 -60 0"
                      fill="none"
                      stroke="#8CC63F"
                      strokeWidth="4"
                      strokeDasharray="20 16"
                      strokeLinecap="round"
                    />
                  </g>
                  {/* Live probiotic glowing micro-spheres */}
                  <g className="probiotics-g" opacity="0">
                    {[
                      [160, 230, 5, "#8CC63F"],
                      [230, 250, 6, "#fef08a"],
                      [185, 290, 4.5, "#8CC63F"],
                      [220, 325, 5.5, "#ffffff"],
                      [165, 345, 4, "#fef08a"],
                      [205, 215, 5, "#8CC63F"],
                      [242, 295, 4, "#fef08a"],
                    ].map(([cx, cy, r, col], idx) => (
                      <circle
                        key={idx}
                        cx={Number(cx)}
                        cy={Number(cy)}
                        r={Number(r)}
                        fill={String(col)}
                        opacity="0.9"
                      />
                    ))}
                  </g>
                </g>

                {/* Tall Glass Outline */}
                <path
                  d="M120 155 L280 155 L264 368 Q262 390 238 390 L162 390 Q138 390 136 368 Z"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <path
                  d="M120 155 L280 155 L264 368 Q262 390 238 390 L162 390 Q138 390 136 368 Z"
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M134 175 L146 358"
                  stroke="#ffffff"
                  strokeWidth="5"
                  opacity="0.6"
                  strokeLinecap="round"
                />

                {/* Flora Liv Stick */}
                <g className="stick" opacity="0">
                  <g transform="translate(250 42)">
                    <rect
                      x="-72"
                      y="-17"
                      width="144"
                      height="34"
                      rx="6"
                      fill="#ffffff"
                      stroke="#d9e7ef"
                    />
                    <rect
                      x="-72"
                      y="-17"
                      width="26"
                      height="34"
                      rx="6"
                      fill="#D97706"
                    />
                    <rect
                      x="24"
                      y="-17"
                      width="48"
                      height="34"
                      fill="#8CC63F"
                      opacity="0.9"
                    />
                    <text
                      x="-40"
                      y="5"
                      fontFamily="Outfit, sans-serif"
                      fontWeight="800"
                      fontSize="12.5"
                      fill="#B45309"
                    >
                      FLORA LIV
                    </text>
                  </g>
                </g>

                {/* Golden Granadilla & Probiotic Powder Particles */}
                {Array.from({ length: 18 }).map((_, i) => (
                  <circle
                    key={i}
                    className="powder"
                    cx={180 + ((i * 23) % 44)}
                    cy={86 + (i % 5) * 9}
                    r={2.4 + (i % 3)}
                    fill={
                      i % 3 === 0
                        ? "#D97706"
                        : i % 3 === 1
                        ? "#F59E0B"
                        : "#8CC63F"
                    }
                    opacity="0"
                  />
                ))}
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
