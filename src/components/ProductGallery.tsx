"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
  w: number;
  h: number;
  contain?: boolean;
  key?: string;
};

export default function ProductGallery({
  images,
  locale = "es",
}: {
  images: GalleryImage[];
  locale?: "es" | "en";
}) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const cur = images[i] || images[0];
  const isEn = locale === "en";

  useEffect(() => {
    const on = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      const idx = images.findIndex((im) => im.key === key);
      if (idx >= 0) {
        setI(idx);
        setZoom(false);
      }
    };
    window.addEventListener("fl:presentation", on);
    return () => window.removeEventListener("fl:presentation", on);
  }, [images]);

  const move = (e: React.PointerEvent) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div>
      <div
        ref={frame}
        className={`zoom-frame relative aspect-square overflow-hidden rounded-3xl border border-[var(--line)] bg-white ${
          zoom ? "zoomed" : ""
        }`}
        onPointerMove={move}
        onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setZoom(false)}
        onClick={(e) => {
          move(e as unknown as React.PointerEvent);
          setZoom((z) => !z);
        }}
        role="img"
        aria-label={`${cur.alt}. ${
          isEn ? "Tap or hover to zoom." : "Toca o pasa el cursor para ampliar."
        }`}
      >
        <Image
          key={cur.src}
          src={cur.src}
          alt={cur.alt}
          fill
          priority={i === 0}
          fetchPriority={i === 0 ? "high" : undefined}
          sizes="(max-width:640px) 92vw, (max-width:1024px) 70vw, 560px"
          className={cur.contain ? "object-contain p-4" : "object-cover"}
          style={{ animation: "wordup .4s ease both" }}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--muted)] shadow">
          🔍 {zoom ? (isEn ? "Zoomed" : "Ampliado") : isEn ? "Zoom" : "Ampliar"}
        </span>
      </div>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
        {images.map((im, k) => (
          <button
            key={im.src + k}
            type="button"
            onClick={() => {
              setI(k);
              setZoom(false);
            }}
            className={`relative aspect-square w-[72px] shrink-0 overflow-hidden rounded-xl border-2 bg-white sm:w-[84px] ${
              k === i ? "border-fxblue" : "border-[var(--line)]"
            }`}
            aria-label={`${isEn ? "View image" : "Ver imagen"} ${k + 1}: ${im.alt}`}
            aria-pressed={k === i}
          >
            <Image
              src={im.src}
              alt=""
              fill
              sizes="84px"
              className={im.contain ? "object-contain p-1" : "object-cover"}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
