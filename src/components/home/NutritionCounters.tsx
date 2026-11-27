"use client";

import { useEffect, useRef, useState } from "react";

export type NutriItem = {
  v: number;
  dec: number;
  u: string;
  l: string;
  pct: number | null;
};

/** Contadores que suben al entrar en pantalla + barras de % VD (cuando la etiqueta lo declara). */
export default function NutritionCounters({
  data,
  locale = "es",
}: {
  data: NutriItem[];
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setT(1));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1600);
          setT(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {data.map((d) => (
        <div key={d.l} className="glass spot spot-dark p-4 sm:p-5">
          <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            {(d.v * t).toFixed(d.dec)}
            <span className="ml-1 text-base font-bold text-white/60">
              {d.u}
            </span>
          </p>
          <p className="mt-1 text-sm text-white/75">{d.l}</p>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
            aria-hidden
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-fxlime to-[#fcd34d]"
              style={{
                width:
                  d.pct == null
                    ? "0%"
                    : `${Math.max(d.pct > 0 ? 4 : 0, Math.min(100, d.pct)) * t}%`,
              }}
            />
          </div>
          <p className="mt-1.5 text-[0.7rem] text-white/55">
            {d.pct == null
              ? isEn
                ? "No % DV declared"
                : "Sin % VD en la etiqueta"
              : `${d.pct}% ${isEn ? "DV*" : "VD*"}`}
          </p>
        </div>
      ))}
    </div>
  );
}
