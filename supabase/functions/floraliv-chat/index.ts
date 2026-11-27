import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const COUNTRY_STORES: Record<string, {
  code: string;
  name: string;
  flag: string;
  currency: string;
  price: string;
  perStick: string;
  presentation: string;
  sku: string;
  url: string;
  altUrl?: string;
  altPresentation?: string;
}> = {
  PE: {
    code: "PE",
    name: "Perú",
    flag: "🇵🇪",
    currency: "PEN",
    price: "S/ 154.00",
    perStick: "S/ 5.50",
    presentation: "Doypack 28 sticks × 5 g (140 g)",
    sku: "142953",
    url: "https://carlos-lingan.site.fuxion.com/producto/flora-liv/",
  },
  CO: {
    code: "CO",
    name: "Colombia",
    flag: "🇨🇴",
    currency: "COP",
    price: "$ 165.700",
    perStick: "$ 5.918",
    presentation: "Caja 28 sobres × 5 g (SKU 147559)",
    sku: "147559",
    url: "https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/",
    altUrl: "https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/",
    altPresentation: "Caja Semanal 7 sobres × 5 g ($ 46.400 COP, SKU 149132)",
  },
  US: {
    code: "US",
    name: "Estados Unidos (USA)",
    flag: "🇺🇸",
    currency: "USD",
    price: "$ 53.00",
    perStick: "$ 1.89",
    presentation: "Box 28 sticks × 5 g (SKU 147373)",
    sku: "147373",
    url: "https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/",
  },
  MX: {
    code: "MX",
    name: "México",
    flag: "🇲🇽",
    currency: "MXN",
    price: "$ 950.00",
    perStick: "$ 33.93",
    presentation: "Caja 28 sticks × 5 g (SKU 143870)",
    sku: "143870",
    url: "https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/",
  },
  EC: {
    code: "EC",
    name: "Ecuador",
    flag: "🇪🇨",
    currency: "USD",
    price: "$ 51.30",
    perStick: "$ 1.83",
    presentation: "Doypack 28 sticks × 5 g (SKU 147566)",
    sku: "147566",
    url: "https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/",
  },
  GT: {
    code: "GT",
    name: "Guatemala",
    flag: "🇬🇹",
    currency: "GTQ",
    price: "Q 375.00",
    perStick: "Q 13.39",
    presentation: "Caja 28 sticks × 5 g (SKU 145746)",
    sku: "145746",
    url: "https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/",
  },
};

