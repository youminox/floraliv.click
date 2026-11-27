"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CHAT_ENDPOINT_PUBLIC, COUNTRY_LIST } from "@/lib/client-constants";

export default function ReviewForm({
  compact = false,
  locale = "es",
}: {
  compact?: boolean;
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");
  const [rating, setRating] = useState(5);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const r = await fetch(CHAT_ENDPOINT_PUBLIC, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          mode: "submit_review",
          name: f.get("name"),
          city: f.get("city"),
          country: f.get("country"),
          email: f.get("email"),
          order_reference: f.get("order"),
          comment: f.get("comment"),
          rating,
          consent: f.get("consent") === "on",
          website: f.get("website"),
          page_url: location.href,
        }),
      });
      const d = await r.json();
      if (d.ok) setState("ok");
      else {
        setErr(d.error || (isEn ? "Could not submit." : "No se pudo enviar."));
        setState("error");
      }
    } catch {
      setErr(
        isEn
          ? "Could not send review. Please try again."
          : "No se pudo enviar. Intenta de nuevo."
      );
      setState("error");
    }
  };

  if (state === "ok")
    return (
      <div
        id="deja-tu-opinion"
        className="not-prose mt-12 rounded-3xl border border-fxlime/50 bg-fxcream/50 p-8 text-center"
      >
        <p className="font-display text-2xl font-extrabold">
          {isEn ? "Thank you for your review!" : "¡Gracias por tu opinión!"}
        </p>
        <p className="mt-2 text-[var(--muted)]">
          {isEn
            ? "We will review it and publish it with your name and city once moderated."
            : "La revisaremos y, si podemos verificar la compra, la publicaremos con tu nombre y ciudad."}
        </p>
      </div>
    );

  const form = (
    <section
      id="deja-tu-opinion"
      className="not-prose mt-12 rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8"
    >
      <h2 className="font-display text-3xl font-extrabold">
        {isEn
          ? "Already tried Flora Liv? Share your experience"
          : "¿Ya probaste Flora Liv? Cuéntanos tu experiencia"}
      </h2>
      <p className="mt-2 text-[var(--muted)]">
        {isEn
          ? "We only publish reviews from real customers with their consent after moderation. Please do not include sensitive medical diagnoses."
          : "Solo publicamos opiniones de clientes reales, con su consentimiento y tras moderación. Por favor, no incluyas datos de salud sensibles ni diagnósticos médicos."}
      </p>
      <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <input
          name="website"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
        />
        <label className="grid gap-1 text-sm font-semibold">
          {isEn ? "Full name*" : "Nombre y apellido*"}
          <input
            name="name"
            required
            maxLength={80}
            className="rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-fxblue"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1 text-sm font-semibold">
            {isEn ? "Country" : "País"}
            <select
              name="country"
              defaultValue={isEn ? "US" : "PE"}
              className="rounded-xl border border-[var(--line)] px-3 py-3 font-normal outline-none focus:border-fxblue"
            >
              {COUNTRY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {isEn ? c.nameEn : c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            {isEn ? "City" : "Ciudad"}
            <input
              name="city"
              maxLength={80}
              placeholder={isEn ? "e.g. Miami, Lima" : "Ej. Lima, Bogotá"}
              className="rounded-xl border border-[var(--line)] px-3 py-3 font-normal outline-none focus:border-fxblue"
            />
          </label>
        </div>
        <label className="grid gap-1 text-sm font-semibold">
          {isEn ? "Email (not published)" : "Correo (no se publica)"}
          <input
            name="email"
            type="email"
            maxLength={120}
            className="rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-fxblue"
          />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          {isEn ? "FuXion Order # (to verify purchase)" : "N.º de pedido FuXion (para verificar)"}
          <input
            name="order"
            maxLength={80}
            className="rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-fxblue"
          />
        </label>
        <div className="sm:col-span-2">
          <p className="text-sm font-semibold">
            {isEn ? "Your rating" : "Tu valoración"}
          </p>
          <div className="mt-1 flex gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                role="radio"
                aria-checked={rating === n}
                onClick={() => setRating(n)}
                className={`text-3xl transition ${
                  n <= rating ? "text-amber-400" : "text-slate-300"
                }`}
                aria-label={`${n} / 5`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <label className="grid gap-1 text-sm font-semibold sm:col-span-2">
          {isEn ? "Your experience*" : "Tu experiencia*"}
          <textarea
            name="comment"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            placeholder={
              isEn
                ? "How do you prepare it in cold water, how did you like the passion fruit flavor, and how was your delivery?"
                : "¿Cómo lo preparas en agua fría, qué te pareció el sabor a granadilla y cómo fue tu experiencia de compra?"
            }
            className="rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-fxblue"
          />
        </label>
        <label className="flex items-start gap-3 text-sm sm:col-span-2">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 h-4 w-4 accent-[#0093DD]"
          />
          <span>
            {isEn ? (
              <>
                I authorize publishing my review with my name and city on floraliv.click in
                accordance with the{" "}
                <Link
                  href={`/${locale}/politica-de-privacidad/`}
                  className="text-fxblue underline"
                >
                  Privacy Policy
                </Link>
                .
              </>
            ) : (
              <>
                Autorizo publicar mi comentario con mi nombre y ciudad en floraliv.click, conforme a
                la{" "}
                <Link
                  href={`/${locale}/politica-de-privacidad/`}
                  className="text-fxblue underline"
                >
                  política de privacidad
                </Link>
                .
              </>
            )}
          </span>
        </label>
        {state === "error" && (
          <p className="text-sm text-rose-600 sm:col-span-2">{err}</p>
        )}
        <button
          disabled={state === "sending"}
          className="btn btn-buy sm:col-span-2 disabled:opacity-60"
        >
          {state === "sending"
            ? isEn
              ? "Sending…"
              : "Enviando…"
            : isEn
            ? "Submit my review"
            : "Enviar mi opinión"}
        </button>
      </form>
    </section>
  );

  if (!compact) return form;
  return (
    <details className="not-prose card card-static mt-12 p-5">
      <summary className="cursor-pointer list-none font-display text-lg font-bold text-fxink">
        ✍️{" "}
        {isEn
          ? "Bought Flora Liv? Leave a verified review"
          : "¿Compraste Flora Liv? Deja tu opinión (moderada)"}{" "}
        <span className="text-fxbluedeep">→</span>
      </summary>
      {form}
    </details>
  );
}
