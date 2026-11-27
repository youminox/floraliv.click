"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import BuyLink from "../BuyLink";
import {
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  setStoredCountry,
  type CountryCode,
} from "@/lib/client-constants";

/** Partículas en canvas (granadilla dorada / aguaymanto ámbar / lima probiótico / azul agua fría) repelidas por el puntero. */
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let running = false;
    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const COLORS = [
      "245,158,11",
      "217,119,6",
      "140,198,63",
      "92,200,255",
      "0,147,221",
      "251,191,36",
    ];
    const N = w < 700 ? 45 : 110;
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.5 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.05,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: Math.random() * 0.55 + 0.25,
    }));
    let mx = -999,
      my = -999;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const dx = p.x - mx,
          dy = p.y - my,
          d2 = dx * dx + dy * dy;
        if (d2 < 16000) {
          const f = (16000 - d2) / 16000;
          p.vx += (dx / 4000) * f;
          p.vy += (dy / 4000) * f;
        }
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 - 0.006;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) =>
      e.isIntersecting ? play() : pause()
    );
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ric =
      (window as any).requestIdleCallback ||
      ((f: () => void) => setTimeout(f, 300));
    ric(() => io.observe(c));
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      pause();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-[1] h-full w-full"
      aria-hidden
    />
  );
}

