"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CHAT_ENDPOINT_PUBLIC,
  COUNTRY_EVENT,
  COUNTRY_LIST,
  COUNTRY_STORES,
  getStoredCountry,
  getVisitor,
  OPEN_CHAT_EVENT,
  setStoredCountry,
  trackClick,
  type CountryCode,
} from "@/lib/client-constants";

type Msg = {
  id: string;
  role: "user" | "assistant";
  content: string;
  options?: string[];
};

const K_MSG = "fl_chat_messages";
const K_SESS = "fl_chat_session";
const K_TEASER = "fl_teaser";

const QUICK_ES = [
  "¿Cuánto cuesta en mi país?",
  "¿Cómo se prepara en agua fría?",
  "¿Qué probióticos e ingredientes tiene?",
  "¿Diferencia entre Flora Liv y Prunex1?",
];

const QUICK_EN = [
  "What is the price in the US & 6 countries?",
  "How to prepare it in cold water?",
  "What probiotics & ingredients are inside?",
  "Flora Liv vs Prunex1 difference?",
];

let idSeq = 0;
const makeId = (p: string) =>
  `${p}${Date.now().toString(36)}${(idSeq++).toString(36)}`;

function Rich({
  text,
  sessionId,
  country,
}: {
  text: string;
  sessionId: string | null;
  country: CountryCode;
}) {
  return (
    <>
      {text.split("\n").map((line, li) => {
        if (!line.trim()) return <div key={li} className="h-2" />;
        const parts = line.split(
          /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*)/g
        );
        const bullet = /^\s*[-•]\s+/.test(line);
        return (
          <p
            key={li}
            className={`mb-1.5 leading-relaxed last:mb-0 ${bullet ? "pl-3" : ""}`}
          >
            {parts.map((p, i) => {
              const l = p.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
              if (l) {
                const isShop = l[2].startsWith(
                  "https://carlos-lingan.site.fuxion.com"
                );
                return (
                  <a
                    key={i}
                    href={l[2]}
                    target={isShop ? "_blank" : undefined}
                    rel={isShop ? "sponsored noopener" : undefined}
                    onClick={() =>
                      isShop &&
                      trackClick("chat-link", {
                        session_id: sessionId,
                        country,
                        shop_url: l[2],
                      })
                    }
                    className="font-bold text-[#007CBC] underline decoration-[#8CC63F] decoration-2 underline-offset-2"
                  >
                    {l[1]}
                    {isShop ? " ↗" : ""}
                  </a>
                );
              }
              const b = p.match(/^\*\*([^*]+)\*\*$/);
              if (b) return <strong key={i}>{b[1]}</strong>;
              return (
                <span key={i}>
                  {bullet && i === 0 ? p.replace(/^\s*[-•]\s+/, "• ") : p}
                </span>
              );
            })}
          </p>
        );
      })}
    </>
  );
}