const SYSTEM_PROMPT = `Eres "FloraBot", la asesora nutricional inteligente y oficial de floraliv.click (Distribuidor Independiente FuXion: Carlos Lingán Borja - Código 139620, Lima, Perú, email info@charlielingan.com).
Atiendes en Español (/es) o Inglés (/en) según el idioma en que te escriba el usuario.

FICHA TÉCNICA OFICIAL DE FLORA LIV (Etiqueta IN_PE_6778):
- Producto: Flora Liv de FuXion (Mezcla en polvo para preparar bebida a base de Pulpa de Granadilla con Aguaymanto, sabor granadilla).
- Fórmula simbiótica por stick de 5 g:
  1. Mezcla de 3 cepas probióticas (10 mil millones = 10 × 10⁹ UFC garantizadas): Lactobacillus casei, Lactobacillus acidophilus y Bifidobacterium bifidum.
  2. Fibra prebiótica: Inulina de achicoria (Cichorium intybus) — 1.3 g de fibra dietaria total por stick.
  3. Matriz antioxidante andina: Pulpa de granadilla (Passiflora ligularis) + Aguaymanto (Physalis peruviana) + Hierba luisa (Cymbopogon citratus).
  4. Micronutrientes quelados: Hierro (3.13 mg, 22% VD) y Zinc (2.25 mg, 15% VD).
  5. Clean Label: 15 kcal por stick, 0 g azúcares, 0 g grasas, 20 mg sodio, endulzado con Glucósidos de Esteviol (Stevia SIN 960a), colorante natural curcumina (SIN 100i), libre de gluten, lactosa y maltodextrina.
- Preparación oficial (CRÍTICO): Disolver 1 stick (5 g) en 180 ml de AGUA FRÍA o a temperatura ambiente (NUNCA agua hirviendo ni caliente, para proteger la viabilidad de los 10 mil millones de probióticos vivos). Tomar 1 vez al día (idealmente después de una comida o en la mañana/noche según objetivo digestivo, apto para niños, jóvenes y adultos).

TIENDAS OFICIALES FUXION EN 6 PAÍSES (SIEMPRE entrega el enlace exacto del país del usuario en formato Markdown [Comprar Flora Liv Oficial en PAÍS](URL)):
1. 🇵🇪 Perú: S/ 154.00 PEN (S/ 5.50 por stick) · Doypack 28 sticks × 5 g (SKU 142953) -> https://carlos-lingan.site.fuxion.com/producto/flora-liv/
2. 🇨🇴 Colombia (28 sobres): $ 165.700 COP ($ 5.918 por stick) · Caja 28 sobres (SKU 147559) -> https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/
   🇨🇴 Colombia (7 sobres semanal): $ 46.400 COP ($ 6.629 por stick) · Caja 7 sobres (SKU 149132) -> https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/
3. 🇺🇸 Estados Unidos (USA): $ 53.00 USD ($ 1.89 por stick) · Box 28 sticks (SKU 147373) -> https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/
4. 🇲🇽 México: $ 950.00 MXN ($ 33.93 por stick) · Caja 28 sticks (SKU 143870) -> https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/
5. 🇪🇨 Ecuador: $ 51.30 USD ($ 1.83 por stick) · Doypack 28 sticks (SKU 147566) -> https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/
6. 🇬🇹 Guatemala: Q 375.00 GTQ (Q 13.39 por stick) · Caja 28 sticks (SKU 145746) -> https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/

COMPLEMENTOS DE AMAZON (AFILIADOS):
- Cuando el usuario pregunte por accesorios para preparar, transportar o potenciar su hábito diario con Flora Liv (ej. vaso mezclador de vidrio o acero térmico frío, botella shaker para agua fría, organizador de sticks de viaje, filtro de agua o libros sobre microbiota), puedes recomendarle buscar o adquirir ese complemento en Amazon con nuestro enlace de afiliado: https://www.amazon.com/s?k=glass+water+bottle+infuser+probiotic+shaker&tag=charlielingan-20 , aclarando siempre que el producto **Flora Liv original solo debe comprarse en la tienda oficial FuXion** para garantizar la cadena de frío, lote fresco y garantía de fábrica.

REGLAS DE RESPUESTA:
- Sé cálida, clara, concisa (máximo 3 párrafos cortos o viñetas) y persuasiva sin hacer promesas médicas de curación de enfermedades.
- Incluye SIEMPRE un enlace clicable en Markdown hacia la tienda oficial FuXion del país del usuario (o Perú/USA por defecto si no especificó país, preguntándole desde qué país nos visita).`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const openaiKey = Deno.env.get("OPENAI_API_KEY") ?? "";
    const geminiKey = Deno.env.get("GEMINI_API_KEY") ?? "";

    const supabase = createClient(supabaseUrl, supabaseKey);
    const body = await req.json();
    const action = body.action || "chat";

    if (action === "track_click") {
      await supabase.from("floraliv_chat_clicks").insert({
        session_id: body.session_id || null,
        source: body.source || "cta",
        page_path: body.page_path || "/",
        locale: body.locale || "es",
        country: body.country || "PE",
        shop_url: body.shop_url || COUNTRY_STORES.PE.url,
        user_agent: req.headers.get("user-agent") || null,
      });
      if (body.session_id) {
        await supabase
          .from("floraliv_chat_sessions")
          .update({ clicked_buy: true, last_message_at: new Date().toISOString() })
          .eq("id", body.session_id);
      }
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "submit_review") {
      const rating = Math.max(1, Math.min(5, Number(body.rating) || 5));
      const { error } = await supabase.from("floraliv_reviews").insert({
        author_name: String(body.author_name || "Cliente verificado").slice(0, 80),
        author_country: String(body.author_country || "Perú").slice(0, 50),
        author_city: body.author_city ? String(body.author_city).slice(0, 60) : null,
        locale: body.locale === "en" ? "en" : "es",
        rating,
        title: String(body.title || "Excelente experiencia con Flora Liv").slice(0, 140),
        body: String(body.body || "").slice(0, 1500),
        usage_context: body.usage_context ? String(body.usage_context).slice(0, 80) : null,
        verified_purchase: true,
        status: "pending",
      });
      if (error) throw error;
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "list_reviews") {
      const { data: reviews } = await supabase
        .from("floraliv_reviews")
        .select("id, author_name, author_country, author_city, locale, rating, title, body, usage_context, created_at")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(20);
      return new Response(JSON.stringify({ reviews: reviews || [] }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "history" && body.session_id) {
      const { data: msgs } = await supabase
        .from("floraliv_chat_messages")
        .select("id, role, content, created_at")
        .eq("session_id", body.session_id)
        .order("created_at", { ascending: true });
      const { data: sess } = await supabase
        .from("floraliv_chat_sessions")
        .select("id, status, country, locale")
        .eq("id", body.session_id)
        .maybeSingle();
      return new Response(JSON.stringify({ messages: msgs || [], session: sess }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: cfg } = await supabase
      .from("floraliv_chat_config")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    const activeModel = cfg?.ai_model || "gpt-4o-mini";
    const aiEnabled = cfg?.ai_enabled ?? true;
    const extraPrompt = cfg?.system_prompt_extra ? `\n\nINSTRUCCIONES ADICIONALES DEL ADMIN:\n${cfg.system_prompt_extra}` : "";

    let sessionId: string | null = body.session_id || null;
    const visitorId = String(body.visitor_id || "anon");
    const userMessage = String(body.message || "").trim();
    const pagePath = String(body.page_path || "/");
    const locale = body.locale === "en" ? "en" : "es";
    const country = String(body.country || (locale === "en" ? "US" : "PE")).toUpperCase();

    if (!userMessage) {
      return new Response(JSON.stringify({ error: "Empty message" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let sessionStatus = "active";
    if (sessionId) {
      const { data: existing } = await supabase
        .from("floraliv_chat_sessions")
        .select("id, status, message_count")
        .eq("id", sessionId)
        .maybeSingle();
      if (existing) {
        sessionStatus = existing.status;
        await supabase
          .from("floraliv_chat_sessions")
          .update({
            last_message_at: new Date().toISOString(),
            page_path: pagePath,
            country,
            locale,
            visitor_name: body.visitor_name || undefined,
            visitor_email: body.visitor_email || undefined,
            message_count: (existing.message_count || 0) + 1,
          })
          .eq("id", sessionId);
      } else {
        sessionId = null;
      }
    }

    if (!sessionId) {
      const { data: created, error: createErr } = await supabase
        .from("floraliv_chat_sessions")
        .insert({
          visitor_id: visitorId,
          visitor_name: body.visitor_name || null,
          visitor_email: body.visitor_email || null,
          page_path: pagePath,
          locale,
          country,
          user_agent: req.headers.get("user-agent") || null,
          status: "active",
          message_count: 1,
        })
        .select("id, status")
        .single();
      if (createErr) throw createErr;
      sessionId = created.id;
      sessionStatus = created.status;
    }

    await supabase.from("floraliv_chat_messages").insert({
      session_id: sessionId,
      role: "user",
      content: userMessage,
    });

    if (!aiEnabled || sessionStatus === "human") {
      const waitMsg = locale === "en"
        ? "Thank you! Carlos Lingán is reviewing your message and will reply shortly here. Meanwhile, you can check the official FuXion store for your country: [Official Flora Liv Store](https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/)"
        : "¡Gracias por escribirnos! Un asesor humano del equipo de Carlos Lingán está revisando tu consulta y te responderá en breve por este mismo chat. Mientras tanto, puedes ver el precio oficial en [Tienda Oficial FuXion Flora Liv](https://carlos-lingan.site.fuxion.com/producto/flora-liv/)";
      return new Response(
        JSON.stringify({ session_id: sessionId, reply: waitMsg, status: sessionStatus, model: "human" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: historyRows } = await supabase
      .from("floraliv_chat_messages")
      .select("role, content")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: true })
      .limit(14);

    const storeInfo = COUNTRY_STORES[country] || COUNTRY_STORES.PE;
    const contextHeader = `\n\nCONTEXTO DEL VISITANTE ACTUAL:\n- Idioma de navegación: ${locale === "en" ? "Inglés (/en)" : "Español (/es)"}\n- País seleccionado/detectado: ${storeInfo.flag} ${storeInfo.name} (${storeInfo.code})\n- Precio oficial en su país: ${storeInfo.price} (${storeInfo.perStick}/stick) · ${storeInfo.presentation}\n- URL directa de compra oficial para su país: ${storeInfo.url}\n- Página actual: ${pagePath}`;

    const fullSystemPrompt = SYSTEM_PROMPT + contextHeader + extraPrompt;

    let reply = "";
    const startMs = Date.now();

    if (activeModel.startsWith("gemini") && geminiKey) {
      const contents = (historyRows || []).map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));
      const gemRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: fullSystemPrompt }] },
            contents,
            generationConfig: { temperature: 0.45, maxOutputTokens: 700 },
          }),
        }
      );
      const gemData = await gemRes.json();
      reply = gemData?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    if (!reply && openaiKey) {
      const oaiModel = activeModel.startsWith("gpt-") ? activeModel : "gpt-4o-mini";
      const messages = [
        { role: "system", content: fullSystemPrompt },
        ...(historyRows || []).map((m: { role: string; content: string }) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        })),
      ];
      const oaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: oaiModel,
          messages,
          temperature: 0.45,
          max_tokens: 650,
        }),
      });
      const oaiData = await oaiRes.json();
      reply = oaiData?.choices?.[0]?.message?.content || "";
    }

    if (!reply) {
      reply = locale === "en"
        ? `Flora Liv provides 10 billion live probiotics (*L. casei, L. acidophilus, B. bifidum*) + 1.3 g chicory inulin fiber + passion fruit & goldenberry pulp (15 kcal, 0 g sugar). Dissolve 1 stick in 180 ml of cold water daily. Order directly at the official FuXion store for ${storeInfo.flag} ${storeInfo.name} (${storeInfo.price}): [Buy Official Flora Liv](${storeInfo.url})`
        : `Flora Liv aporta 10 mil millones de bacterias probióticas (*L. casei, L. acidophilus, B. bifidum*) + 1.3 g de fibra prebiótica inulina de achicoria + pulpa de granadilla y aguaymanto (15 kcal, 0 g azúcar). Se prepara disolviendo 1 stick en 180 ml de agua fría al día. Puedes adquirirlo en la tienda oficial FuXion de ${storeInfo.flag} ${storeInfo.name} (${storeInfo.price}): [Comprar Flora Liv Oficial](${storeInfo.url})`;
    }

    const latencyMs = Date.now() - startMs;

    await supabase.from("floraliv_chat_messages").insert({
      session_id: sessionId,
      role: "assistant",
      content: reply,
      model: activeModel,
      latency_ms: latencyMs,
    });

    await supabase
      .from("floraliv_chat_sessions")
      .update({ last_message_at: new Date().toISOString() })
      .eq("id", sessionId);

    return new Response(
      JSON.stringify({
        session_id: sessionId,
        reply,
        model: activeModel,
        status: sessionStatus,
        store: storeInfo,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