export default function Hero({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const card = useRef<HTMLDivElement>(null);
  const [country, setCountry] = useState<CountryCode>(isEn ? "US" : "PE");

  useEffect(() => {
    setCountry(getStoredCountry(locale));
    const onCountry = (e: Event) => {
      const next = (e as CustomEvent<CountryCode>).detail;
      if (next && next in COUNTRY_STORES) setCountry(next);
    };
    window.addEventListener(COUNTRY_EVENT, onCountry);
    return () => window.removeEventListener(COUNTRY_EVENT, onCountry);
  }, [locale]);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg)`;
      if (Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01)
        raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * 22;
      ty = -(e.clientY / window.innerHeight - 0.5) * 16;
      kick();
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-16, Math.min(16, e.gamma / 2));
      ty = Math.max(-12, Math.min(12, (e.beta - 45) / 3));
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onOrient, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, []);

  const store = COUNTRY_STORES[country] || COUNTRY_STORES.PE;
  const words = ["Flora", "Liv", "FuXion"];
  const subWords = isEn
    ? ["10", "billion", "probiotics", "+", "chicory", "inulin,"]
    : ["10", "mil", "millones", "de", "probióticos", "+", "inulina,"];

  return (
    <section className="hero min-h-[100svh] pt-[68px]">
      <div className="hero-aurora" />
      <div className="hero-grid" />
      <Particles />
      <div className="wrap grid min-h-[calc(100svh-68px)] items-center gap-8 py-12 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:py-0">
        <div className="relative z-10">
          <span className="chip">
            <span className="h-2 w-2 animate-pulse rounded-full bg-fxlime" />{" "}
            {isEn
              ? "FuXion Symbiotic Drink · 10×10⁹ CFU Probiotics + Granadilla & Goldenberry"
              : "Bebida Simbiótica FuXion · 10×10⁹ UFC Probióticos + Granadilla y Aguaymanto"}
          </span>

          <h1 className="hero-title mt-6">
            <span className="block">
              {words.map((w, i) => (
                <span key={w}>
                  <span
                    className="hw"
                    style={{
                      animationDelay: `${0.08 + i * 0.12}s, ${-i * 1.2}s`,
                    }}
                  >
                    {w}
                  </span>
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </span>{" "}
            <span className="mt-4 block text-[0.38em] font-bold leading-[1.22] tracking-[-0.02em] text-white/90">
              {subWords.map((w, i) => (
                <Fragment key={w + i}>
                  <span className="reveal-word">
                    <span style={{ animationDelay: `${0.42 + i * 0.06}s` }}>
                      {w}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
              <span className="reveal-word">
                <span
                  style={{ animationDelay: "0.8s" }}
                  className="text-[#fcd34d]"
                >
                  {isEn
                    ? "explained by its official label"
                    : "explicados según su etiqueta"}
                </span>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            {isEn ? (
              <>
                Functional powder blend with{" "}
                <strong className="text-white">
                  10 billion live probiotic cultures (L. casei, L. acidophilus, B. bifidum),
                  prebiotic chicory inulin fiber, freeze-dried passion fruit (granadilla),
                  goldenberry (aguaymanto), iron, and zinc
                </strong>
                . Dissolve 1 stick (5 g) in 180 ml of cold water.
              </>
            ) : (
              <>
                Bebida instantánea en polvo con{" "}
                <strong className="text-white">
                  10 mil millones de cultivos probióticos vivos (L. casei, L. acidophilus, B.
                  bifidum), fibra prebiótica de inulina de achicoria, pulpa de granadilla,
                  aguaymanto, hierro y zinc
                </strong>
                . Según la etiqueta: 1 stick de 5 g en 180 ml de agua fría.
              </>
            )}
          </p>

          {/* Selector rápido de los 6 países en el Hero */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-fxlime">
              {isEn
                ? "Select your country for official store & local currency:"
                : "Elige tu país para ver precio oficial y tienda local:"}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {COUNTRY_LIST.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setStoredCountry(c.code)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    country === c.code
                      ? "bg-fxlime text-[#1f3105] shadow-lg scale-105"
                      : "border border-white/20 bg-white/10 text-white/85 hover:bg-white/20"
                  }`}
                >
                  {c.flag} {isEn ? c.nameEn : c.name} · {c.formattedPrice}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <BuyLink
              source="hero"
              country={store.code}
              href={store.shopUrl}
              className="btn btn-lime shine text-base"
              magnetic
            >
              {isEn
                ? `Buy at Official ${store.flag} Store · ${store.formattedPrice}`
                : `Comprar en tienda oficial ${store.flag} · ${store.formattedPrice}`}
            </BuyLink>
            <Link
              href={`/${locale}/como-preparar-flora-liv/`}
              className="btn btn-glass"
              data-magnetic
            >
              {isEn ? "How to prepare in cold water →" : "Cómo se prepara en agua fría →"}
            </Link>
          </div>

          <ul
            className="mt-9 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-3"
            aria-label={
              isEn ? "Nutrition facts per serving" : "Datos por porción según la etiqueta"
            }
          >
            {[
              ["10×10⁹", "UFC", isEn ? "live probiotics" : "probióticos vivos"],
              ["1.9 g", "", isEn ? "prebiotic inulin" : "fibra prebiótica"],
              ["0 g", "", isEn ? "added sugars" : "azúcares añadidos"],
            ].map(([v, u, l], i) => (
              <li
                key={l}
                className="glass px-3 py-3 sm:px-4"
                style={{
                  animation: `fadeup .8s ${0.85 + i * 0.1}s cubic-bezier(.2,.8,.2,1) both`,
                }}
              >
                <p className="font-display text-xl font-extrabold text-white sm:text-2xl">
                  {v}
                  {u && (
                    <span className="ml-1 text-xs font-bold text-fxlime">
                      {u}
                    </span>
                  )}
                </p>
                <p className="text-[0.72rem] leading-tight text-white/75 sm:text-xs">
                  {l}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="tilt-stage relative z-10 mx-auto w-full max-w-[560px]">
          <div ref={card} className="tilt-card relative">
            <div className="tilt-glow" />
            <div className="halo-ring" />
            <div className="relative" style={{ transform: "translateZ(50px)" }}>
              <div className="float-y">
                <Image
                  src="/img/producto/flora-liv-fuxion-bodegon-principal.webp"
                  alt="Flora Liv de FuXion: empaque de 28 sticks sabor granadilla con vaso frío preparado y cultivos probióticos"
                  width={660}
                  height={660}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 70vw, 540px"
                  className="mx-auto h-auto w-full max-w-[470px] rounded-3xl drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
                />
              </div>
            </div>

            <div
              className="price-badge right-0 top-0 sm:right-2 sm:top-4"
              aria-label={`Official price ${store.formattedPrice}, ${store.perStick} per stick`}
            >
              <svg viewBox="0 0 128 128" aria-hidden>
                <defs>
                  <path
                    id="pb-circle"
                    d="M64,64 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
                  />
                </defs>
                <text
                  fontSize="8.8"
                  fontWeight="700"
                  fill="#1d2f06"
                  fontFamily="Outfit, sans-serif"
                >
                  <textPath
                    href="#pb-circle"
                    textLength="306"
                    lengthAdjust="spacing"
                  >
                    {isEn
                      ? "OFFICIAL STORE · 28 STICKS · 6 COUNTRIES ·"
                      : "TIENDA OFICIAL · 28 STICKS · 6 PAÍSES ·"}
                  </textPath>
                </text>
              </svg>
              <div className="relative px-2">
                <p className="font-display text-[1.25rem] font-extrabold leading-none">
                  {store.shortPrice}
                </p>
                <p className="mt-0.5 text-[0.58rem] font-bold">
                  {store.flag} {store.perStick}/u
                </p>
              </div>
            </div>

            <div
              className="absolute -left-1 bottom-6 hidden rounded-2xl border border-white/15 bg-[#0b1820]/85 px-4 py-3 shadow-xl backdrop-blur sm:block"
              style={{ transform: "translateZ(80px)" }}
            >
              <p className="text-[0.68rem] uppercase tracking-wider text-white/60">
                {isEn ? "Cold Water Prep" : "Agua fría o al tiempo"}
              </p>
              <p className="font-display font-bold">
                28 sticks × 5 g · 180 ml
              </p>
            </div>

            <div
              className="absolute bottom-[38%] right-[-4px] hidden rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur md:block"
              style={{ transform: "translateZ(120px)" }}
            >
              🌿 Clean Label · Sin Gluten · 19 kcal
            </div>
          </div>
        </div>
      </div>

      <a
        href="#que-es"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/50 lg:flex"
        aria-label="Scroll down"
      >
        <span className="h-10 w-6 rounded-full border border-white/30 p-1">
          <span className="block h-2 w-full animate-bounce rounded-full bg-fxlime" />
        </span>
      </a>
    </section>
  );
}