export default function ChatWidget() {
  const pathname = usePathname() || "/es/";
  const locale: "es" | "en" = pathname.startsWith("/en") ? "en" : "es";
  const isEn = locale === "en";

  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [country, setCountry] = useState<CountryCode>(isEn ? "US" : "PE");
  const [welcome, setWelcome] = useState(
    isEn
      ? "Hi! 👋 I am the Flora Liv FuXion AI Advisor (fast mini model). Ask me about official prices in the US, Peru, Colombia, Mexico, Ecuador or Guatemala, how to mix it in cold water, or its 10 billion live probiotics."
      : "¡Hola! 👋 Soy el asesor virtual de Flora Liv (FuXion). Pregúntame por el precio oficial en tu país (Perú, Colombia, EE. UU., México, Ecuador o Guatemala), cómo prepararlo en agua fría o sus 10 mil millones de probióticos."
  );
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    setCountry(getStoredCountry(locale));
    const onCountry = (e: Event) => {
      const next = (e as CustomEvent<CountryCode>).detail;
      if (next && next in COUNTRY_STORES) setCountry(next);
    };
    window.addEventListener(COUNTRY_EVENT, onCountry);

    const restore = requestAnimationFrame(() => {
      try {
        const m = localStorage.getItem(K_MSG);
        const s = localStorage.getItem(K_SESS);
        if (m) setMsgs(JSON.parse(m));
        if (s) setSessionId(s);
      } catch {
        /* noop */
      }
    });
    let t: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(K_TEASER)) {
        t = setTimeout(() => {
          setTeaser(true);
          sessionStorage.setItem(K_TEASER, "1");
          t2 = setTimeout(() => setTeaser(false), 8000);
        }, 10000);
      }
    } catch {
      /* noop */
    }
    const openEv = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, openEv);
    return () => {
      window.removeEventListener(COUNTRY_EVENT, onCountry);
      cancelAnimationFrame(restore);
      if (t) clearTimeout(t);
      if (t2) clearTimeout(t2);
      window.removeEventListener(OPEN_CHAT_EVENT, openEv);
    };
  }, [locale]);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch(CHAT_ENDPOINT_PUBLIC)
      .then((r) => r.json())
      .then((c) => {
        if (c.is_enabled === false) setEnabled(false);
        if (c.welcome_message && !isEn) setWelcome(c.welcome_message);
      })
      .catch(() => {});
  }, [open, isEn]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading, open]);

  const persist = (m: Msg[], s: string | null) => {
    setMsgs(m);
    if (s) setSessionId(s);
    try {
      localStorage.setItem(K_MSG, JSON.stringify(m.slice(-30)));
      if (s) localStorage.setItem(K_SESS, s);
    } catch {
      /* noop */
    }
  };

  const store = COUNTRY_STORES[country] || COUNTRY_STORES.PE;

  const send = async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;
    setInput("");
    const withUser: Msg[] = [
      ...msgs,
      { id: makeId("u"), role: "user", content: t },
    ];
    persist(withUser, sessionId);
    setLoading(true);
    try {
      const r = await fetch(CHAT_ENDPOINT_PUBLIC, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          mode: "chat",
          locale,
          country,
          message: t,
          session_id: sessionId,
          visitor_id: getVisitor(),
          page_url: location.href,
          history: withUser
            .slice(-9, -1)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const d = await r.json();
      persist(
        [
          ...withUser,
          {
            id: makeId("a"),
            role: "assistant",
            content: d.reply,
            options: d.suggested_options || [],
          },
        ],
        d.session_id || sessionId
      );
    } catch {
      persist(
        [
          ...withUser,
          {
            id: makeId("e"),
            role: "assistant",
            content: isEn
              ? `There was a brief connection delay. You can order Flora Liv directly at the [Official FuXion Store](${store.shopUrl}).`
              : `Hubo una demora en la conexión. Puedes comprar Flora Liv en la [Tienda Oficial FuXion](${store.shopUrl}).`,
            options: [isEn ? "Try again" : "Intentar de nuevo"],
          },
        ],
        sessionId
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMsgs([]);
    setSessionId(null);
    try {
      localStorage.removeItem(K_MSG);
      localStorage.removeItem(K_SESS);
    } catch {
      /* noop */
    }
  };

  if (!enabled) return null;
  const last = msgs[msgs.length - 1];
  const quickList = isEn ? QUICK_EN : QUICK_ES;

  return (
    <div className="fixed bottom-[92px] right-4 z-50 flex flex-col items-end md:bottom-6 md:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={isEn ? "Flora Liv AI Advisor" : "Asesor virtual Flora Liv"}
          className="mb-3 flex h-[600px] max-h-[80vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#D7E4EC] bg-white shadow-2xl sm:w-[410px]"
        >
          <div
            className="flex shrink-0 items-center justify-between gap-3 px-4 py-3.5 text-white"
            style={{
              background: "linear-gradient(135deg,#0093DD 0%,#0B1820 55%,#B45309 100%)",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-xl"
                aria-hidden
              >
                🧬
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b1820] bg-[#8CC63F]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-display text-[15px] font-extrabold leading-tight">
                    {isEn ? "Flora Liv AI Advisor" : "Asesor IA Flora Liv"}
                  </p>
                  <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#EFFBC4] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#142600]">
                    {isEn ? "Online · Mini" : "En línea · Mini"}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-white/80">
                  {store.flag} {isEn ? store.nameEn : store.name} ·{" "}
                  {store.formattedPrice}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {msgs.length > 0 && (
                <button
                  onClick={reset}
                  className="rounded-full px-2 py-1 text-xs text-white/85 hover:bg-white/15"
                  aria-label={isEn ? "Reset chat" : "Nueva conversación"}
                >
                  {isEn ? "Reset" : "Reiniciar"}
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15"
                aria-label={isEn ? "Close chat" : "Cerrar chat"}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Country Pills Bar inside Chat */}
          <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[#E3EEF4] bg-white px-3 py-1.5 text-[11px]">
            <span className="font-semibold text-[var(--muted)] mr-1">
              {isEn ? "Country:" : "País:"}
            </span>
            {COUNTRY_LIST.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setStoredCountry(c.code)}
                className={`shrink-0 rounded-full px-2 py-0.5 font-bold transition ${
                  country === c.code
                    ? "bg-fxblue text-white"
                    : "bg-fxsky text-fxink hover:bg-fxblue/15"
                }`}
              >
                {c.flag} {c.code}
              </button>
            ))}
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#F6FAFC] p-4 text-[14px] text-[#12232E]"
            data-lenis-prevent
          >
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-[#E3EEF4] bg-white px-3.5 py-2.5 shadow-sm">
              <Rich text={welcome} sessionId={sessionId} country={country} />
            </div>

            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {quickList.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-[#0093DD]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#007CBC] hover:bg-[#EDF7FD]"
                  >
                    {q}
                  </button>
                ))}
                <a
                  href={store.shopUrl}
                  target="_blank"
                  rel="sponsored noopener"
                  onClick={() =>
                    trackClick("chat-chip", {
                      session_id: sessionId,
                      country,
                      shop_url: store.shopUrl,
                    })
                  }
                  className="rounded-full border border-[#8CC63F] bg-[#EFFBC4] px-3 py-1.5 text-xs font-bold text-[#2c4a0b] hover:bg-[#e3f5a8]"
                >
                  {store.flag}{" "}
                  {isEn
                    ? `Buy Flora Liv (${store.formattedPrice}) ↗`
                    : `Comprar Flora Liv (${store.formattedPrice}) ↗`}
                </a>
              </div>
            )}

            {msgs.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                    m.role === "user"
                      ? "rounded-tr-sm bg-[#0093DD] text-white"
                      : "rounded-tl-sm border border-[#E3EEF4] bg-white"
                  }`}
                >
                  {m.role === "user" ? (
                    m.content
                  ) : (
                    <Rich
                      text={m.content}
                      sessionId={sessionId}
                      country={country}
                    />
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-1 px-2" aria-label="Typing">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-bounce rounded-full bg-[#8CC63F]"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            )}

            {!loading &&
              last?.role === "assistant" &&
              last.options &&
              last.options.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {last.options.map((o) => (
                    <button
                      key={o}
                      onClick={() => send(o)}
                      className="rounded-full border border-[#0093DD]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#007CBC] hover:bg-[#EDF7FD]"
                    >
                      {o}
                    </button>
                  ))}
                </div>
              )}
            <div ref={end} />
          </div>

          <a
            href={store.shopUrl}
            target="_blank"
            rel="sponsored noopener"
            onClick={() =>
              trackClick("chat-banner", {
                session_id: sessionId,
                country,
                shop_url: store.shopUrl,
              })
            }
            className="shrink-0 bg-[#EFFBC4] px-4 py-2 text-center text-xs font-bold text-[#2c4a0b] hover:bg-[#e3f5a8]"
          >
            🛒{" "}
            {isEn
              ? `Buy Flora Liv in ${store.flag} ${store.nameEn} · ${store.formattedPrice}`
              : `Comprar Flora Liv en ${store.flag} ${store.name} · ${store.formattedPrice}`}
          </a>

          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              send(input);
            }}
            className="flex shrink-0 gap-2 border-t border-[#E3EEF4] bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isEn ? "Ask about Flora Liv…" : "Escribe tu pregunta sobre Flora Liv…"
              }
              maxLength={500}
              className="min-w-0 flex-1 rounded-full border border-[#D7E4EC] px-4 py-2.5 text-sm outline-none focus:border-[#0093DD]"
              aria-label={isEn ? "Your message" : "Tu mensaje"}
            />
            <button
              disabled={loading || !input.trim()}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0093DD] text-white disabled:opacity-40"
              aria-label={isEn ? "Send" : "Enviar"}
            >
              ➤
            </button>
          </form>
          <p className="shrink-0 bg-white px-4 pb-2 text-center text-[10px] text-[#5A6B78]">
            {isEn
              ? "Informational guide. Does not replace medical consultation."
              : "Información orientativa según la etiqueta oficial. No reemplaza la consulta médica."}
          </p>
        </div>
      )}

      {!open && teaser && (
        <button
          onClick={() => setOpen(true)}
          className="mb-3 max-w-[250px] rounded-2xl rounded-br-sm border border-[#D7E4EC] bg-white px-4 py-3 text-left text-sm shadow-xl"
        >
          <span className="font-bold text-[#12232E]">
            {isEn ? "Questions about Flora Liv?" : "¿Dudas sobre Flora Liv?"}
          </span>
          <span className="block text-[#5A6B78]">
            {isEn
              ? `Check ${store.flag} price (${store.formattedPrice}) or cold-water prep.`
              : `Consulta el precio en ${store.flag} (${store.formattedPrice}) o cómo tomarlo.`}
          </span>
        </button>
      )}

      <button
        onClick={() => {
          setOpen((o) => !o);
          setTeaser(false);
        }}
        className="relative grid h-14 w-14 place-items-center rounded-full text-2xl text-white shadow-[0_14px_30px_-10px_rgba(217,119,6,0.8)] transition hover:scale-105"
        style={{ background: "linear-gradient(135deg,#0093DD,#B45309)" }}
        aria-label={
          open
            ? isEn
              ? "Close advisor"
              : "Cerrar asesor"
            : isEn
            ? "Open AI advisor"
            : "Abrir asesor virtual"
        }
      >
        {open ? "✕" : "💬"}
        {!open && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#0093DD]/40" />
        )}
      </button>
    </div>
  );
}
