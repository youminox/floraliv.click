"use client";

import { useCallback, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Escena arrastrable día ↔ noche: cambia el horario (en ayunas o antes de dormir), pero el vaso de 180 ml de agua fría no cambia. */
export default function DayNightSlider({
  locale = "es",
}: {
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const [v, setV] = useState(20);
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const t = v / 100;
  const dusk = clamp(1 - Math.abs(t - 0.5) * 2.4);
  const night = clamp((t - 0.45) / 0.45);
  const stars = clamp((t - 0.62) / 0.3);
  const sunX = 110 + t * 520;
  const sunY = 95 + Math.pow(t, 1.6) * 330;
  const sunO = 1 - clamp((t - 0.55) / 0.2);
  const moonY = 420 - clamp((t - 0.5) / 0.5) * 320;
  const hour = 7 + t * 15;
  const hh = Math.floor(hour);
  const mm = Math.round(((hour - hh) * 60) / 15) * 15;
  const time = `${String(hh + (mm === 60 ? 1 : 0)).padStart(2, "0")}:${String(
    mm === 60 ? 0 : mm
  ).padStart(2, "0")}`;
  const phase = isEn
    ? t < 0.34
      ? "Morning (Fasted)"
      : t < 0.67
      ? "Afternoon"
      : "Night (Before Bed)"
    : t < 0.34
    ? "Mañana (En ayunas)"
    : t < 0.67
    ? "Tarde"
    : "Noche (Antes de dormir)";

  const fromPointer = useCallback((clientX: number) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setV(Math.round(clamp((clientX - r.left) / r.width) * 100));
    setTouched(true);
  }, []);

  return (
    <div className="daynight bg-[#0b1820] shadow-[0_40px_80px_-40px_rgba(11,24,32,0.7)]">
      <div
        ref={scene}
        className="relative aspect-[4/5] cursor-ew-resize select-none sm:aspect-[16/9]"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") e.preventDefault();
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
              fromPointer(e.clientX);
          }
        }}
      >
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="dn-day" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#fef9c3" />
            </linearGradient>
            <linearGradient id="dn-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0369a1" />
              <stop offset="0.55" stopColor="#f59e0b" />
              <stop offset="1" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="dn-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#040d14" />
              <stop offset="0.7" stopColor="#0b1820" />
              <stop offset="1" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id="dn-drink" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FBBF24" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
            <radialGradient id="dn-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fff7d1" />
              <stop offset="0.5" stopColor="#ffd166" />
              <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dn-lamp" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fde68a" stopOpacity="0.5" />
              <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#dn-day)" />
          <rect width="800" height="450" fill="url(#dn-dusk)" opacity={dusk} />
          <rect width="800" height="450" fill="url(#dn-night)" opacity={night} />
          <g opacity={stars} fill="#fff">
            {[
              [60, 40, 1.6],
              [140, 90, 1.1],
              [230, 30, 1.4],
              [320, 70, 1],
              [410, 25, 1.5],
              [500, 85, 1.1],
              [590, 35, 1.3],
              [690, 70, 1],
              [760, 30, 1.4],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} />
            ))}
          </g>
          <g opacity={sunO}>
            <circle cx={sunX} cy={sunY} r="90" fill="url(#dn-sun)" />
            <circle cx={sunX} cy={sunY} r="30" fill="#ffe08a" />
          </g>
          <g
            transform={`translate(640 ${moonY})`}
            opacity={clamp((t - 0.5) / 0.25)}
          >
            <circle r="30" fill="#fdf3d8" />
            <circle
              cx="12"
              cy="-8"
              r="26"
              fill="#0b1820"
              opacity={0.9 * night + 0.1}
            />
          </g>
          <path
            d="M0 330 C120 290 210 300 300 320 C400 280 520 290 620 315 C700 300 760 305 800 310 L800 450 L0 450 Z"
            fill={night > 0.5 ? "#16222c" : "#7dd3fc"}
            opacity="0.85"
          />
          <path
            d="M0 330 C120 290 210 300 300 320 C400 280 520 290 620 315 C700 300 760 305 800 310 L800 450 L0 450 Z"
            fill="#16222c"
            opacity={night}
          />
          {/* Table & Cold Glass of Flora Liv */}
          <circle cx="400" cy="330" r="190" fill="url(#dn-lamp)" opacity={night} />
          <rect
            x="0"
            y="392"
            width="800"
            height="58"
            fill={night > 0.5 ? "#3b2418" : "#c9a27e"}
          />
          <ellipse
            cx="400"
            cy="396"
            rx="90"
            ry="11"
            fill="#ffffff"
            opacity="0.92"
          />
          <path
            d="M342 275 L458 275 L448 378 Q446 392 428 392 L372 392 Q354 392 352 378 Z"
            fill="#ffffff"
            opacity="0.95"
          />
          <path
            d="M348 286 L452 286 L443 374 Q441 386 426 386 L374 386 Q359 386 357 374 Z"
            fill="url(#dn-drink)"
          />
          <ellipse
            cx="400"
            cy="286"
            rx="52"
            ry="6"
            fill="#fde68a"
            opacity="0.85"
          />
          {/* Probiotic glowing dots inside glass */}
          {[
            [375, 320, 4],
            [415, 340, 4.5],
            [390, 360, 3.5],
            [425, 310, 4],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill="#8CC63F"
              opacity="0.9"
            />
          ))}
          {/* Stick beside glass */}
          <g transform="translate(476 386) rotate(-8) scale(0.78)">
            <rect x="0" y="-12" width="114" height="24" rx="5" fill="#ffffff" />
            <rect x="0" y="-12" width="22" height="24" rx="5" fill="#D97706" />
            <rect x="76" y="-12" width="38" height="24" fill="#8CC63F" />
            <text
              x="25"
              y="5"
              fontFamily="Outfit, sans-serif"
              fontWeight="800"
              fontSize="10.5"
              fill="#B45309"
            >
              FLORA LIV
            </text>
          </g>
        </svg>

        <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/30 bg-black/30 px-4 py-2 text-white backdrop-blur-md sm:left-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75">
            {phase}
          </p>
          <p className="font-display text-3xl font-extrabold tabular-nums">
            {time}
          </p>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 max-w-[54%] rounded-2xl border border-white/30 bg-black/30 px-4 py-3 text-right text-white backdrop-blur-md sm:right-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-fxlime">
            {isEn ? "Always Cold Water" : "Siempre en agua fría"}
          </p>
          <p className="font-display text-sm font-bold leading-snug sm:text-lg">
            {isEn
              ? "1 stick (5 g) + 180 ml cold water"
              : "1 stick (5 g) + 180 ml de agua fría"}
          </p>
        </div>

        {!touched && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-fxink shadow-lg sm:bottom-5 sm:px-4 sm:py-2 sm:text-sm">
            {isEn
              ? "← Drag to slide from morning to night →"
              : "← Arrastra para pasar de la mañana a la noche →"}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 bg-[#0b1820] px-5 py-4 text-white sm:px-7">
        <span aria-hidden>☀️</span>
        <label className="sr-only" htmlFor="dn-range">
          {isEn ? "Time of day" : "Hora del día en la escena"}
        </label>
        <input
          id="dn-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setTouched(true);
          }}
          aria-valuetext={`${phase}, ${time}`}
        />
        <span aria-hidden>🌙</span>
      </div>
    </div>
  );
}
