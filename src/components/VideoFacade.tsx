"use client";

import Image from "next/image";
import { useState } from "react";

const VIMEO_ID = "250346688";

export default function VideoFacade({
  poster,
  className = "",
  locale = "es",
}: {
  poster: string;
  className?: string;
  locale?: "es" | "en";
}) {
  const [play, setPlay] = useState(false);
  const isEn = locale === "en";
  const title = isEn
    ? "Flora Liv by FuXion – Official Video"
    : "Flora Liv de FuXion – video oficial";

  return (
    <figure className={`not-prose my-8 ${className}`}>
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#0b1820] shadow-2xl">
        {play ? (
          <iframe
            src={`https://player.vimeo.com/video/${VIMEO_ID}?dnt=1&autoplay=1`}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={isEn ? `Play: ${title}` : `Reproducir: ${title}`}
          >
            <Image
              src={poster}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover opacity-80 transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0b1820]/85 via-[#0b1820]/20 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-prune shadow-2xl transition group-hover:scale-110">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />
              <svg
                viewBox="0 0 24 24"
                className="relative ml-1 h-8 w-8"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-fxlime">
                {isEn ? "Official FuXion Video" : "Video oficial de FuXion"}
              </span>
              <span className="mt-1 block font-display text-xl font-extrabold">
                {isEn
                  ? "How Flora Liv Works (10 Billion Probiotics + Prebiotic Fiber)"
                  : "Cómo es Flora Liv (10 Mil Millones de Probióticos + Fibra Prebiótica)"}
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-[var(--muted)]">
        {title}.{" "}
        {isEn
          ? "The Vimeo player loads only on click. If it does not play in your browser, "
          : "El reproductor de Vimeo solo se carga al hacer clic. Si no se reproduce en tu navegador, "}
        <a
          href={`https://vimeo.com/${VIMEO_ID}`}
          target="_blank"
          rel="noopener nofollow"
          className="font-semibold text-fxbluedeep underline"
        >
          {isEn ? "open it on Vimeo" : "ábrelo en Vimeo"}
        </a>
        .
      </figcaption>
    </figure>
  );
}
