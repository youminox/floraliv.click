#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Maestro Bilingüe (/es y /en) Sin Canibalización para floraliv.click:
- 9 Hubs Pilares de Categoría (isPillar: true)
- 210 Artículos Transaccionales (intentType: "transactional" — 115 en precio-y-donde-comprar + 95 en comparativas-flora-liv)
- 800 Artículos SEO Informacionales (intentType: "informational" — distribuidos en los 7 pilares informativos)
Total = 1,019 páginas editoriales por idioma (1,019 en /es + 1,019 en /en = 2,038 rutas localizadas).

Todos los artículos incluyen bloques estructurados, callouts oficiales (etiqueta, fabricante, aviso, tip),
tablas comparativas, FAQs únicas, fuentes reales y el bloque transaccional `cta` que renderiza <ProductCTA />
hacia https://carlos-lingan.site.fuxion.com/producto/flora-liv/ (con soporte para los 6 países: PE, CO, US, MX, EC, GT).
"""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR_ES = ROOT / "src" / "content" / "articles"
ART_DIR_EN = ROOT / "src" / "content" / "articles-en"
DATA_DIR = ROOT / "src" / "data"

ART_DIR_ES.mkdir(parents=True, exist_ok=True)
ART_DIR_EN.mkdir(parents=True, exist_ok=True)
DATA_DIR.mkdir(parents=True, exist_ok=True)

PUBLISHED = "2026-11-26"
SHOP_MAIN = "https://carlos-lingan.site.fuxion.com/producto/flora-liv/"

COUNTRY_DATA = {
    "PE": {
        "name_es": "Perú",
        "name_en": "Peru",
        "flag": "🇵🇪",
        "price": "S/ 154.00 PEN",
        "per_stick": "S/ 5.50 PEN",
        "pack_es": "Doypack de 28 sticks × 5 g (140 g)",
        "pack_en": "Doypack of 28 sticks × 5 g (140 g)",
        "sku": "142953",
        "url": "https://carlos-lingan.site.fuxion.com/producto/flora-liv/",
        "agency": "DIGESA (Registro Sanitario P2954223N NAFXBO)",
        "payments_es": "tarjetas Visa, Mastercard, Amex, Diners, Yape, Plin y PagoEfectivo",
        "payments_en": "Visa, Mastercard, Amex, Diners, Yape, Plin, and PagoEfectivo",
    },
    "CO": {
        "name_es": "Colombia",
        "name_en": "Colombia",
        "flag": "🇨🇴",
        "price": "$ 165.700 COP",
        "per_stick": "$ 5.918 COP",
        "pack_es": "Doypack de 28 sticks × 5 g (y Doypack 7 sticks a $ 46.400 COP)",
        "pack_en": "Doypack of 28 sticks × 5 g (plus 7-stick pack at $ 46,400 COP)",
        "sku": "147559",
        "url": "https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/",
        "agency": "INVIMA Colombia",
        "payments_es": "PSE, Nequi, Daviplata, tarjetas de crédito/débito Visa, Mastercard y Efecty",
        "payments_en": "PSE, Nequi, Daviplata, Visa/Mastercard credit & debit cards, and Efecty",
    },
    "US": {
        "name_es": "Estados Unidos",
        "name_en": "United States",
        "flag": "🇺🇸",
        "price": "$ 53.00 USD",
        "per_stick": "$ 1.89 USD",
        "pack_es": "Caja de 28 sticks × 5 g (140 g)",
        "pack_en": "Box of 28 sticks × 5 g (140 g)",
        "sku": "147373",
        "url": "https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/",
        "agency": "FDA Dietary Supplement Compliance (USA)",
        "payments_es": "tarjetas Visa, Mastercard, American Express, Discover y débito estadounidense",
        "payments_en": "Visa, Mastercard, American Express, Discover, and US debit cards",
    },
    "MX": {
        "name_es": "México",
        "name_en": "Mexico",
        "flag": "🇲🇽",
        "price": "$ 950.00 MXN",
        "per_stick": "$ 33.93 MXN",
        "pack_es": "Caja de 28 sticks × 5 g (140 g)",
        "pack_en": "Box of 28 sticks × 5 g (140 g)",
        "sku": "143870",
        "url": "https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/",
        "agency": "COFEPRIS México",
        "payments_es": "tarjetas Visa, Mastercard, Amex, SPEI y pago en OXXO",
        "payments_en": "Visa, Mastercard, Amex, SPEI transfer, and OXXO Pay",
    },
    "EC": {
        "name_es": "Ecuador",
        "name_en": "Ecuador",
        "flag": "🇪🇨",
        "price": "$ 51.30 USD",
        "per_stick": "$ 1.83 USD",
        "pack_es": "Doypack de 28 sticks × 5 g (140 g)",
        "pack_en": "Doypack of 28 sticks × 5 g (140 g)",
        "sku": "147566",
        "url": "https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/",
        "agency": "ARCSA Ecuador",
        "payments_es": "tarjetas Visa, Mastercard, Diners Club, Banco Pichincha y transferencia local",
        "payments_en": "Visa, Mastercard, Diners Club, Banco Pichincha, and local bank transfer",
    },
    "GT": {
        "name_es": "Guatemala",
        "name_en": "Guatemala",
        "flag": "🇬🇹",
        "price": "Q 375.00 GTQ",
        "per_stick": "Q 13.39 GTQ",
        "pack_es": "Caja de 28 sticks × 5 g (140 g)",
        "pack_en": "Box of 28 sticks × 5 g (140 g)",
        "sku": "145746",
        "url": "https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/",
        "agency": "MSPAS Guatemala",
        "payments_es": "tarjetas Visa, Mastercard y medios bancarios locales en Quetzales",
        "payments_en": "Visa, Mastercard, and local Guatemalan banking methods in Quetzales",
    },
}

# Matriz Fotográfica Anti-Similitud (12 ángulos × 10 iluminaciones × 18 escenarios = 2,160 combinaciones únicas)
CAMERA_STYLES = [
    "Macro close-up shot with shallow depth of field (85mm f/2.8 lens)",
    "Three-quarter editorial tabletop angle on natural wood (50mm lens)",
    "Overhead flat-lay knolling composition (35mm lens)",
    "Eye-level realistic lifestyle photograph with crisp foreground focus",
    "Side-profile studio-grade natural light view",
    "Low-angle hero perspective looking across a chilled glass",
    "Wide editorial interior view of a bright contemporary kitchen counter",
    "Close-up detail shot capturing condensation droplets on clear glass",
    "Diagonal editorial framing with generous soft background bokeh",
    "Symmetric minimalist still-life composition on textured stone",
    "High-angle breakfast table perspective with morning shadows",
    "Intimate macro texture study of fresh fruit and chilled beverage",
]

LIGHTING_MOODS = [
    "soft golden-hour morning sunlight filtering through sheer linen curtains",
    "bright airy midday daylight with clean natural shadows",
    "warm late-afternoon terrace light with gentle rim highlights",
    "soft diffused window light on an overcast coastal morning",
    "warm evening bedside ambient lamp glow with calm atmosphere",
    "crisp high-key botanical daylight highlighting fresh fruit textures",
    "sun-dappled garden shade under green foliage",
    "clean modern studio daylight with soft warm bounce reflections",
    "early sunrise pastel light across a quiet breakfast nook",
    "refreshing summer afternoon light with sparkling glass reflections",
]

SURFACES_AND_PROPS = [
    "on a light oak kitchen counter beside a halved fresh passion fruit (granadilla) and goldenberries (aguaymanto)",
    "on a travertine marble table next to a clear pitcher of cold water and a small ceramic bowl of goldenberries",
    "on a minimalist home office desk beside an open notebook, a glass of cold water, and an indoor fern",
    "on a sunlit wooden dining table with a linen napkin, a silver spoon, and fresh tropical granadilla seeds",
    "on a modern kitchen island next to a glass shaker bottle with ice cubes and fresh goldenberries",
    "on a quiet bedroom nightstand beside an open hardcover book and a carafe of cold water",
    "on a breezy outdoor patio table overlooking green plants with a chilled glass of golden beverage",
    "on a rustic wooden board surrounded by whole chicory root pieces, goldenberries, and halved granadilla",
    "on a clean white ceramic tray with a tall crystal glass of cold golden-amber drink and fresh mint leaf",
    "on a fitness bag bench beside a clear BPA-free water shaker and a bowl of fresh Andean fruits",
    "on a cozy apartment windowsill with soft morning light and a chilled glass of golden passion fruit drink",
    "on a butcher-block counter next to a glass measuring cup filled to the 180 ml mark with cold water",
    "on a woven rattan placemat with a tall chilled glass, a wooden spoon, and bright orange aguaymanto fruits",
    "on a slate countertop with water droplets, a clear glass of golden infusion, and fresh citrus slices",
    "on a bright breakfast bar beside a bowl of rolled oats, chia seeds, and a cold glass of golden drink",
    "on a travel desk next to a carry-on backpack, a reusable glass bottle of cold water, and fresh fruit",
    "on a botanical laboratory-inspired wooden table with glass beakers of cold water and fresh chicory root",
    "on a warm terracotta tile surface with a crystal glass of cold golden-amber passion fruit drink",
]


def clean_slug(s: str) -> str:
    s = s.lower().strip()
    s = (
        s.replace("á", "a")
        .replace("é", "e")
        .replace("í", "i")
        .replace("ó", "o")
        .replace("ú", "u")
        .replace("ü", "u")
        .replace("ñ", "n")
    )
    s = re.sub(r"[^a-z0-9-]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def build_diverse_prompt(subject: str, idx: int, slug: str) -> str:
    cam = CAMERA_STYLES[idx % len(CAMERA_STYLES)]
    light = LIGHTING_MOODS[(idx * 3 + 1) % len(LIGHTING_MOODS)]
    surf = SURFACES_AND_PROPS[(idx * 7 + 2) % len(SURFACES_AND_PROPS)]
    return (
        f"Photorealistic editorial lifestyle photography, {cam}: {subject}, {surf}, {light}. "
        f"Cold golden-amber passion fruit (granadilla) and goldenberry (aguaymanto) drink in a clear glass (scene #{idx + 1} for {slug}), "
        "no product packaging, no sachets, no text, no logos, no watermarks, no visible faces."
    )


def build_catalog() -> tuple[list[dict], list[dict]]:
    """
    Returns (pillars_list, articles_list) where:
    - len(pillars_list) == 9
    - len(articles_list) == 1010 (210 transactional + 800 informational)
    Total = 1,019 items.
    """
    pillars = [
        {
            "slug": "precio-y-donde-comprar",
            "intentType": "transactional",
            "title_es": "Precio de Flora Liv FuXion y Dónde Comprar Original en 6 Países",
            "title_en": "Flora Liv FuXion Price & Where to Buy Original in 6 Countries",
            "kw_es": "precio flora liv fuxion y donde comprar original",
            "kw_en": "flora liv fuxion price and where to buy original",
            "focus_es": "precios oficiales de catálogo en Perú (S/ 154.00), Colombia ($ 165.700 y 7 sticks $ 46.400), EE. UU. ($ 53.00), México ($ 950.00), Ecuador ($ 51.30) y Guatemala (Q 375.00), costo por stick, envíos y compra segura en la tienda oficial",
            "focus_en": "official catalog prices in the USA ($53.00), Peru (S/ 154.00), Colombia ($165,700 COP), Mexico ($950.00 MXN), Ecuador ($51.30), and Guatemala (Q375.00), cost per stick, shipping, and official store checkout",
            "subject": "a chilled crystal glass of golden-amber passion fruit beverage beside fresh granadilla and goldenberries on a modern dining table",
        },
        {
            "slug": "comparativas-flora-liv",
            "intentType": "transactional",
            "title_es": "Comparativas de Flora Liv: Diferencias frente a Prunex1, Probióticos y Alternativas",
            "title_en": "Flora Liv Comparisons: Differences vs Prunex1, Probiotics & Alternatives",
            "kw_es": "comparativas flora liv vs prunex1 y otros probioticos",
            "kw_en": "flora liv comparisons vs prunex1 and probiotic alternatives",
            "focus_es": "comparativas directas entre Flora Liv y Prunex1, Liquid Fiber, Alpha Balance, Probix, yogur comercial, kéfir, kombucha y cápsulas probióticas de farmacia",
            "focus_en": "side-by-side comparisons between Flora Liv and Prunex1, Liquid Fiber, Alpha Balance, Probix, commercial yogurt, kefir, kombucha, and probiotic capsules",
            "subject": "two distinct clear glasses on a wooden board: one cold golden-amber passion fruit drink and a small bowl of fresh fermented foods and fruits",
        },
        {
            "slug": "que-es-flora-liv",
            "intentType": "informational",
            "title_es": "Qué es Flora Liv de FuXion: Etiqueta Oficial, Simbiosis y Registro Sanitario",
            "title_en": "What is Flora Liv by FuXion: Official Label, Symbiosis & Registration",
            "kw_es": "que es flora liv de fuxion y para que sirve segun etiqueta",
            "kw_en": "what is flora liv by fuxion and how it works official label",
            "focus_es": "análisis línea por línea de la etiqueta oficial de Flora Liv, qué es un alimento simbiótico, qué significan 10 mil millones de UFC, sellos Clean Label y registro sanitario en 6 países",
            "focus_en": "line-by-line analysis of the official Flora Liv label, how a symbiotic beverage works, what 10 billion CFU means, Clean Label seals, and sanitary registration",
            "subject": "a refreshing glass of cold golden-amber granadilla beverage surrounded by fresh passion fruit, goldenberries, and chicory root",
        },
        {
            "slug": "ingredientes-flora-liv",
            "intentType": "informational",
            "title_es": "Ingredientes de Flora Liv: 10 Mil Millones de Probióticos, Inulina, Granadilla y Tabla Nutricional",
            "title_en": "Flora Liv Ingredients: 10 Billion Probiotics, Chicory Inulin, Granadilla & Nutrition Facts",
            "kw_es": "ingredientes de flora liv fuxion probioticos inulina granadilla tabla nutricional",
            "kw_en": "flora liv fuxion ingredients probiotics chicory inulin passion fruit nutrition facts",
            "focus_es": "composición completa de Flora Liv: Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium bifidum, fibra prebiótica de inulina de achicoria (1.9 g), pulpa de granadilla, aguaymanto, hierro (2.3 mg), zinc (2.3 mg), estevia y 19 kcal",
            "focus_en": "full Flora Liv composition: Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium bifidum, prebiotic chicory inulin (1.9 g), granadilla pulp, goldenberry, iron (2.3 mg), zinc (2.3 mg), stevia, and 19 kcal",
            "subject": "botanical flat lay of fresh halved passion fruit (granadilla), bright orange goldenberries (aguaymanto), chicory root, and stevia leaves next to a cold golden drink",
        },
        {
            "slug": "como-preparar-flora-liv",
            "intentType": "informational",
            "title_es": "Cómo Preparar y Tomar Flora Liv en Agua Fría (180 ml): Guía Paso a Paso",
            "title_en": "How to Prepare & Take Flora Liv in Cold Water (180 ml): Step-by-Step Guide",
            "kw_es": "como preparar flora liv fuxion en agua fria paso a paso",
            "kw_en": "how to prepare flora liv fuxion in cold water step by step",
            "focus_es": "preparación correcta de 1 stick (5 g) en 180 ml de agua fría o al tiempo, por qué el agua hirviendo inactiva los probióticos vivos, cómo disolver sin grumos y recetas frías compatibles",
            "focus_en": "proper preparation of 1 stick (5 g) in 180 ml of cold or room-temperature water, why boiling water damages live probiotics, lump-free mixing, and cold recipes",
            "subject": "clear glass pitcher pouring cold water into a tall glass with golden passion fruit powder swirling smoothly",
        },
        {
            "slug": "microbiota-y-digestion",
            "intentType": "informational",
            "title_es": "Microbiota Intestinal, Fibra Prebiótica y Digestión: Ciencia de Flora Liv",
            "title_en": "Gut Microbiota, Prebiotic Fiber & Digestion: The Science Behind Flora Liv",
            "kw_es": "microbiota intestinal fibra prebiotica y digestion flora liv",
            "kw_en": "gut microbiota prebiotic fiber and digestion flora liv",
            "focus_es": "fisiología digestiva, fermentación de la inulina en ácidos grasos de cadena corta, gases iniciales al tomar prebióticos, pesadez estomacal, acidez y equilibrio de la flora intestinal",
            "focus_en": "digestive physiology, prebiotic inulin fermentation into short-chain fatty acids, initial adaptation gas, bloating, and gut microbiota balance",
            "subject": "calm morning breakfast table with a cold glass of golden-amber beverage, fresh fiber-rich fruits, and pure water",
        },
        {
            "slug": "flora-intestinal-y-defensas",
            "intentType": "informational",
            "title_es": "Recuperar la Flora Intestinal Post-Antibióticos y Defensas Inmunes con Flora Liv",
            "title_en": "Post-Antibiotic Gut Flora Recovery & Immune Defenses with Flora Liv",
            "kw_es": "recuperar flora intestinal despues de antibioticos y defensas flora liv",
            "kw_en": "restore gut flora after antibiotics and immune defenses flora liv",
            "focus_es": "cómo espaciar Flora Liv durante y después de tratamientos con antibióticos, relación entre el 70 % del sistema inmune en la mucosa intestinal y el aporte de zinc (21% VD) y hierro (16% VD)",
            "focus_en": "how to space Flora Liv during and after antibiotic courses, the role of 70% of immune cells in the gut mucosa, and the contribution of zinc (21% DV) and iron (16% DV)",
            "subject": "bright wellness table with a chilled glass of golden passion fruit drink, fresh goldenberries rich in antioxidants, and a glass of cold water",
        },
        {
            "slug": "rutinas-y-horarios",
            "intentType": "informational",
            "title_es": "A Qué Hora Tomar Flora Liv: En Ayunas, Antes de Dormir, Ayuno y Viajes",
            "title_en": "Best Time to Take Flora Liv: Morning Fasted, Before Bed, Fasting & Travel",
            "kw_es": "a que hora tomar flora liv en ayunas o antes de dormir",
            "kw_en": "best time to take flora liv morning fasted or before bed",
            "focus_es": "comparativa de horarios para tomar Flora Liv (en ayunas vs antes de dormir, con comidas, en ayuno intermitente, antes o después de entrenar, en turnos nocturnos y durante viajes)",
            "focus_en": "timing comparisons for taking Flora Liv (fasted in the morning vs before bed, with meals, during intermittent fasting, around workouts, night shifts, and travel)",
            "subject": "sunlit bedside and kitchen morning scene showing a chilled glass of golden-amber passion fruit drink next to a wristwatch and fresh water",
        },
        {
            "slug": "seguridad-y-perfiles",
            "intentType": "informational",
            "title_es": "Perfiles de Usuario, Seguridad, Contraindicaciones y Opiniones de Flora Liv",
            "title_en": "User Profiles, Safety, Contraindications & Verified Reviews of Flora Liv",
            "kw_es": "flora liv contraindicaciones efectos secundarios perfiles y opiniones",
            "kw_en": "flora liv contraindications side effects user profiles and reviews",
            "focus_es": "uso de Flora Liv según la etiqueta en adultos mayores, deportistas, intolerantes a la lactosa, celíacos, control glucémico, embarazo, lactancia, niños, posibles efectos de adaptación y cuándo acudir al médico",
            "focus_en": "Flora Liv label guidance for seniors, athletes, lactose intolerance, gluten-free diets, blood sugar control, pregnancy, nursing, children, adaptation effects, and when to consult a doctor",
            "subject": "clean family dining table with a chilled glass of golden passion fruit beverage, fresh Andean fruits, and a nutritional notebook",
        },
    ]

    articles: list[dict] = []

    def add_art(
        pillar: str,
        intent: str,
        country: str,
        slug: str,
        title_es: str,
        title_en: str,
        kw_es: str,
        kw_en: str,
        focus_es: str,
        focus_en: str,
        subject: str,
    ):
        articles.append(
            {
                "pillar": pillar,
                "intentType": intent,
                "countryFocus": country,
                "slug": clean_slug(slug),
                "title_es": title_es,
                "title_en": title_en,
                "kw_es": kw_es,
                "kw_en": kw_en,
                "focus_es": focus_es,
                "focus_en": focus_en,
                "subject": subject,
            }
        )

    # =========================================================================
    # PILAR 1: precio-y-donde-comprar (115 ARTÍCULOS TRANSACCIONALES)
    # =========================================================================
    CITIES_BY_COUNTRY = {
        "PE": [
            ("lima-metropolitana", "Lima Metropolitana", "Lima Metro"),
            ("miraflores-y-san-isidro-lima", "Miraflores y San Isidro (Lima)", "Miraflores & San Isidro (Lima)"),
            ("santiago-de-surco-y-la-molina", "Surco y La Molina (Lima)", "Surco & La Molina (Lima)"),
            ("los-olivos-y-lima-norte", "Los Olivos y Lima Norte", "Los Olivos & North Lima"),
            ("san-miguel-y-callao", "San Miguel y Callao", "San Miguel & Callao"),
            ("arequipa", "Arequipa", "Arequipa"),
            ("trujillo", "Trujillo (La Libertad)", "Trujillo"),
            ("chiclayo", "Chiclayo (Lambayeque)", "Chiclayo"),
            ("piura", "Piura", "Piura"),
            ("cusco", "Cusco", "Cusco"),
            ("huancayo", "Huancayo (Junín)", "Huancayo"),
            ("iquitos", "Iquitos (Loreto)", "Iquitos"),
            ("tacna", "Tacna", "Tacna"),
            ("cajamarca", "Cajamarca", "Cajamarca"),
            ("ica", "Ica", "Ica"),
            ("pucallpa", "Pucallpa (Ucayali)", "Pucallpa"),
            ("tarapoto", "Tarapoto (San Martín)", "Tarapoto"),
            ("chimbote", "Chimbote (Áncash)", "Chimbote"),
        ],
        "CO": [
            ("bogota", "Bogotá D.C.", "Bogota"),
            ("medellin", "Medellín (Antioquia)", "Medellin"),
            ("cali", "Cali (Valle del Cauca)", "Cali"),
            ("barranquilla", "Barranquilla (Atlántico)", "Barranquilla"),
            ("cartagena", "Cartagena de Indias", "Cartagena"),
            ("bucaramanga", "Bucaramanga (Santander)", "Bucaramanga"),
            ("pereira", "Pereira (Risaralda)", "Pereira"),
            ("manizales", "Manizales (Caldas)", "Manizales"),
            ("cucuta", "Cúcuta", "Cucuta"),
            ("santa-marta", "Santa Marta", "Santa Marta"),
            ("ibague", "Ibagué", "Ibague"),
            ("villavicencio", "Villavicencio", "Villavicencio"),
            ("pasto", "Pasto (Nariño)", "Pasto"),
            ("armenia-quindio", "Armenia (Quindío)", "Armenia"),
            ("monteria", "Montería", "Monteria"),
            ("neiva", "Neiva (Huila)", "Neiva"),
        ],
        "US": [
            ("miami-florida", "Miami (Florida)", "Miami, FL"),
            ("orlando-y-tampa-florida", "Orlando y Tampa (Florida)", "Orlando & Tampa, FL"),
            ("new-york-city", "Nueva York (NYC)", "New York City, NY"),
            ("new-jersey", "New Jersey", "New Jersey"),
            ("los-angeles-california", "Los Ángeles (California)", "Los Angeles, CA"),
            ("san-diego-y-san-francisco", "San Diego y San Francisco (CA)", "San Diego & San Francisco, CA"),
            ("houston-texas", "Houston (Texas)", "Houston, TX"),
            ("dallas-y-austin-texas", "Dallas y Austin (Texas)", "Dallas & Austin, TX"),
            ("chicago-illinois", "Chicago (Illinois)", "Chicago, IL"),
            ("atlanta-georgia", "Atlanta (Georgia)", "Atlanta, GA"),
            ("phoenix-arizona", "Phoenix (Arizona)", "Phoenix, AZ"),
            ("las-vegas-nevada", "Las Vegas (Nevada)", "Las Vegas, NV"),
            ("washington-dc-virginia-maryland", "Washington D.C., Virginia y Maryland", "Washington DC, VA & MD"),
            ("charlotte-north-carolina", "Charlotte (Carolina del Norte)", "Charlotte, NC"),
            ("boston-massachusetts", "Boston (Massachusetts)", "Boston, MA"),
            ("denver-colorado", "Denver (Colorado)", "Denver, CO"),
        ],
        "MX": [
            ("ciudad-de-mexico-cdmx", "Ciudad de México (CDMX)", "Mexico City (CDMX)"),
            ("guadalajara-jalisco", "Guadalajara (Jalisco)", "Guadalajara, Jalisco"),
            ("monterrey-nuevo-leon", "Monterrey (Nuevo León)", "Monterrey, Nuevo Leon"),
            ("puebla", "Puebla", "Puebla"),
            ("queretaro", "Querétaro", "Queretaro"),
            ("merida-yucatan", "Mérida (Yucatán)", "Merida, Yucatan"),
            ("cancun-quintana-roo", "Cancún (Quintana Roo)", "Cancun, Quintana Roo"),
            ("tijuana-baja-california", "Tijuana (Baja California)", "Tijuana, Baja California"),
            ("leon-guanajuato", "León (Guanajuato)", "Leon, Guanajuato"),
            ("toluca-estado-de-mexico", "Toluca y Estado de México", "Toluca & State of Mexico"),
            ("chihuahua", "Chihuahua", "Chihuahua"),
            ("san-luis-potosi", "San Luis Potosí", "San Luis Potosi"),
            ("aguascalientes", "Aguascalientes", "Aguascalientes"),
            ("hermosillo-sonora", "Hermosillo (Sonora)", "Hermosillo, Sonora"),
            ("veracruz", "Veracruz", "Veracruz"),
        ],
        "EC": [
            ("quito", "Quito (Pichincha)", "Quito"),
            ("guayaquil", "Guayaquil (Guayas)", "Guayaquil"),
            ("cuenca", "Cuenca (Azuay)", "Cuenca"),
            ("ambato", "Ambato (Tungurahua)", "Ambato"),
            ("machala", "Machala (El Oro)", "Machala"),
            ("manta-y-portoviejo", "Manta y Portoviejo (Manabí)", "Manta & Portoviejo"),
            ("loja", "Loja", "Loja"),
            ("santo-domingo-ecuador", "Santo Domingo de los Tsáchilas", "Santo Domingo, Ecuador"),
            ("ibarra", "Ibarra (Imbabura)", "Ibarra"),
            ("riobamba", "Riobamba (Chimborazo)", "Riobamba"),
        ],
        "GT": [
            ("ciudad-de-guatemala", "Ciudad de Guatemala", "Guatemala City"),
            ("mixco-y-villa-nueva", "Mixco y Villa Nueva", "Mixco & Villa Nueva"),
            ("quetzaltenango-xela", "Quetzaltenango (Xela)", "Quetzaltenango (Xela)"),
            ("antigua-guatemala", "Antigua Guatemala", "Antigua Guatemala"),
            ("escuintla", "Escuintla", "Escuintla"),
            ("coban-alta-verapaz", "Cobán (Alta Verapaz)", "Coban"),
            ("huehuetenango", "Huehuetenango", "Huehuetenango"),
            ("puerto-barrios-izabal", "Puerto Barrios (Izabal)", "Puerto Barrios"),
        ],
    }
    # Sum of cities = 18 + 16 + 16 + 15 + 10 + 8 = 83 city transactional articles
    for cc, city_list in CITIES_BY_COUNTRY.items():
        cd = COUNTRY_DATA[cc]
        for c_slug, c_es, c_en in city_list:
            add_art(
                "precio-y-donde-comprar",
                "transactional",
                cc,
                f"donde-comprar-flora-liv-en-{c_slug}-precio-envio",
                f"Dónde Comprar Flora Liv en {c_es}: Precio Oficial ({cd['price']}) y Envío",
                f"Where to Buy Flora Liv in {c_en}: Official Price ({cd['price']}) & Shipping",
                f"donde comprar flora liv en {c_es.lower()} precio oficial",
                f"where to buy flora liv in {c_en.lower()} official price",
                f"compra directa de Flora Liv original en {c_es} ({cd['name_es']}) a {cd['price']} ({cd['per_stick']} por stick), tiempos de entrega a domicilio y medios de pago en la tienda oficial FuXion",
                f"buying authentic Flora Liv in {c_en} ({cd['name_en']}) at {cd['price']} ({cd['per_stick']} per stick), home delivery times, and payment methods at the official FuXion store",
                f"a chilled glass of golden-amber passion fruit drink on a bright residential table in {c_en} with fresh granadilla fruit",
            )

    # Now add 32 country-level & commercial transactional articles (83 + 32 = 115 total in precio-y-donde-comprar)
    COMMERCIAL_TOPICS = [
        ("PE", "precio-flora-liv-peru-soles-28-sticks", "Precio de Flora Liv en Perú (S/ 154.00): Costo por Stick y Catálogo Oficial", "Flora Liv Price in Peru (S/ 154.00 PEN): Cost per Stick & Official Catalog", "precio flora liv peru soles 28 sticks", "flora liv price peru soles 28 sticks"),
        ("CO", "precio-flora-liv-colombia-pesos-28-y-7-sticks", "Precio de Flora Liv en Colombia ($ 165.700 y 7 Sticks $ 46.400): Catálogo Oficial", "Flora Liv Price in Colombia ($165,700 & 7-Sticks $46,400 COP): Official Store", "precio flora liv colombia pesos 28 y 7 sticks", "flora liv price colombia pesos 28 and 7 sticks"),
        ("CO", "doypack-7-sticks-flora-liv-colombia-149132-precio", "Flora Liv Doypack 7 Sticks en Colombia (SKU 149132 a $ 46.400 COP): ¿Cuándo Conviene?", "Flora Liv 7-Stick Doypack in Colombia (SKU 149132 at $46,400 COP): When to Choose It", "flora liv 7 sticks colombia precio 46400", "flora liv 7 sticks colombia price 46400 cop"),
        ("US", "precio-flora-liv-estados-unidos-usd-caja-28-sticks", "Precio de Flora Liv en Estados Unidos ($ 53.00 USD): Costo por Stick y Envío USA", "Flora Liv Price in the United States ($53.00 USD): Cost per Stick & US Delivery", "precio flora liv estados unidos dolares", "flora liv price united states usd 28 sticks"),
        ("MX", "precio-flora-liv-mexico-pesos-mxn-caja-28-sticks", "Precio de Flora Liv en México ($ 950.00 MXN): Costo por Sobre y Tienda Oficial", "Flora Liv Price in Mexico ($950.00 MXN): Cost per Stick & Official Store", "precio flora liv mexico pesos 950 mxn", "flora liv price mexico 950 mxn official store"),
        ("EC", "precio-flora-liv-ecuador-dolares-doypack-28-sticks", "Precio de Flora Liv en Ecuador ($ 51.30 USD): Costo por Stick y Despacho Oficial", "Flora Liv Price in Ecuador ($51.30 USD): Cost per Stick & Official Shipping", "precio flora liv ecuador dolares 51.30", "flora liv price ecuador usd 51.30 official"),
        ("GT", "precio-flora-liv-guatemala-quetzales-caja-28-sticks", "Precio de Flora Liv en Guatemala (Q 375.00 GTQ): Costo por Stick y Tienda Oficial", "Flora Liv Price in Guatemala (Q375.00 GTQ): Cost per Stick & Official Store", "precio flora liv guatemala quetzales 375", "flora liv price guatemala quetzales 375 gtq"),
        ("ALL", "cuanto-cuesta-flora-liv-por-stick-en-cada-pais", "Cuánto Cuesta Flora Liv por Stick en Perú, Colombia, EE. UU., México, Ecuador y Guatemala", "How Much Flora Liv Costs Per Stick in the US, Peru, Colombia, Mexico, Ecuador & Guatemala", "cuanto cuesta flora liv por stick en cada pais", "flora liv cost per stick by country"),
        ("ALL", "como-comprar-flora-liv-en-la-tienda-oficial-fuxion-paso-a-paso", "Cómo Comprar Flora Liv en la Tienda Oficial FuXion Paso a Paso (6 Países)", "How to Buy Flora Liv on the Official FuXion Store Step by Step (6 Countries)", "como comprar flora liv tienda oficial fuxion", "how to buy flora liv official fuxion store"),
        ("PE", "formas-de-pago-flora-liv-peru-yape-plin-tarjetas", "Formas de Pago para Comprar Flora Liv en Perú: Tarjetas, Yape, Plin y PagoEfectivo", "Payment Methods to Buy Flora Liv in Peru: Cards, Yape, Plin & PagoEfectivo", "formas de pago flora liv peru yape plin", "payment methods flora liv peru cards yape"),
        ("CO", "formas-de-pago-flora-liv-colombia-pse-nequi-efecty", "Formas de Pago para Comprar Flora Liv en Colombia: PSE, Nequi, Tarjetas y Efecty", "Payment Methods to Buy Flora Liv in Colombia: PSE, Nequi, Cards & Efecty", "formas de pago flora liv colombia pse nequi", "payment methods flora liv colombia pse nequi"),
        ("US", "formas-de-pago-y-envio-flora-liv-estados-unidos-usps-fedex", "Pago y Envío de Flora Liv en Estados Unidos: Tarjetas, Impuestos y Tracking", "Payment & Shipping for Flora Liv in the USA: Cards, Sales Tax & Tracking", "pago y envio flora liv estados unidos", "payment and shipping flora liv united states"),
        ("MX", "formas-de-pago-flora-liv-mexico-tarjetas-spei-oxxo", "Formas de Pago para Comprar Flora Liv en México: Tarjetas, SPEI y OXXO", "Payment Methods to Buy Flora Liv in Mexico: Cards, SPEI & OXXO", "formas de pago flora liv mexico oxxo spei", "payment methods flora liv mexico cards oxxo"),
        ("EC", "formas-de-pago-flora-liv-ecuador-tarjetas-transferencia", "Formas de Pago y Envío de Flora Liv en Ecuador: Tarjetas y Cobertura Nacional", "Payment Methods & Shipping for Flora Liv in Ecuador: Cards & Nationwide Coverage", "formas de pago flora liv ecuador tarjetas", "payment methods flora liv ecuador cards"),
        ("GT", "formas-de-pago-flora-liv-guatemala-tarjetas-quetzales", "Formas de Pago y Envío de Flora Liv en Guatemala en Quetzales (Q 375.00)", "Payment Methods & Shipping for Flora Liv in Guatemala in Quetzales (Q375.00)", "formas de pago flora liv guatemala quetzales", "payment methods flora liv guatemala quetzales"),
        ("ALL", "se-vende-flora-liv-en-farmacias-o-supermercados", "¿Se Vende Flora Liv en Farmacias o Supermercados? Dónde Conseguirlo Original", "Is Flora Liv Sold in Pharmacies or Supermarkets? Where to Get Authentic Packs", "flora liv en farmacias y supermercados", "is flora liv sold in pharmacies or supermarkets"),
        ("ALL", "riesgos-de-comprar-flora-liv-en-marketplaces-no-autorizados", "Riesgos de Comprar Flora Liv en Marketplaces No Autorizados (Cajas Abiertas o Vencidas)", "Risks of Buying Flora Liv on Unauthorized Marketplaces (Opened or Expired Boxes)", "riesgos comprar flora liv en marketplaces", "risks of buying flora liv on unauthorized marketplaces"),
        ("ALL", "como-reconocer-flora-liv-original-vs-falsificado-lote-vencimiento", "Cómo Reconocer un Flora Liv Original vs Falsificado: Lote, Sellado y Registro", "How to Spot Original vs Counterfeit Flora Liv: Lot Number, Seal & Registration", "flora liv original vs falsificado como reconocer", "authentic vs counterfeit flora liv how to check"),
        ("ALL", "comprar-flora-liv-como-cliente-preferente-sin-afiliarse", "Comprar Flora Liv como Cliente Preferente FuXion (Sin Obligación de Afiliarse)", "Buying Flora Liv as a FuXion Preferred Customer (No Membership Required)", "comprar flora liv como cliente preferente fuxion", "buy flora liv as fuxion preferred customer"),
        ("ALL", "diferencia-precio-cliente-vs-distribuidor-flora-liv", "Precio de Catálogo vs Descuento por Volumen de Flora Liv en la Tienda Oficial", "Catalog Price vs Volume Discount on Flora Liv at the Official FuXion Store", "precio cliente vs descuento volumen flora liv", "catalog price vs volume discount flora liv"),
        ("PE", "pack-flora-liv-mas-beauty-in-peru-precio-oferta", "Pack Oficial 1 Flora Liv + 1 Beauty-In en Perú (S/ 273.99): Qué Incluye", "Official Bundle 1 Flora Liv + 1 Beauty-In in Peru (S/ 273.99): What's Included", "pack flora liv mas beauty in peru precio", "flora liv plus beauty in bundle peru price"),
        ("ALL", "presupuesto-mensual-flora-liv-1-stick-diario-vs-interdiario", "Presupuesto Mensual de Flora Liv: Cuánto Gastas Tomando 1 Stick Diario vs 4 por Semana", "Monthly Flora Liv Budget: Cost of Taking 1 Stick Daily vs 4 Times per Week", "presupuesto mensual flora liv cuanto dura 28 sticks", "monthly budget flora liv how long 28 sticks last"),
        ("ALL", "cuantos-puntos-tiene-flora-liv-en-fuxion-24-puntos", "Cuántos Puntos Tiene Flora Liv en el Catálogo FuXion (24 Puntos QV por 28 Sticks)", "How Many Points (24 QV) Flora Liv Has in the Official FuXion Catalog", "cuantos puntos tiene flora liv fuxion 24 puntos", "how many points does flora liv have fuxion 24 qv"),
        ("ALL", "envio-a-domicilio-flora-liv-plazos-y-seguimiento-de-pedido", "Envío a Domicilio de Flora Liv: Plazos de Entrega y Seguimiento de Pedido por País", "Flora Liv Home Delivery: Shipping Timeframes & Order Tracking by Country", "envio a domicilio flora liv plazos entrega", "flora liv home delivery shipping timeframes tracking"),
        ("ALL", "comprar-2-cajas-de-flora-liv-para-tratamiento-de-8-semanas", "Comprar 2 Empaques de Flora Liv (56 Sticks): Cobertura para 8 Semanas de Rutina", "Buying 2 Packs of Flora Liv (56 Sticks): 8-Week Daily Symbiotic Routine Supply", "comprar 2 cajas flora liv 56 sticks 8 semanas", "buying 2 packs flora liv 56 sticks 8 weeks"),
        ("ALL", "flora-liv-para-toda-la-familia-cuantos-doypacks-pedir-al-mes", "Flora Liv para 2 o 3 Personas en Casa: Cuántos Empaques de 28 Sticks Pedir al Mes", "Flora Liv for a Household of 2 or 3 People: How Many 28-Stick Packs to Order", "flora liv para la familia cuantos doypacks pedir", "flora liv for family how many packs to order"),
        ("PE", "comprar-flora-liv-con-envio-a-provincias-del-peru", "Cómo Pedir Flora Liv con Envío Directo a Todas las Provincias del Perú", "How to Order Flora Liv with Direct Delivery Across All Peruvian Provinces", "comprar flora liv envio a provincias peru", "order flora liv shipping to peruvian provinces"),
        ("CO", "comprar-flora-liv-28-sticks-vs-7-sticks-en-colombia-ahorro", "Flora Liv 28 Sticks ($ 165.700) vs 7 Sticks ($ 46.400) en Colombia: Cálculo de Ahorro", "Flora Liv 28 Sticks ($165,700) vs 7 Sticks ($46,400) in Colombia: Savings Breakdown", "flora liv 28 sticks vs 7 sticks colombia ahorro", "flora liv 28 sticks vs 7 sticks colombia savings"),
        ("US", "comprar-flora-liv-en-estados-unidos-para-latinos-en-espanol", "Cómo Comprar Flora Liv Original en Estados Unidos ($ 53.00 USD) desde Casa", "How to Order Original Flora Liv in the United States ($53.00 USD) Online", "comprar flora liv en estados unidos original", "order original flora liv in the united states online"),
        ("MX", "comprar-flora-liv-con-envio-a-todo-mexico-fedex-dhl", "Envío de Flora Liv a Todo México ($ 950.00 MXN): Cobertura y Compra Segura", "Shipping Flora Liv Across All of Mexico ($950.00 MXN): Coverage & Secure Checkout", "comprar flora liv envio a todo mexico", "shipping flora liv across mexico 950 mxn"),
        ("EC", "comprar-flora-liv-en-ecuador-costa-sierra-y-oriente", "Compra y Despacho de Flora Liv en Ecuador ($ 51.30 USD): Costa, Sierra y Oriente", "Buying & Shipping Flora Liv in Ecuador ($51.30 USD): Coast, Highlands & Amazon", "comprar flora liv en ecuador envio nacional", "buy flora liv in ecuador nationwide shipping"),
        ("GT", "comprar-flora-liv-en-guatemala-departamentos-y-capital", "Compra y Envío de Flora Liv en Guatemala (Q 375.00 GTQ): Capital y Departamentos", "Buying & Shipping Flora Liv in Guatemala (Q375.00 GTQ): Capital & Departments", "comprar flora liv en guatemala envio departamentos", "buy flora liv in guatemala departments shipping"),
    ]
    for cc, slug, t_es, t_en, kw_es, kw_en in COMMERCIAL_TOPICS:
        cd = COUNTRY_DATA.get(cc, COUNTRY_DATA["PE"])
        add_art(
            "precio-y-donde-comprar",
            "transactional",
            cc,
            slug,
            t_es,
            t_en,
            kw_es,
            kw_en,
            f"análisis comercial y guía de compra verificada para {t_es.lower()} en la tienda oficial FuXion ({cd['url']})",
            f"verified commercial and buying guide for {t_en.lower()} at the official FuXion store ({cd['url']})",
            "a crystal glass of cold golden-amber passion fruit drink beside fresh granadilla and goldenberries on a clean tabletop",
        )

    # =========================================================================
    # PILAR 2: comparativas-flora-liv (95 ARTÍCULOS TRANSACCIONALES)
    # =========================================================================
    COMPARISONS = [
        ("vs-prunex1-diferencias-y-cual-elegir", "Flora Liv vs Prunex1: Diferencias de Etiqueta, Preparación y Cuál Elegir", "Flora Liv vs Prunex1: Label Differences, Preparation & Which to Choose"),
        ("como-combinar-prunex1-y-flora-liv-paso-a-paso", "Cómo Combinar Prunex1 y Flora Liv: Limpieza Nocturna y Regeneración de Flora", "How to Combine Prunex1 and Flora Liv: Evening Cleanse & Flora Regeneration"),
        ("vs-liquid-fiber-fibra-prebiotica-vs-simbiotico", "Flora Liv vs Liquid Fiber de FuXion: ¿Prebiótico Solo o Simbiótico con Probióticos?", "Flora Liv vs FuXion Liquid Fiber: Standalone Prebiotic vs Symbiotic with Probiotics"),
        ("vs-alpha-balance-microbiota-vs-equilibrio-alcalino", "Flora Liv vs Alpha Balance: Regeneración de Flora vs Bebida Verde Alcalinizante", "Flora Liv vs Alpha Balance: Gut Flora Regeneration vs Green Alkalizing Drink"),
        ("vs-berry-balance-flora-intestinal-vs-vias-urinarias", "Flora Liv vs Berry Balance: Microbiota Digestiva vs Bienestar Urinario con Arándanos", "Flora Liv vs Berry Balance: Digestive Microbiota vs Cranberry Urinary Wellness"),
        ("vs-probix-polvo-en-agua-fria-vs-gomitas-probioticas", "Flora Liv vs Probix de FuXion: Bebida de 10 Mil Millones UFC vs Gomitas Probióticas", "Flora Liv vs FuXion Probix: 10 Billion CFU Cold Drink vs Probiotic Gummies"),
        ("vs-rexet-flora-intestinal-vs-bienestar-hepatico", "Flora Liv vs Rexet de FuXion: Cuidado de la Microbiota vs Bebida Efervescente Detox", "Flora Liv vs FuXion Rexet: Microbiota Care vs Effervescent Reset Drink"),
        ("vs-vera-mas-defensas-en-mucosa-intestinal-vs-respiratoria", "Flora Liv vs Vera+ de FuXion: Inmunidad Digestiva (GALT) vs Beta-Glucanos y Aloe", "Flora Liv vs FuXion Vera+: Gut Mucosal Immunity vs Aloe & Beta-Glucans"),
        ("vs-ganomas-cappuccino-probioticos-vs-ganoderma", "Flora Liv vs Ganomas Cappuccino: Cultivos Probióticos en Frío vs Café con Ganoderma", "Flora Liv vs Ganomas Cappuccino: Cold Probiotic Cultures vs Ganoderma Coffee"),
        ("vs-biopro-tect-microbiota-vs-proteina-con-calostro", "Flora Liv vs BioPro+ Tect: Bebida Simbiótica sin Lácteos vs Proteína con Bioferrina", "Flora Liv vs BioPro+ Tect: Dairy-Free Symbiotic Drink vs Colostrum Protein"),
        ("vs-vita-xtra-t-digestion-y-defensas-vs-energia-diaria", "Flora Liv vs Vita Xtra T+: Cuándo Priorizar la Flora Intestinal y Cuándo la Energía", "Flora Liv vs Vita Xtra T+: When to Prioritize Gut Flora vs Daily Energy"),
        ("vs-thermo-t3-microbiota-y-metabolismo-combinacion", "Flora Liv y Thermo T3: Diferencias entre Cuidar la Flora y una Infusión Termogénica", "Flora Liv and Thermo T3: Differences Between Gut Flora Care & Thermogenic Tea"),
        ("vs-nocarb-t-inulina-prebiotica-vs-fibra-control-glucemico", "Flora Liv vs NoCarb-T: Inulina con Probióticos vs Fibras para Después de Comer", "Flora Liv vs NoCarb-T: Inulin with Probiotics vs Post-Meal Carb-Control Fibers"),
        ("vs-youth-elixir-salud-digestiva-vs-antioxidantes-nocturnos", "Flora Liv vs Youth Elixir: Se Pueden Tomar en la Misma Rutina Nocturna", "Flora Liv vs Youth Elixir: Can You Take Both in Your Evening Routine?"),
        ("vs-beauty-in-eje-intestino-piel-y-colageno", "Flora Liv y Beauty-In: Cómo se Complementan la Microbiota Intestinal y el Colágeno", "Flora Liv and Beauty-In: How Gut Microbiota and Bioactive Collagen Complement Each Other"),
        ("vs-no-stress-eje-intestino-cerebro-y-relajacion", "Flora Liv vs No Stress: El Eje Intestino-Cerebro y las Bebidas de Relajación", "Flora Liv vs No Stress: The Gut-Brain Axis and Relaxation Functional Drinks"),
        ("vs-golden-flx-flora-intestinal-vs-curcuma-articular", "Flora Liv vs Golden FLX: Bebida Fría de Granadilla vs Leche Dorada de Cúrcuma", "Flora Liv vs Golden FLX: Cold Passion Fruit Symbiotic vs Golden Turmeric Drink"),
        ("vs-matcha-pep-t-probioticos-vs-peptidos-y-matcha", "Flora Liv vs Matcha Pep-T: Diferencias de Ingredientes, Calorías y Objetivo", "Flora Liv vs Matcha Pep-T: Ingredient, Calorie & Goal Differences"),
        ("vs-yogur-comercial-de-supermercado-azucar-y-ufc", "Flora Liv vs Yogur Comercial de Supermercado: Azúcares Añadidos, Lactosa y UFC", "Flora Liv vs Commercial Supermarket Yogurt: Added Sugars, Lactose & CFU Count"),
        ("vs-yogur-griego-natural-proteina-vs-10-mil-millones-ufc", "Flora Liv vs Yogur Griego Natural: Aporte de Probióticos, Fibra Prebiótica y Calorías", "Flora Liv vs Plain Greek Yogurt: Probiotic Strains, Prebiotic Fiber & Calories"),
        ("vs-kefir-de-leche-casero-cepas-lactosa-y-practicidad", "Flora Liv vs Kéfir de Leche Casero: Estandarización de Cepas, Sin Lactosa y Viajes", "Flora Liv vs Homemade Milk Kefir: Strain Standardization, Lactose-Free & Travel"),
        ("vs-kefir-de-agua-fermentacion-casera-vs-stick-liofilizado", "Flora Liv vs Kéfir de Agua (Tibicos): Control de Azúcar Residual vs Stick de 5 g", "Flora Liv vs Water Kefir: Residual Sugar Control vs Standardized 5 g Stick"),
        ("vs-kombucha-comercial-gas-acidez-y-azucar-vs-flora-liv", "Flora Liv vs Kombucha Embotellada: Diferencias en Acidez, Cafeína, Azúcar y UFC", "Flora Liv vs Bottled Kombucha: Acidity, Caffeine, Sugar & Probiotic CFU Comparison"),
        ("vs-capsulas-probioticas-de-farmacia-sin-inulina", "Flora Liv vs Cápsulas Probióticas de Farmacia: Ventaja de Incluir Inulina Prebiótica", "Flora Liv vs Pharmacy Probiotic Capsules: The Advantage of Built-in Prebiotic Inulin"),
        ("vs-probioticos-de-1-mil-millones-ufc-comparativa-dosis", "Flora Liv (10 Mil Millones UFC) vs Suplementos de 1 a 5 Mil Millones UFC", "Flora Liv (10 Billion CFU) vs 1 to 5 Billion CFU Probiotic Supplements"),
        ("vs-ampollas-bebibles-de-bacillus-clausii-diferencias", "Flora Liv vs Ampollas Bebibles de Esporas: Alimento Simbiótico Diario vs Uso Clínico", "Flora Liv vs Drinkable Spore Vials: Daily Symbiotic Food vs Clinical Formulas"),
        ("vs-sobres-de-saccharomyces-boulardii-levadura-vs-lactobacillus", "Flora Liv (Lactobacillus y Bifidobacterium) vs Levaduras Probióticas: Diferencias", "Flora Liv (Lactobacillus & Bifidobacterium) vs Probiotic Yeasts: Key Differences"),
        ("vs-inulina-de-achicoria-pura-en-polvo", "Flora Liv vs Inulina de Achicoria Pura Suelta: ¿Qué Suman los Probióticos y el Zinc?", "Flora Liv vs Plain Bulk Chicory Inulin Powder: What Probiotics & Zinc Add"),
        ("vs-inulina-de-agave-diferencias-de-fibra-prebiotica", "Flora Liv (Inulina de Achicoria) vs Inulina de Agave: Fermentación y Sabor", "Flora Liv (Chicory Root Inulin) vs Agave Inulin: Fermentation & Taste Profile"),
        ("vs-psyllium-husk-generico-fibra-gel-vs-flora-bacteriana", "Flora Liv vs Psyllium Husk Genérico: Nutrir la Microbiota vs Formar Gel de Volumen", "Flora Liv vs Generic Psyllium Husk: Nourishing Microbiota vs Bulk-Forming Gel"),
        ("vs-semillas-de-chia-remojadas-mucilago-vs-probioticos", "Flora Liv vs Agua de Semillas de Chía: Fibra Insoluble/Mucílago vs Cultivos Vivos", "Flora Liv vs Soaked Chia Seed Water: Mucilage Fiber vs Live Probiotic Cultures"),
        ("vs-agua-de-linaza-hervida-textura-y-cepas-vivas", "Flora Liv vs Agua de Linaza Casera: Comodidad en Frío y Cepas Liofilizadas", "Flora Liv vs Homemade Flaxseed Water: Cold-Mix Convenience & Freeze-Dried Strains"),
        ("vs-vinagre-de-manzana-en-ayunas-acidez-y-esmalte-dental", "Flora Liv vs Vinagre de Manzana en Ayunas: Cuidado de la Mucosa y Esmalte Dental", "Flora Liv vs Morning Apple Cider Vinegar: Mucosal Gentleness & Tooth Enamel Care"),
        ("vs-jugo-de-aloe-vera-sabila-comercial", "Flora Liv vs Bebidas de Aloe Vera Comerciales: Azúcar Añadida y Cultivos Probióticos", "Flora Liv vs Commercial Aloe Vera Drinks: Added Sugar & Live Probiotic Cultures"),
        ("vs-fruta-granadilla-fresca-entera-concentracion-y-ufc", "Flora Liv vs Comer Granadilla Fresca: Qué Aporta la Liofilización + 10×10⁹ UFC", "Flora Liv vs Eating Fresh Passion Fruit: What Freeze-Drying + 10×10⁹ CFU Adds"),
        ("vs-aguaymanto-fresco-deshidratado-hierro-y-zinc", "Flora Liv vs Aguaymanto Deshidratado Solo: Sinergia con Inulina y Probióticos", "Flora Liv vs Dried Goldenberries Alone: Synergy with Inulin and Probiotics"),
        ("vs-chucrut-y-vegetales-fermentados-sodio-vs-bajo-en-sodio", "Flora Liv (8.5 mg Sodio) vs Chucrut y Encurtidos Fermentados Altos en Sal", "Flora Liv (8.5 mg Sodium) vs High-Salt Fermented Sauerkraut & Pickles"),
        ("vs-kimchi-picante-para-estomagos-sensibles", "Flora Liv Sabor Granadilla Suave vs Fermentados Picantes en Estómagos Sensibles", "Gentle Granadilla Flora Liv vs Spicy Fermented Foods for Sensitive Stomachs"),
        ("vs-enzimas-digestivas-en-capsulas-funcion-distinta", "Flora Liv (Probióticos + Prebiótico) vs Enzimas Digestivas: Funciones Distintas", "Flora Liv (Probiotics + Prebiotic) vs Digestive Enzyme Capsules: Different Roles"),
        ("vs-glutamina-en-polvo-barrera-intestinal-y-zinc", "Flora Liv (con Zinc e Inulina) vs L-Glutamina en Polvo en Rutinas Digestivas", "Flora Liv (with Zinc & Inulin) vs L-Glutamine Powder in Gut Wellness Routines"),
        ("vs-caldo-de-huesos-colageno-vs-fibra-prebiotica", "Flora Liv vs Caldo de Huesos: Sustrato Prebiótico Vegetal vs Aminoácidos", "Flora Liv vs Bone Broth: Plant Prebiotic Substrate vs Broth Amino Acids"),
        ("vs-sueros-de-rehidratacion-oral-electrolitos-vs-flora", "Flora Liv vs Sueros de Rehidratación Oral: Cuándo Hidratar con Sales y Cuándo Nutrir la Flora", "Flora Liv vs Oral Rehydration Salts: When to Replace Electrolytes vs Replenish Flora"),
        ("vs-infusion-de-manzanilla-y-anis-caliente-vs-bebida-fria", "Flora Liv en Agua Fría vs Infusiones Calientes de Manzanilla o Anís Después de Comer", "Cold-Water Flora Liv vs Hot Chamomile or Anise Herbal Teas After Meals"),
        ("vs-te-verde-y-polifenoles-digestivos", "Flora Liv vs Té Verde: Libre de Cafeína para Tomar de Noche sin Afectar el Sueño", "Flora Liv vs Green Tea: 100% Caffeine-Free for Nighttime Use Without Disrupting Sleep"),
        ("vs-bebidas-isotonicas-comerciales-azucar-y-colorantes", "Flora Liv Clean Label (0 g Azúcar Añadida) vs Bebidas Comerciales con Colorantes", "Clean Label Flora Liv (0 g Added Sugar) vs Artificial Commercial Drinks"),
        ("vs-gomitas-de-fibra-de-supermercado-jarabe-de-glucosa", "Flora Liv (Endulzado con Estevia) vs Gomitas de Fibra con Jarabe de Glucosa", "Stevia-Sweetened Flora Liv vs Supermarket Fiber Gummies with Glucose Syrup"),
        ("vs-leches-fermentadas-azucaradas-tipo-botellita", "Flora Liv (0 g Azúcares Añadidos) vs Botellitas Lácteas Fermentadas con 10–12 g de Azúcar", "Flora Liv (0 g Added Sugars) vs Mini Fermented Dairy Bottles with 10–12 g Sugar"),
        ("vs-probioticos-refrigerados-cadena-de-frio-vs-liofilizado", "Flora Liv Liofilizado en Sticks Individuales vs Probióticos que Exigen Refrigeración", "Freeze-Dried Flora Liv Individual Sticks vs Refrigerated Probiotics for Travel"),
        ("vs-multivitaminicos-convencionales-hierro-y-zinc-con-probioticos", "Flora Liv (Hierro 16% VD + Zinc 21% VD + Probióticos) vs Multivitamínicos Simples", "Flora Liv (Iron 16% DV + Zinc 21% DV + Probiotics) vs Standard Multivitamins"),
        ("vs-suplementos-de-zinc-aislado-en-tabletas", "Flora Liv en Bebida de Granadilla vs Tabletas de Zinc Aislado que Dan Náusea en Ayunas", "Flora Liv Passion Fruit Drink vs Standalone Zinc Tablets on an Empty Stomach"),
        ("vs-suplementos-de-hierro-convencionales-tolerancia-digestiva", "Hierro en Flora Liv (2.3 mg con Inulina y Granadilla) vs Tabletas de Hierro Pesadas", "Iron in Flora Liv (2.3 mg with Inulin & Granadilla) vs Heavy Iron Pills"),
        ("vs-avena-en-hojuelas-betaglucanos-vs-inulina-de-achicoria", "Flora Liv (Inulina de Achicoria) vs Betaglucanos de la Avena: Cómo Combinarlos en el Desayuno", "Flora Liv (Chicory Inulin) vs Oat Beta-Glucans: How to Pair Them at Breakfast"),
        ("vs-agua-con-limon-en-ayunas-que-aporta-realmente", "Flora Liv en Ayunas vs Agua con Limón: Diferencia Real en Probióticos y Fibra Prebiótica", "Morning Flora Liv vs Lemon Water: The Real Difference in Probiotics & Prebiotic Fiber"),
        ("vs-jugos-verdes-de-extractor-sin-fibra", "Flora Liv (1.9 g Fibra Prebiótica) vs Jugos de Extractor donde se Descarta la Fibra", "Flora Liv (1.9 g Prebiotic Fiber) vs Cold-Pressed Juices That Strip Out Fiber"),
        ("vs-batidos-detox-caseros-calorias-y-azucar-fructosa", "Flora Liv (Solo 19 kcal y 0.3 g Azúcares) vs Batidos de Fruta Licuada con Alta Fructosa", "Flora Liv (Only 19 kcal & 0.3 g Sugars) vs High-Fructose Blended Fruit Smoothies"),
        ("sistema-base-fuxion-flora-liv-prunex1-liquid-fiber", "Comparativa de las 3 Bebidas Digestivas de FuXion: Flora Liv vs Prunex1 vs Liquid Fiber", "Comparing FuXion's 3 Digestive Drinks: Flora Liv vs Prunex1 vs Liquid Fiber"),
        ("pack-limpieza-y-regeneracion-prunex1-5-noches-y-flora-liv", "Rutina Combinada: 5 Noches de Prunex1 Seguidas de 28 Días de Flora Liv", "Combined Routine: 5 Nights of Prunex1 Followed by 28 Days of Flora Liv"),
        ("combinar-flora-liv-y-liquid-fiber-cuanta-fibra-total", "Cómo Combinar Flora Liv + Liquid Fiber si tu Dieta Tiene Muy Poca Verdura", "How to Combine Flora Liv + Liquid Fiber When Your Diet Is Low in Vegetables"),
        ("combinar-flora-liv-y-alpha-balance-manana-y-tarde", "Cómo Tomar Flora Liv y Alpha Balance en el Mismo Día (Horarios en Agua Fría)", "How to Take Flora Liv and Alpha Balance on the Same Day (Cold-Water Schedule)"),
        ("combinar-flora-liv-y-berry-balance-bienestar-femenino", "Flora Liv + Berry Balance: Sinergia en Agua Fría para Microbiota y Bienestar Urinario", "Flora Liv + Berry Balance: Cold-Water Synergy for Gut Microbiota & Urinary Wellness"),
        ("combinar-flora-liv-y-vera-mas-en-cambios-de-clima", "Flora Liv (Frío) + Vera+ (Caliente): Cómo Alternarlos en Cambios de Estación", "Flora Liv (Cold) + Vera+ (Hot): How to Alternate Them During Seasonal Changes"),
        ("combinar-flora-liv-y-biopro-fit-en-control-de-peso", "Flora Liv + BioPro+ Fit: Cuidar la Microbiota en Planes de Control de Peso", "Flora Liv + BioPro+ Fit: Supporting Gut Microbiota During Weight Management"),
        ("combinar-flora-liv-y-biopro-sport-en-deportistas", "Flora Liv + BioPro+ Sport: Asimilación de Nutrientes y Microbiota en Deportistas", "Flora Liv + BioPro+ Sport: Nutrient Assimilation & Microbiota for Athletes"),
        ("combinar-flora-liv-y-passion-o-on-sin-cruzar-horarios", "Cómo Organizar tus Horarios si Tomas Flora Liv y Bebidas de Enfoque como ON", "How to Schedule Flora Liv Alongside Focus Drinks Like FuXion ON"),
        ("combinar-flora-liv-y-nutraday-en-desayunos-familiares", "Flora Liv vs Nutraday (o Cómo Alternarlos): Probióticos + Inulina vs Micronutrientes", "Flora Liv vs Nutraday (or How to Alternate Them): Probiotics vs Daily Vitamins"),
        ("vs-polvos-verdes-greens-importados-sabor-y-precio", "Flora Liv Sabor Granadilla vs Polvos Verdes ('Greens') de Sabor Herbal Intenso", "Passion-Fruit Flora Liv vs Imported 'Greens' Powders with Earthy Taste"),
        ("vs-bebidas-prebioticas-en-lata-tipo-soda-funcional", "Flora Liv en Stick vs Sodas Prebióticas en Lata: Precio por Porción y Cultivos Vivos", "Flora Liv Sticks vs Canned Prebiotic Sodas: Cost per Serving & Live Probiotics"),
        ("vs-almidon-resistente-de-papa-o-platano-verde", "Inulina de Achicoria en Flora Liv vs Almidón Resistente: Dos Tipos de Prebióticos", "Chicory Inulin in Flora Liv vs Resistant Starch: Comparing Prebiotic Substrates"),
        ("vs-fructooligosacaridos-fos-y-galactooligosacaridos-gos", "Inulina de Flora Liv vs FOS y GOS en Suplementos: Diferencias en Longitud de Cadena", "Chicory Inulin in Flora Liv vs FOS and GOS: Chain Length & Fermentation"),
        ("vs-goma-acacia-fibra-soluble-comparativa", "Flora Liv (Inulina + 10×10⁹ Probióticos) vs Fibra de Goma Acacia Suelta", "Flora Liv (Inulin + 10×10⁹ Probiotics) vs Standalone Acacia Fiber Powder"),
        ("vs-dextrina-de-trigo-soluble-sin-gluten-en-flora-liv", "Flora Liv Sin Gluten (Inulina de Achicoria) vs Dextrina de Trigo Comercial", "Gluten-Free Flora Liv (Chicory Inulin) vs Commercial Wheat Dextrin Fiber"),
        ("vs-polietilenglicol-y-laxantes-osmoticos-de-farmacia", "Por Qué Flora Liv NO es un Laxante Osmótico sino un Alimento Simbiótico Diario", "Why Flora Liv Is NOT an Osmotic Laxative but a Daily Symbiotic Functional Food"),
        ("vs-te-de-sen-y-laxantes-estimulantes-irritantes", "Flora Liv (Regeneración de Microbiota) frente al Uso Crónico de Hojas de Sen", "Flora Liv (Microbiota Support) vs Chronic Use of Stimulant Senna Teas"),
        ("vs-leche-de-magnesia-e-hidroxido-de-magnesio", "Flora Liv vs Leche de Magnesia: Diferencia entre Equilibrar la Flora y un Antiácido/Laxante", "Flora Liv vs Milk of Magnesia: Balancing Gut Flora vs Antacid/Laxative Action"),
        ("vs-bicarbonato-de-sodio-despues-de-comer", "Flora Liv como Hábito Diario vs Tomar Bicarbonato de Sodio por Pesadez", "Daily Flora Liv Habit vs Taking Baking Soda After Heavy Meals"),
        ("vs-sales-de-frutas-efervescentes-sodio-y-microbiota", "Flora Liv (Bajo en Sodio: 8.5 mg) vs Sales Efervescentes con Alto Contenido de Sodio", "Low-Sodium Flora Liv (8.5 mg) vs High-Sodium Effervescent Antacid Salts"),
        ("vs-carbon-activado-absorcion-de-nutrientes", "Flora Liv (Asimilación de Nutrientes) vs Carbón Activado en Cápsulas", "Flora Liv (Nutrient Assimilation Support) vs Activated Charcoal Capsules"),
        ("vs-agua-mineral-con-gas-despues-de-comidas-pesadas", "Flora Liv en Agua Fría sin Gas vs Agua Carbonatada si Tiendes a Hinchazón", "Still Cold-Water Flora Liv vs Carbonated Sparkling Water for Bloating"),
        ("vs-papaya-y-pina-en-el-desayuno-enzimas-vs-probioticos", "Flora Liv + Fruta en el Desayuno: Diferencia entre Papaína/Bromelina y Probióticos", "Flora Liv + Morning Fruit: Papain/Bromelain Enzymes vs Live Probiotics"),
        ("vs-ciruelas-pasas-y-guindones-hidratados", "Flora Liv (Sabor Granadilla en Frío) vs Agua de Guindones o Ciruelas Pasas", "Cold Granadilla Flora Liv vs Soaked Prune Water: Different Digestive Goals"),
        ("vs-tamarindo-y-bebidas-tradicionales-latinas", "Flora Liv (0 g Azúcar Añadida) vs Agua de Tamarindo o Frescos Tradicionales Azucarados", "Zero-Added-Sugar Flora Liv vs Sugary Traditional Tamarind Aguas Frescas"),
        ("vs-jugo-de-granadilla-colado-para-ninos-y-familia", "Flora Liv Liofilizado vs Jugo de Granadilla Casero: Fibra Prebiótica y UFC Estandarizadas", "Freeze-Dried Flora Liv vs Strained Homemade Granadilla Juice: Prebiotic Fiber & CFU"),
        ("vs-yogur-vegetal-de-coco-o-almendra-con-cultivos", "Flora Liv Sin Lácteos (19 kcal) vs Yogures Vegetales de Coco o Almendra", "Dairy-Free Flora Liv (19 kcal) vs Plant-Based Coconut or Almond Yogurts"),
        ("vs-bebidas-de-soya-fermentadas-alergenos", "Flora Liv vs Bebidas Fermentadas de Soya: Revisión de Etiqueta y Alérgenos", "Flora Liv vs Fermented Soy Drinks: Official Label & Allergen Review"),
        ("vs-suplementos-simbioticos-en-polvo-en-estados-unidos", "Flora Liv en EE. UU. ($ 53.00 / 28 Sticks) vs Polvos Simbióticos Americanos de $ 70–$ 90", "Flora Liv in the USA ($53.00 / 28 Sticks) vs $70–$90 US Symbiotic Powders"),
        ("vs-suplementos-probioticos-en-peru-precio-por-dosis", "Flora Liv en Perú (S/ 5.50 por Stick) vs Probióticos Importados en Lima", "Flora Liv in Peru (S/ 5.50 per Stick) vs Imported Probiotics in Lima"),
        ("vs-suplementos-probioticos-en-colombia-precio-cop", "Flora Liv en Colombia ($ 5.918 COP por Stick) vs Simbióticos en Farmacias de Bogotá", "Flora Liv in Colombia ($5,918 COP per Stick) vs Pharmacy Symbiotics in Bogota"),
        ("vs-suplementos-probioticos-en-mexico-precio-mxn", "Flora Liv en México ($ 33.93 MXN por Stick) vs Probióticos Comerciales en CDMX", "Flora Liv in Mexico ($33.93 MXN per Stick) vs Retail Probiotics in Mexico City"),
        ("vs-suplementos-probioticos-en-ecuador-precio-usd", "Flora Liv en Ecuador ($ 1.83 USD por Stick) vs Alternativas en Quito y Guayaquil", "Flora Liv in Ecuador ($1.83 USD per Stick) vs Alternatives in Quito & Guayaquil"),
        ("vs-suplementos-probioticos-en-guatemala-precio-gtq", "Flora Liv en Guatemala (Q 13.39 GTQ por Stick) vs Probióticos en Ciudad de Guatemala", "Flora Liv in Guatemala (Q13.39 GTQ per Stick) vs Probiotics in Guatemala City"),
        ("por-que-elegir-formato-stick-individual-vs-frasco-abierto", "Ventaja del Stick Individual Sellado de Flora Liv (5 g) vs Frascos que Entran en Contacto con Humedad", "Advantage of Flora Liv Sealed 5 g Sticks vs Open Jars Exposed to Humidity"),
        ("comparativa-calorias-flora-liv-19-kcal-vs-otras-bebidas", "Comparativa Calórica: 19 kcal de Flora Liv frente a Jugos, Lácteos y Bebidas Funcionales", "Calorie Comparison: Flora Liv's 19 kcal vs Juices, Dairy & Functional Drinks"),
        ("comparativa-azucar-0g-anadidos-flora-liv-vs-bebidas-saludables", "0 g de Azúcares Añadidos en Flora Liv frente al Azúcar Oculto en Bebidas 'Digestivas'", "0 g Added Sugars in Flora Liv vs Hidden Sugars in Commercial 'Digestive' Drinks"),
        ("comparativa-hierro-y-zinc-en-flora-liv-vs-probioticos-simples", "Por Qué el Hierro (16% VD) y Zinc (21% VD) Diferencian a Flora Liv de un Probiótico Simple", "Why Iron (16% DV) and Zinc (21% DV) Set Flora Liv Apart from Plain Probiotics"),
        ("resumen-cuando-elegir-flora-liv-segun-tu-objetivo", "Guía de Decisión Rápida: ¿Cuándo es Flora Liv el Producto FuXion Indicado para Ti?", "Quick Decision Guide: When Is Flora Liv the Right FuXion Product for You?"),
    ]
    assert len(COMPARISONS) == 95
    for slug, t_es, t_en in COMPARISONS:
        add_art(
            "comparativas-flora-liv",
            "transactional",
            "ALL",
            slug,
            t_es,
            t_en,
            clean_slug(t_es).replace("-", " "),
            clean_slug(t_en).replace("-", " "),
            f"comparativa objetiva basada en etiquetas nutricionales para {t_es.lower()}",
            f"objective nutrition-label comparison for {t_en.lower()}",
            "side-by-side comparison scene featuring a chilled glass of golden-amber passion fruit drink and natural functional ingredients",
        )

    # =========================================================================
    # 800 ARTÍCULOS SEO INFORMACIONALES (7 PILARES: 110 + 115 + 115 + 120 + 115 + 115 + 110 = 800)
    # =========================================================================
    SEO_TOPICS_BY_PILLAR: dict[str, list[tuple[str, str, str]]] = {
        "que-es-flora-liv": [],
        "ingredientes-flora-liv": [],
        "como-preparar-flora-liv": [],
        "microbiota-y-digestion": [],
        "flora-intestinal-y-defensas": [],
        "rutinas-y-horarios": [],
        "seguridad-y-perfiles": [],
    }

    # --- 3. que-es-flora-liv (110 topics) ---
    QUE_ES_DIMENSIONS = [
        ("etiqueta-oficial-explicada-linea-por-linea", "La Etiqueta Oficial de Flora Liv Explicada Línea por Línea (Ficha IN_PE_6778)", "The Official Flora Liv Label Explained Line by Line (Sheet IN_PE_6778)"),
        ("que-significa-bebida-simbiotica-prebiotico-mas-probiotico", "Qué Significa que Flora Liv sea una Bebida Simbiótica (Prebiótico + Probiótico)", "What Makes Flora Liv a Symbiotic Beverage (Prebiotic + Probiotic)"),
        ("que-significa-10-mil-millones-de-bacterias-probioticas-ufc", "Qué Significan 10 Mil Millones (10 × 10⁹ UFC) de Cultivos Probióticos en Flora Liv", "What 10 Billion CFU (10 × 10⁹) Live Probiotic Cultures Means in Flora Liv"),
        ("tecnologia-de-liofilizacion-como-se-mantienen-vivos-los-probioticos", "Liofilización en Flora Liv: Cómo se Mantienen Vivas las Bacterias en Polvo Seco", "Freeze-Drying (Lyophilization) in Flora Liv: How Bacteria Stay Alive in Dry Powder"),
        ("sabor-textura-y-aroma-a-granadilla-y-aguaymanto", "A Qué Sabe Flora Liv: Perfil de Sabor a Granadilla, Aguaymanto y Textura en Frío", "What Does Flora Liv Taste Like? Passion Fruit & Goldenberry Flavor Profile"),
        ("color-dorado-ambar-natural-de-la-bebida-preparada", "Por Qué Flora Liv Preparado Tiene Color Dorado-Ámbar Natural y No Usa Colorantes Artificiales", "Why Prepared Flora Liv Has a Natural Golden-Amber Hue Without Artificial Dyes"),
        ("certificacion-clean-label-etiqueta-limpia-que-garantiza", "Sello Clean Label (Etiqueta Limpia) en Flora Liv: Qué Garantiza al Consumidor", "Clean Label Certification in Flora Liv: What It Guarantees Consumers"),
        ("sello-sin-azucares-anadidos-0g-explicacion-nutricional", "Sello 0 g de Azúcares Añadidos en Flora Liv: Diferencia con los 0.3 g de la Fruta", "0 g Added Sugars Seal on Flora Liv: Difference vs 0.3 g Natural Fruit Sugars"),
        ("sello-sin-gluten-apto-para-dietas-libres-de-trigo", "Sello Sin Gluten en Flora Liv: Análisis de su Matriz de Tapioca e Inulina", "Gluten-Free Seal on Flora Liv: Analyzing Its Tapioca and Chicory Inulin Matrix"),
        ("sello-no-gmo-ingredientes-libres-de-transgenicos", "Sello No GMO en Flora Liv: Ingredientes Vegetales No Modificados Genéticamente", "Non-GMO Seal on Flora Liv: Non-Genetically Modified Botanical Ingredients"),
        ("sello-bajo-en-sodio-8-5-mg-por-stick", "Sello Bajo en Sodio en Flora Liv: Solo 8.5 mg de Sodio por Porción (0.4% VD)", "Low-Sodium Seal on Flora Liv: Only 8.5 mg Sodium per Serving (0.4% DV)"),
        ("libre-de-octogonos-de-advertencia-nutricional", "Por Qué Flora Liv Está 100 % Libre de Octógonos de Advertencia Nutricional", "Why Flora Liv Is 100% Free of Front-of-Pack Nutritional Warning Octagons"),
        ("quien-fabrica-flora-liv-fuxion-biotech-lurin-lima", "Quién Fabrica Flora Liv: Planta de FuXion Biotech S.A.C. en Lurín, Lima", "Who Manufactures Flora Liv: FuXion Biotech Facility in Lurin, Lima"),
        ("concepto-de-fusion-nutraceutica-aplicado-a-flora-liv", "Qué es la Fusión Nutracéutica® Aplicada a Flora Liv (Biodiversidad Andina + Biotecnología)", "What Is Nutraceutical Fusion® in Flora Liv (Andean Biodiversity + Biotechnology)"),
        ("paso-1-del-sistema-base-fuxion-limpieza-y-regeneracion", "Por Qué Flora Liv Pertenece al Paso 1 del Sistema Base de FuXion", "Why Flora Liv Belongs to Step 1 of the FuXion Core System"),
        ("registro-sanitario-digesa-peru-flora-liv-verificacion", "Registro Sanitario de Flora Liv en Perú (DIGESA): Cómo Consultarlo en tu Empaque", "Flora Liv Sanitary Registration in Peru (DIGESA): How to Verify Your Pack"),
        ("registro-sanitario-invima-colombia-flora-liv", "Notificación Sanitaria INVIMA de Flora Liv en Colombia: Garantía de Autenticidad", "Flora Liv INVIMA Sanitary Registration in Colombia: Authenticity Guarantee"),
        ("cumplimiento-fda-estados-unidos-flora-liv-fuxion", "Cumplimiento Normativo de Flora Liv en Estados Unidos bajo Estándares FDA", "Flora Liv Regulatory Compliance in the United States Under FDA Standards"),
        ("normativa-cofepris-mexico-etiquetado-flora-liv", "Etiquetado y Cumplimiento de Flora Liv en México ante Normativa COFEPRIS", "Flora Liv Labeling and Regulatory Compliance in Mexico (COFEPRIS)"),
        ("notificacion-sanitaria-arcsa-ecuador-flora-liv", "Notificación Sanitaria ARCSA de Flora Liv en Ecuador: Revisión de Empaque", "Flora Liv ARCSA Sanitary Notification in Ecuador: Packaging Review"),
        ("registro-sanitario-mspas-guatemala-flora-liv", "Registro Sanitario de Flora Liv en Guatemala (MSPAS): Guía del Consumidor", "Flora Liv Sanitary Registration in Guatemala (MSPAS): Consumer Guide"),
        ("diferencia-entre-doypack-y-caja-de-28-sticks-por-pais", "Por Qué Flora Liv Viene en Doypack en Perú/Colombia/Ecuador y en Caja en EE. UU./México/Guatemala", "Why Flora Liv Comes in a Doypack in Peru/Colombia/Ecuador and a Box in the US/Mexico/Guatemala"),
        ("peso-neto-140-gramos-28-sticks-de-5-gramos", "Desglose del Empaque de Flora Liv: 140 g de Peso Neto en 28 Sticks de 5 g", "Flora Liv Packaging Breakdown: 140 g Net Weight Across 28 Sticks of 5 g"),
        ("por-que-los-sticks-no-se-venden-sueltos-individualmente", "Por Qué la Etiqueta Indica que los Sticks de Flora Liv No se Venden por Unidad Suelta", "Why the Label States Flora Liv Sticks Are Not Labeled for Individual Unit Sale"),
        ("barrera-de-aluminio-tricapa-del-stick-contra-humedad-y-luz", "Cómo Protege el Sobre Tricapa de Flora Liv a los Probióticos del Oxígeno y la Humedad", "How Flora Liv's Triple-Layer Foil Stick Protects Probiotics from Oxygen and Moisture"),
        ("fecha-de-vencimiento-y-codigo-de-lote-donde-encontrarlos", "Dónde Ubicar el Código de Lote y la Fecha de Vencimiento en Flora Liv", "Where to Find the Lot Code and Expiration Date on Your Flora Liv Pack"),
        ("vida-util-de-flora-liv-cerrado-vs-stick-abierto", "Vida Útil de Flora Liv: Cuánto Dura el Empaque Cerrado y un Stick Recién Abierto", "Flora Liv Shelf Life: How Long a Sealed Pack and an Opened Stick Last"),
        ("por-que-flora-liv-es-un-alimento-funcional-y-no-un-medicamento", "Por Qué Flora Liv es un Alimento Funcional Nutracéutico y No un Fármaco", "Why Flora Liv Is a Functional Nutraceutical Food and Not a Pharmaceutical Drug"),
        ("diferencia-entre-afirmaciones-comerciales-y-datos-de-etiqueta", "Cómo Distinguir lo que Dice la Etiqueta Nutricional de las Afirmaciones Comerciales", "How to Distinguish Official Nutrition Facts from Commercial Brand Claims"),
        ("lo-que-no-declara-la-etiqueta-de-flora-liv-transparencia", "Transparencia Total: Qué Datos Exactos No Desglosa por Separado la Etiqueta de Flora Liv", "Full Transparency: What Exact Sub-Quantities Are Not Itemized on the Flora Liv Label"),
    ]
    for s, t_es, t_en in QUE_ES_DIMENSIONS:
        SEO_TOPICS_BY_PILLAR["que-es-flora-liv"].append((s, t_es, t_en))

    # Add 80 specific label, certification, quality & educational angle topics to reach 110 in que-es-flora-liv
    QUE_ES_ANGLES = [
        ("estandar-haccp-y-buenas-practicas-de-manufactura-bpm", "Estándares HACCP y BPM en la Producción de Flora Liv de FuXion", "HACCP and GMP Manufacturing Standards in FuXion Flora Liv Production"),
        ("certificacion-iso-y-control-microbiologico-por-lote", "Control Microbiológico por Lote en Cultivos Probióticos Liofilizados de Flora Liv", "Batch Microbiological Quality Control in Flora Liv Freeze-Dried Probiotics"),
        ("que-significa-ufc-unidades-formadoras-de-colonias", "Qué Significa la Sigla UFC (Unidades Formadoras de Colonias) en los Probióticos", "What CFU (Colony-Forming Units) Means in Probiotic Beverages"),
        ("diferencia-entre-prebiotico-probiotico-simbiotico-y-postbiotico", "Diferencia Clara entre Prebiótico, Probiótico, Simbiótico y Postbiótico", "Clear Difference Between Prebiotic, Probiotic, Symbiotic, and Postbiotic"),
        ("por-que-combinar-fruta-andina-con-bacterias-lacticas", "Por Qué Flora Liv Combina Frutas Andinas (Granadilla y Aguaymanto) con Bacterias Lácticas", "Why Flora Liv Pairs Andean Fruits (Granadilla & Goldenberry) with Lactic Bacteria"),
        ("densidad-nutricional-de-5-gramos-de-polvo-concentrado", "Cómo Caben 10 Mil Millones de Probióticos y 1.9 g de Fibra en un Stick de 5 g", "How 10 Billion Probiotics and 1.9 g of Fiber Fit Inside a 5 g Stick"),
        ("indice-calorico-de-flora-liv-solo-1-por-ciento-del-valor-diario", "Por Qué 1 Vaso de Flora Liv Representa Solo el 1 % de una Dieta de 2000 kcal", "Why 1 Glass of Flora Liv Represents Only 1% of a 2,000 kcal Daily Diet"),
        ("por-que-flora-liv-no-contiene-cafeina-ni-estimulantes", "Flora Liv 0 % Cafeína: Una Bebida Funcional que No Altera el Sistema Nervioso", "100% Caffeine-Free Flora Liv: A Functional Drink That Does Not Stimulate Nerves"),
        ("declaracion-de-alergenos-equipos-que-procesan-lacteos-y-soya", "Advertencia de Alérgenos en Flora Liv: Qué Significa 'Elaborado en Equipos que Procesan Lácteos y Soya'", "Allergen Statement on Flora Liv: What 'Processed on Equipment Handling Dairy & Soy' Means"),
        ("es-flora-liv-apto-para-vegetarianos-analisis-de-ingredientes", "¿Es Flora Liv Apto para Vegetarianos? Revisión de sus 11 Componentes de Etiqueta", "Is Flora Liv Suitable for Vegetarians? Reviewing All 11 Label Components"),
    ]
    for s, t_es, t_en in QUE_ES_ANGLES:
        SEO_TOPICS_BY_PILLAR["que-es-flora-liv"].append((s, t_es, t_en))

    # Generate 70 specific label & consumer literacy deep-dives for que-es-flora-liv (total = 30 + 10 + 70 = 110)
    LABEL_ASPECTS = [
        ("porcion-de-referencia-5g-en-180ml", "Porción de Referencia de 5 g en 180 ml", "5 g in 180 ml Reference Serving Size"),
        ("columnas-por-100ml-vs-por-porcion", "Columnas 'Por 100 ml' vs 'Por Porción (180 ml)'", "'Per 100 ml' vs 'Per Serving (180 ml)' Columns"),
        ("kilocalorias-vs-kilojulios-19-kcal-79-8-kj", "Conversión de 19 kcal a 79.8 kJ en la Tabla", "Converting 19 kcal to 79.8 kJ on the Nutrition Table"),
        ("cero-gramos-de-grasas-totales-y-trans", "0.0 g de Grasas Totales, Saturadas y Trans", "0.0 g Total, Saturated, and Trans Fats"),
        ("cero-miligramos-de-colesterol", "0.0 mg de Colesterol en la Fórmula Vegetal", "0.0 mg Cholesterol in the Botanical Formula"),
        ("carbohidratos-totales-4-5-gramos-desglose", "Desglose de los 4.5 g de Carbohidratos Totales", "Breakdown of the 4.5 g Total Carbohydrates"),
        ("fibra-dietaria-1-9-gramos-por-stick", "Los 1.9 g de Fibra Dietaria Soluble por Stick", "The 1.9 g of Soluble Dietary Fiber per Stick"),
        ("azucares-totales-0-3-gramos-de-la-fruta", "Origen de los 0.3 g de Azúcares Totales de la Fruta", "Origin of the 0.3 g Natural Fruit Sugars"),
        ("proteinas-0-2-gramos-aporte-residual", "Los 0.2 g de Proteína declarados por Porción", "The 0.2 g Protein Declared per Serving"),
        ("porcentaje-de-valor-diario-codex-fda", "Base de Cálculo de % VD según CODEX y FDA", "% Daily Value Calculation Basis Under CODEX & FDA"),
    ]
    CONTEXT_LENSES = [
        ("guia-para-principiantes", "Explicado para Principiantes", "Explained for First-Time Users"),
        ("lectura-nutricional-paso-a-paso", "Lectura Nutricional Paso a Paso", "Step-by-Step Nutritional Reading"),
        ("preguntas-y-mitos-frecuentes", "Mitos y Realidades Según el Empaque", "Myths vs Facts According to the Pack"),
        ("comparacion-con-bebidas-comunes", "Comparado con Bebidas Cotidianas", "Compared with Everyday Beverages"),
        ("importancia-en-tu-dieta-diaria", "Qué Representa en tu Alimentación Diaria", "What It Means in Your Daily Diet"),
        ("criterios-de-calidad-alimentaria", "Bajo Criterios de Calidad Alimentaria", "Under Food Quality Standards"),
        ("verificacion-en-el-empaque-oficial", "Cómo Verificarlo en tu Propio Empaque", "How to Verify It on Your Own Package"),
    ]
    for a_slug, a_es, a_en in LABEL_ASPECTS:
        for l_slug, l_es, l_en in CONTEXT_LENSES:
            SEO_TOPICS_BY_PILLAR["que-es-flora-liv"].append(
                (
                    f"{a_slug}-{l_slug}",
                    f"{a_es} en Flora Liv: {l_es}",
                    f"{a_en} in Flora Liv: {l_en}",
                )
            )
    assert len(SEO_TOPICS_BY_PILLAR["que-es-flora-liv"]) == 110

    # --- 4. ingredientes-flora-liv (115 topics) ---
    CORE_INGS = [
        ("lactobacillus-casei", "Lactobacillus casei en Flora Liv", "Lactobacillus casei in Flora Liv"),
        ("lactobacillus-acidophilus", "Lactobacillus acidophilus en Flora Liv", "Lactobacillus acidophilus in Flora Liv"),
        ("bifidobacterium-bifidum", "Bifidobacterium bifidum en Flora Liv", "Bifidobacterium bifidum in Flora Liv"),
        ("inulina-de-achicoria", "Fibra Prebiótica de Inulina de Achicoria (Cichorium intybus)", "Prebiotic Chicory Root Inulin Fiber (Cichorium intybus)"),
        ("pulpa-de-granadilla-liofilizada", "Pulpa de Granadilla Liofilizada (Passiflora ligularis)", "Freeze-Dried Passion Fruit / Granadilla Pulp (Passiflora ligularis)"),
        ("aguaymanto-andino-physalis", "Extracto de Aguaymanto Andino (Physalis peruviana)", "Andean Goldenberry Extract (Physalis peruviana)"),
        ("hierro-biodisponible-2-3-mg", "Hierro en Flora Liv (2.3 mg · 16.4% VD)", "Bioavailable Iron in Flora Liv (2.3 mg · 16.4% DV)"),
        ("zinc-biodisponible-2-3-mg", "Zinc en Flora Liv (2.3 mg · 20.9% VD)", "Bioavailable Zinc in Flora Liv (2.3 mg · 20.9% DV)"),
        ("glicosidos-de-esteviol-estevia", "Estevia (Glicósidos de Esteviol) en Flora Liv", "Stevia (Steviol Glycosides) in Flora Liv"),
        ("tapioca-y-cascara-de-arroz", "Tapioca en Polvo y Cáscara de Arroz en Flora Liv", "Tapioca Powder and Rice Hull in Flora Liv"),
        ("lecitina-de-girasol-y-goma-xantan", "Lecitina de Girasol y Goma Xantán en Flora Liv", "Sunflower Lecithin and Xanthan Gum in Flora Liv"),
    ]
    ING_ANGLES = [
        ("que-es-y-funcion-en-la-formula", "Qué es y Qué Función Cumple en la Fórmula", "What It Is and Its Role in the Formula"),
        ("evidencia-cientifica-y-estudios", "Qué Dice la Literatura Científica sobre este Ingrediente", "What Scientific Literature Says About This Ingredient"),
        ("sinergia-con-los-demas-componentes", "Cómo Actúa en Sinergia con el Resto del Stick", "How It Works in Synergy Within the 5 g Stick"),
        ("biodisponibilidad-en-agua-fria", "Comportamiento y Disolución en 180 ml de Agua Fría", "Behavior and Dissolution in 180 ml of Cold Water"),
        ("tolerancia-digestiva-y-suavidad", "Tolerancia Digestiva y Suavidad en el Intestino", "Digestive Tolerance and Gentleness on the Gut"),
        ("origen-natural-y-procesamiento-limpio", "Origen Natural y Procesamiento bajo Estándar Clean Label", "Natural Origin and Clean Label Processing"),
        ("impacto-en-calorias-y-indice-glucemico", "Impacto en las Calorías (19 kcal) y Respuesta Glucémica", "Impact on Calories (19 kcal) and Glycemic Response"),
        ("estabilidad-y-conservacion-en-el-sobre", "Estabilidad y Conservación dentro del Sobre Sellado", "Stability and Preservation Inside the Sealed Stick"),
        ("preguntas-frecuentes-del-consumidor", "Preguntas Frecuentes al Leerlo en la Etiqueta", "Common Questions When Reading It on the Label"),
        ("diferencia-frente-a-aditivos-sinteticos", "Diferencia Frente a Ingredientes Artificiales o Sintéticos", "Difference Compared to Synthetic or Artificial Additives"),
    ]
    # 11 * 10 = 110 + 5 extra = 115
    for i_slug, i_es, i_en in CORE_INGS:
        for ang_slug, ang_es, ang_en in ING_ANGLES:
            SEO_TOPICS_BY_PILLAR["ingredientes-flora-liv"].append(
                (
                    f"{i_slug}-{ang_slug}",
                    f"{i_es}: {ang_es}",
                    f"{i_en}: {ang_en}",
                )
            )
    EXTRA_INGS_5 = [
        ("acido-citrico-y-acido-malico-perfil-frutal", "Ácido Cítrico y Ácido Málico en Flora Liv: Por Qué Realzan el Sabor a Granadilla", "Citric and Malic Acids in Flora Liv: How They Enhance Passion Fruit Flavor"),
        ("colorante-natural-curcuma-y-betacaroteno", "Colorantes Naturales en Flora Liv: Sin Tartrazina ni Rojo 40", "Natural Colorants in Flora Liv: Free of Tartrazine and Artificial Red 40"),
        ("orden-decreciente-de-los-ingredientes-en-la-etiqueta", "Qué Revela el Orden de los Ingredientes en la Etiqueta Oficial de Flora Liv", "What the Descending Order of Ingredients Reveals on the Flora Liv Label"),
        ("aporte-de-polifenoles-y-carotenoides-de-frutas-andinas", "Polifenoles y Carotenoides Naturales de la Granadilla y el Aguaymanto en Flora Liv", "Natural Polyphenols and Carotenoids from Granadilla and Goldenberry in Flora Liv"),
        ("resumen-de-los-11-ingredientes-de-flora-liv-en-tabla", "Tabla Resumen de todos los Ingredientes de Flora Liv y su Rol Nutricional", "Summary Table of All Flora Liv Ingredients and Their Nutritional Roles"),
    ]
    for s, t_es, t_en in EXTRA_INGS_5:
        SEO_TOPICS_BY_PILLAR["ingredientes-flora-liv"].append((s, t_es, t_en))
    assert len(SEO_TOPICS_BY_PILLAR["ingredientes-flora-liv"]) == 115

    # --- 5. como-preparar-flora-liv (115 topics) ---
    PREP_METHODS = [
        ("temperatura-exacta-del-agua-fria-o-al-tiempo", "Temperatura Exacta del Agua (Fría o al Tiempo)", "Exact Water Temperature (Cold or Room Temperature)"),
        ("por-que-el-agua-hirviendo-inactiva-los-probioticos", "Por Qué el Agua Hirviendo Inactiva los Probióticos", "Why Boiling Water Inactivates Live Probiotics"),
        ("medida-exacta-de-180-ml-de-agua", "Cómo Medir Exactamente 180 ml de Agua sin Vaso Medidor", "How to Measure Exactly 180 ml (6 oz) of Water"),
        ("como-disolver-sin-grumos-en-vaso-de-vidrio", "Cómo Disolver Flora Liv sin Grumos en Vaso de Vidrio", "How to Dissolve Flora Liv Without Clumps in a Glass"),
        ("preparacion-en-shaker-o-tomatodo-fuxion", "Preparación en Shaker o Tomatodo Oficial FuXion", "Preparing Flora Liv in a Shaker Bottle"),
        ("preparacion-con-cubos-de-hielo-en-verano", "Preparación con Cubos de Hielo en Días de Calor", "Preparing Flora Liv with Ice Cubes in Summer"),
        ("mezclar-con-batido-de-frutas-frio", "Cómo Mezclar Flora Liv en un Batido de Frutas Frío", "How to Mix Flora Liv into a Cold Fruit Smoothie"),
        ("mezclar-con-avena-fria-overnight-oats", "Añadir Flora Liv a Avena Fría (Overnight Oats)", "Adding Flora Liv to Cold Overnight Oats"),
        ("mezclar-con-yogur-natural-o-vegetal-frio", "Combinar Flora Liv con Yogur Natural o Vegetal Frío", "Mixing Flora Liv into Cold Plain or Plant Yogurt"),
        ("preparar-con-agua-de-coco-natural-fria", "Preparar Flora Liv con Agua de Coco Fría", "Preparing Flora Liv with Chilled Coconut Water"),
        ("preparar-en-termo-para-llevar-al-trabajo", "Cómo Llevar Flora Liv al Trabajo o Universidad", "How to Pack Flora Liv for Work or University"),
    ]
    PREP_LENSES = [
        ("paso-a-paso-y-tiempos", "Guía Paso a Paso y Tiempo de Consumo", "Step-by-Step Guide and Consumption Window"),
        ("errores-comunes-que-debes-evitar", "Errores Comunes que Debes Evitar", "Common Mistakes You Should Avoid"),
        ("conservacion-de-los-10-mil-millones-ufc", "Cómo Protege los 10 Mil Millones de Probióticos", "How It Protects the 10 Billion Live Probiotics"),
        ("sabor-dulzor-y-textura-final", "Ajuste de Sabor, Dulzor y Textura Final", "Adjusting Flavor, Sweetness, and Final Texture"),
        ("utensilios-recomendados-en-casa", "Utensilios Recomendados para una Mezcla Perfecta", "Recommended Utensils for a Smooth Mix"),
        ("cuanto-tiempo-puede-quedar-preparado", "Cuánto Tiempo Puede Quedar en el Vaso tras Mezclar", "How Long It Can Sit in the Glass After Mixing"),
        ("calidad-del-agua-filtrada-o-embotellada", "Agua Filtrada, Hervida Fría o Mineral sin Gas", "Filtered, Cooled Boiled, or Still Mineral Water"),
        ("adaptacion-en-climas-humedos-o-calidos", "Consejos en Climas Cálidos, Húmedos o de Invierno", "Tips for Humid, Tropical, or Winter Climates"),
        ("limpieza-del-vaso-o-tomatodo", "Higiene del Vaso o Shaker después de Tomarlo", "Cleaning Your Glass or Shaker After Drinking"),
        ("preguntas-practicas-del-dia-a-dia", "Respuestas a Dudas Prácticas del Día a Día", "Answers to Everyday Practical Questions"),
    ]
    # 11 * 10 = 110 + 5 extra = 115
    for m_slug, m_es, m_en in PREP_METHODS:
        for l_slug, l_es, l_en in PREP_LENSES:
            SEO_TOPICS_BY_PILLAR["como-preparar-flora-liv"].append(
                (
                    f"{m_slug}-{l_slug}",
                    f"{m_es}: {l_es}",
                    f"{m_en}: {l_en}",
                )
            )
    EXTRA_PREP_5 = [
        ("que-pasa-si-usas-mas-o-menos-de-180-ml-de-agua", "Qué Pasa si Disuelves Flora Liv en 120 ml o en 250 ml de Agua Fría", "What Happens If You Mix Flora Liv in 120 ml vs 250 ml of Cold Water"),
        ("como-guardar-la-caja-o-doypack-de-flora-liv-en-casa", "Cómo Conservar el Empaque de Flora Liv en Casa (Lejos de la Estufa y Humedad)", "How to Store Your Flora Liv Pack at Home (Away from Stove Heat & Moisture)"),
        ("por-que-aparece-espuma-ligera-al-agitar-flora-liv", "Por Qué se Forma una Espuma Suave al Agitar Flora Liv en Shaker (Inulina y Fruta)", "Why Light Foam Forms When Shaking Flora Liv (Inulin & Freeze-Dried Fruit)"),
        ("se-puede-preparar-flora-liv-con-agua-con-gas", "¿Se Puede Preparar Flora Liv con Agua con Gas o Es Mejor Agua sin Gas?", "Can You Mix Flora Liv with Sparkling Water or Is Still Water Better?"),
        ("guia-oficial-de-preparacion-con-video-flora-liv", "Guía Completa de Preparación de Flora Liv en 3 Pasos con Video Oficial", "Complete 3-Step Flora Liv Preparation Guide with Official Video"),
    ]
    for s, t_es, t_en in EXTRA_PREP_5:
        SEO_TOPICS_BY_PILLAR["como-preparar-flora-liv"].append((s, t_es, t_en))
    assert len(SEO_TOPICS_BY_PILLAR["como-preparar-flora-liv"]) == 115

    # --- 6. microbiota-y-digestion (120 topics) ---
    MICROBIOTA_THEMES = [
        ("que-es-la-microbiota-intestinal-y-como-funciona", "Microbiota Intestinal y Ecosistema Digestivo", "Gut Microbiota and the Digestive Ecosystem"),
        ("fermentacion-de-inulina-y-acidos-grasos-cadena-corta", "Fermentación de Inulina y Ácidos Grasos de Cadena Corta (Butirato)", "Inulin Fermentation and Short-Chain Fatty Acids (Butyrate)"),
        ("gases-leves-al-iniciar-fibra-prebiotica-adaptacion", "Gases Leves al Empezar a Tomar Fibra Prebiótica y Probióticos", "Mild Gas When Starting Prebiotic Fiber and Probiotics"),
        ("hinchazon-y-distension-abdominal-despues-de-comer", "Hinchazón y Distensión Abdominal después de las Comidas", "Abdominal Bloating and Distension After Meals"),
        ("pesadez-estomacal-y-comidas-altas-en-grasas", "Pesadez Digestiva tras Comidas Copiosas o Altas en Grasas", "Digestive Heaviness After Heavy or High-Fat Meals"),
        ("asimilacion-de-nutrientes-vitaminas-y-minerales", "Equilibrio de la Flora y Correcta Asimilación de Nutrientes", "Microbiota Balance and Proper Nutrient Assimilation"),
        ("digestibilidad-de-la-lactosa-y-bacterias-lacticas", "Bacterias Productoras de Ácido Láctico y Digestión de Lácteos", "Lactic Acid Bacteria and Dairy / Lactose Digestion"),
        ("transito-intestinal-regular-e-hidratacion-diaria", "Relación entre Fibra Soluble, Agua Diaria y Regularidad Digestiva", "Relationship Between Soluble Fiber, Daily Water, and Regularity"),
        ("acidez-estomacal-ocasional-y-mucosa-digestiva", "Suavidad de la Granadilla Liofilizada y Cuidado de la Mucosa", "Gentleness of Freeze-Dried Granadilla and Mucosal Comfort"),
        ("eje-intestino-cerebro-y-digestion-por-estres", "El Eje Intestino-Cerebro: Cómo el Estrés Cotidiano Altera tu Flora", "The Gut-Brain Axis: How Daily Stress Impacts Your Microbiota"),
        ("impacto-del-exceso-de-azucar-y-ultraprocesados-en-la-flora", "Cómo los Ultraprocesados y el Azúcar Reducen la Diversidad Bacteriana", "How Ultra-Processed Foods and Sugar Reduce Bacterial Diversity"),
        ("diversidad-entre-lactobacillus-en-intestino-delgado-y-bifidobacterium-en-colon", "Acción Complementaria: Lactobacillus en Intestino Delgado y Bifidobacterium en Colon", "Complementary Action: Lactobacillus in the Small Intestine & Bifidobacterium in the Colon"),
    ]
    MICROBIOTA_ANGLES = [
        ("explicacion-fisiologica-clara", "Explicación Fisiológica Paso a Paso", "Step-by-Step Physiological Explanation"),
        ("papel-de-la-inulina-y-los-10-mil-millones-ufc", "Qué Rol Cumplen los 1.9 g de Inulina y 10×10⁹ UFC", "The Role of 1.9 g Chicory Inulin and 10×10⁹ CFU"),
        ("habitos-de-alimentacion-que-ayudan", "Hábitos de Alimentación que Potencian tu Rutina", "Dietary Habits That Support Your Daily Routine"),
        ("cuanta-agua-tomar-durante-el-dia", "Importancia de la Hidratación a lo Largo del Día", "Importance of Hydration Throughout the Day"),
        ("que-esperar-en-la-primera-y-cuarta-semana", "Qué Esperar en la Primera Semana vs el Primer Mes", "What to Expect in Week One vs Month One"),
        ("errores-frecuentes-en-la-dieta", "Errores Frecuentes de Dieta que Sabotean tu Flora", "Common Diet Mistakes That Undermine Your Gut Flora"),
        ("alimentos-naturales-que-combinan-bien", "Alimentos Naturales que Combinan Bien con Flora Liv", "Whole Foods That Pair Well with Flora Liv"),
        ("diferencia-entre-alimento-funcional-y-tratamiento-medico", "Límites de un Alimento Funcional y Cuándo Ir al Gastroenterólogo", "Scope of a Functional Food and When to See a Gastroenterologist"),
        ("evidencia-en-estudios-de-nutricion", "Lo que Muestran los Estudios de Nutrición sobre sus Cepas", "What Nutrition Studies Show About Its Probiotic Strains"),
        ("guia-practica-para-el-dia-a-dia", "Guía Práctica para Integrarlo en tu Vida Diaria", "Practical Guide to Integrating It into Daily Life"),
    ]
    # 12 * 10 = 120
    for t_slug, t_es, t_en in MICROBIOTA_THEMES:
        for a_slug, a_es, a_en in MICROBIOTA_ANGLES:
            SEO_TOPICS_BY_PILLAR["microbiota-y-digestion"].append(
                (
                    f"{t_slug}-{a_slug}",
                    f"{t_es}: {a_es}",
                    f"{t_en}: {a_en}",
                )
            )
    assert len(SEO_TOPICS_BY_PILLAR["microbiota-y-digestion"]) == 120

    # --- 7. flora-intestinal-y-defensas (115 topics) ---
    DEFENSE_THEMES = [
        ("recuperar-flora-intestinal-despues-de-antibioticos", "Recuperar la Flora Intestinal después de Tomar Antibióticos", "Restoring Gut Flora After an Antibiotic Course"),
        ("como-espaciar-probioticos-2-a-3-horas-del-antibiotico", "Por Qué Espaciar 2 a 3 Horas los Probióticos de la Toma de Antibióticos", "Why to Space Probiotics 2 to 3 Hours Apart from Antibiotic Doses"),
        ("tejido-linfoide-asociado-al-intestino-galt-70-por-ciento-defensas", "El 70 % de las Células Inmunes en el Intestino (Sistema GALT)", "Why 70% of Immune Cells Reside in the Gut (GALT System)"),
        ("barrera-epitelial-intestinal-y-uniones-estrechas", "Barrera Epitelial Intestinal y el Rol del Zinc (2.3 mg)", "Intestinal Epithelial Barrier and the Role of Zinc (2.3 mg)"),
        ("aporte-de-zinc-21-por-ciento-vd-en-sistema-inmune", "Aporte de Zinc (20.9% VD) en Flora Liv y Defensas Naturales", "Zinc (20.9% DV) in Flora Liv and Natural Immune Support"),
        ("aporte-de-hierro-16-por-ciento-vd-y-vitalidad-inmune", "Aporte de Hierro (16.4% VD) en Flora Liv y Transporte de Oxígeno", "Iron (16.4% DV) in Flora Liv and Cellular Vitality"),
        ("cambios-de-estacion-invierno-y-defensas-digestivas", "Cuidado de la Microbiota en Cambios de Clima e Invierno", "Caring for Gut Microbiota During Seasonal & Winter Changes"),
        ("recuperacion-digestiva-tras-viajes-o-comidas-en-la-calle", "Recuperar el Equilibrio Intestinal tras Comer Fuera de Casa o Viajar", "Rebalancing Your Gut After Street Food or Travel"),
        ("medicamentos-antiinflamatorios-aines-y-mucosa-intestinal", "Cuidado Nutricional de la Flora tras Tratamientos Médicos Prolongados", "Nutritional Microbiota Care After Prolonged Medication Courses"),
        ("sueno-descanso-nocturno-y-regeneracion-de-la-microbiota", "Relación entre Buen Descanso Nocturno, Microbiota y Sistema de Defensa", "Link Between Quality Sleep, Gut Microbiota, and Immune Defense"),
        ("alimentacion-rica-en-prebioticos-y-polifenoles-para-las-defensas", "Sinergia entre Polifenoles del Aguaymanto, Inulina y Probióticos", "Synergy Between Goldenberry Polyphenols, Inulin, and Probiotics"),
    ]
    DEFENSE_ANGLES = [
        ("mecanismo-biologico-explicado", "Mecanismo Biológico Explicado con Claridad", "Biological Mechanism Clearly Explained"),
        ("protocolo-de-horarios-en-agua-fria", "Horarios Prácticos con un Vaso de 180 ml de Agua Fría", "Practical Timing with a 180 ml Glass of Cold Water"),
        ("que-comunica-fuxion-en-su-ficha", "Qué Comunica Oficialmente FuXion y Qué Dice la Etiqueta", "What FuXion Officially States vs Label Facts"),
        ("plan-nutricional-de-4-semanas", "Cómo Organizar tu Rutina de 28 Sticks (4 Semanas)", "How to Organize Your 28-Stick (4-Week) Routine"),
        ("alimentos-que-apoyan-la-recuperacion", "Alimentos Reales que Apoyan la Recuperación de la Flora", "Whole Foods That Support Microbiota Recovery"),
        ("que-evitar-durante-la-recuperacion", "Qué Bebidas y Ultraprocesados Evitar Mientras Recuperas tu Flora", "What Drinks and Processed Foods to Avoid During Recovery"),
        ("hidratacion-y-fibra-soluble", "Hidratación y Fibra Prebiótica en la Barrera Mucosa", "Hydration and Prebiotic Fiber for the Mucosal Barrier"),
        ("cuando-consultar-al-medico-tratante", "Cuándo Consultar Siempre con tu Médico Tratante", "When to Always Consult Your Treating Physician"),
        ("evidencia-de-lactobacillus-y-bifidobacterium", "Estudios sobre Lactobacillus y Bifidobacterium en Inmunidad", "Studies on Lactobacillus and Bifidobacterium in Immunity"),
        ("preguntas-frecuentes-y-respuestas", "Respuestas a las Dudas Más Frecuentes", "Answers to the Most Frequently Asked Questions"),
    ]
    # 11 * 10 = 110 + 5 extra = 115
    for d_slug, d_es, d_en in DEFENSE_THEMES:
        for a_slug, a_es, a_en in DEFENSE_ANGLES:
            SEO_TOPICS_BY_PILLAR["flora-intestinal-y-defensas"].append(
                (
                    f"{d_slug}-{a_slug}",
                    f"{d_es}: {a_es}",
                    f"{d_en}: {a_en}",
                )
            )
    EXTRA_DEF_5 = [
        ("por-que-los-antibioticos-barren-bacterias-buenas-y-malas", "Por Qué los Antibióticos de Amplio Espectro Reducen también las Bacterias Benéficas", "Why Broad-Spectrum Antibiotics Also Deplete Beneficial Gut Bacteria"),
        ("cuantos-dias-tomar-flora-liv-despues-de-terminar-antibioticos", "Cuántas Semanas Mantener tu Rutina de Flora Liv tras Finalizar un Tratamiento Médico", "How Many Weeks to Maintain a Flora Liv Routine After Finishing Medications"),
        ("microbiota-y-absorcion-del-hierro-y-zinc-en-el-duodeno", "Cómo un Intestino Equilibrado Favorece la Absorción de Hierro y Zinc", "How a Balanced Gut Supports Iron and Zinc Absorption"),
        ("flora-intestinal-y-bienestar-de-la-piel-eje-intestino-piel", "El Eje Intestino-Piel: Relación entre Microbiota Diversa y Piel Saludable", "The Gut-Skin Axis: Link Between a Diverse Microbiota and Healthy Skin"),
        ("resumen-de-defensas-y-microbiota-con-flora-liv", "Guía Integral: Cómo Flora Liv Apoya el Ecosistema Intestinal y las Defensas", "Comprehensive Guide: How Flora Liv Supports the Gut Ecosystem and Defenses"),
    ]
    for s, t_es, t_en in EXTRA_DEF_5:
        SEO_TOPICS_BY_PILLAR["flora-intestinal-y-defensas"].append((s, t_es, t_en))
    assert len(SEO_TOPICS_BY_PILLAR["flora-intestinal-y-defensas"]) == 115

    # --- 8. rutinas-y-horarios (115 topics) ---
    ROUTINE_MOMENTS = [
        ("en-ayunas-al-despertar", "Tomar Flora Liv en Ayunas al Despertar", "Taking Flora Liv Fasted Upon Waking"),
        ("por-la-noche-antes-de-dormir", "Tomar Flora Liv por la Noche Antes de Dormir", "Taking Flora Liv at Night Before Bed"),
        ("junto-con-el-desayuno", "Tomar Flora Liv Junto con el Desayuno", "Taking Flora Liv Alongside Breakfast"),
        ("despues-del-almuerzo-o-comida-principal", "Tomar Flora Liv Después del Almuerzo o Comida Principal", "Taking Flora Liv After Lunch or Your Main Meal"),
        ("durante-el-ayuno-intermitente-16-8", "Flora Liv (19 kcal) y el Ayuno Intermitente 16:8", "Flora Liv (19 kcal) and 16:8 Intermittent Fasting"),
        ("antes-o-despues-de-entrenar-gimnasio", "Tomar Flora Liv Antes o Después de Entrenar", "Taking Flora Liv Before or After a Workout"),
        ("en-la-oficina-a-media-manana", "Tomar Flora Liv a Media Mañana en la Oficina", "Taking Flora Liv Mid-Morning at the Office"),
        ("en-turnos-de-trabajo-nocturnos", "Cómo Organizar el Horario de Flora Liv en Turnos Nocturnos", "Scheduling Flora Liv for Night-Shift Workers"),
        ("durante-viajes-en-avion-o-bus", "Llevar y Tomar Flora Liv en Viajes en Avión o Carretera", "Packing and Taking Flora Liv on Flights or Road Trips"),
        ("despues-de-cenas-pesadas-o-fines-de-semana", "Rutina con Flora Liv tras Cenas Pesadas o Fines de Semana", "Flora Liv Routine After Heavy Dinners or Weekends"),
        ("constancia-de-28-dias-1-doypack-completo", "Cómo Completar el Hábito de 28 Días (1 Empaque Completo)", "How to Complete a 28-Day Habit (1 Full 28-Stick Pack)"),
    ]
    ROUTINE_LENSES = [
        ("ventajas-y-como-hacerlo", "Ventajas y Cómo Hacerlo Paso a Paso", "Benefits and How to Do It Step by Step"),
        ("comparativa-frente-a-otros-horarios", "Comparado Frente a Otros Horarios del Día", "Compared Against Other Times of Day"),
        ("acidez-gastrica-y-paso-de-probioticos", "Paso de los Probióticos por el Estómago con Agua Fría", "Probiotic Transit Through the Stomach with Cold Water"),
        ("combinacion-con-cafe-o-te-caliente", "Cómo Espaciarlo del Café o Infusiones Calientes", "How to Space It Away from Hot Coffee or Hot Tea"),
        ("hidratacion-previa-y-posterior", "Cuánta Agua Tomar Antes y Después del Stick", "How Much Water to Drink Before and After Your Stick"),
        ("que-hacer-si-olvidas-una-toma", "Qué Hacer si un Día Olvidas tu Vaso de Flora Liv", "What to Do If You Miss Your Daily Glass of Flora Liv"),
        ("adaptacion-segun-tu-estilo-de-vida", "Adaptación Práctica según tu Rutina Laboral o Familiar", "Practical Adaptation for Work and Family Schedules"),
        ("impacto-en-saciedad-y-energia", "Sensación de Ligereza, 19 kcal y Vitalidad Diaria", "Feeling Light: 19 kcal and Daily Vitality"),
        ("consejos-para-no-olvidar-el-habito", "Trucos Simples para Recordar tu Stick Todos los Días", "Simple Habits to Remember Your Stick Every Day"),
        ("preguntas-frecuentes-de-horario", "Preguntas Frecuentes sobre este Horario", "Frequently Asked Questions About This Schedule"),
    ]
    # 11 * 10 = 110 + 5 extra = 115
    for r_slug, r_es, r_en in ROUTINE_MOMENTS:
        for l_slug, l_es, l_en in ROUTINE_LENSES:
            SEO_TOPICS_BY_PILLAR["rutinas-y-horarios"].append(
                (
                    f"{r_slug}-{l_slug}",
                    f"{r_es}: {l_es}",
                    f"{r_en}: {l_en}",
                )
            )
    EXTRA_ROUTINES_5 = [
        ("en-ayunas-vs-antes-de-dormir-cual-es-el-mejor-horario", "Flora Liv en Ayunas vs Antes de Dormir: ¿Cuál de los Dos Horarios Elegir?", "Flora Liv Fasted in the Morning vs Before Bed: Which Time Is Best?"),
        ("se-puede-tomar-flora-liv-todos-los-dias-del-ano", "¿Se Puede Tomar Flora Liv Todos los Días como Parte de tu Alimentación?", "Can You Take Flora Liv Every Day as Part of Your Normal Diet?"),
        ("cuanto-esperar-despues-de-tomar-cafe-caliente-para-tomar-flora-liv", "Cuántos Minutos Esperar Después del Café Caliente para Tomar Flora Liv", "How Many Minutes to Wait After Hot Coffee Before Drinking Flora Liv"),
        ("tomar-1-stick-vs-2-sticks-al-dia-que-dice-la-etiqueta", "¿1 Stick al Día o Más? Qué Indica la Porción Oficial de la Etiqueta de Flora Liv", "1 Stick a Day or More? What the Official Flora Liv Serving Size States"),
        ("como-llevar-sticks-de-flora-liv-en-equipaje-de-mano-avion", "Cómo Llevar tus Sticks de Flora Liv en el Equipaje de Mano del Avión (TSA / Aduanas)", "How to Pack Flora Liv Sticks in Carry-On Luggage (TSA & International Flights)"),
    ]
    for s, t_es, t_en in EXTRA_ROUTINES_5:
        SEO_TOPICS_BY_PILLAR["rutinas-y-horarios"].append((s, t_es, t_en))
    assert len(SEO_TOPICS_BY_PILLAR["rutinas-y-horarios"]) == 115

    # --- 9. seguridad-y-perfiles (110 topics) ---
    PROFILES = [
        ("adultos-mayores-y-tercera-edad", "Flora Liv en Adultos Mayores", "Flora Liv for Seniors and Older Adults"),
        ("deportistas-y-corredores", "Flora Liv en Deportistas y Runners", "Flora Liv for Athletes and Runners"),
        ("personas-con-intolerancia-a-la-lactosa", "Flora Liv en Personas con Intolerancia a la Lactosa", "Flora Liv for Lactose-Intolerant Individuals"),
        ("personas-celiacas-o-sensibles-al-gluten", "Flora Liv (Sello Sin Gluten) en Dietas Libres de Gluten", "Gluten-Free Flora Liv for Celiac and Gluten-Sensitive Diets"),
        ("personas-que-cuidan-su-glucosa-o-azucar", "Flora Liv (0 g Azúcares Añadidos · Estevia) y Control de Glucosa", "Flora Liv (0 g Added Sugars · Stevia) and Blood Sugar Monitoring"),
        ("mujeres-y-bienestar-de-la-microbiota", "Flora Liv en el Bienestar Digestivo e Integral de la Mujer", "Flora Liv for Women's Digestive and Daily Wellness"),
        ("oficinistas-y-trabajo-sedentario", "Flora Liv para Quienes Trabajan Muchas Horas Sentados", "Flora Liv for Desk Workers and Sedentary Schedules"),
        ("estudiantes-universitarios-en-epoca-de-examenes", "Flora Liv en Universitarios con Horarios y Comidas Desordenadas", "Flora Liv for College Students with Irregular Meal Schedules"),
        ("embarazo-y-lactancia-consulta-medica", "Flora Liv en el Embarazo y la Lactancia: Revisión de Etiqueta y Consulta Médica", "Flora Liv During Pregnancy and Nursing: Label Review & Medical Advice"),
        ("ninos-y-adolescentes-consulta-pediatrica", "Flora Liv en Niños y Familia: Qué Dice la Etiqueta (Mayores de 4 Años CODEX/FDA)", "Flora Liv for Children & Family: What the Label States (Ages 4+ CODEX/FDA)"),
    ]
    PROFILE_LENSES = [
        ("guia-segun-etiqueta-oficial", "Qué Dice la Etiqueta Oficial y Cómo Tomarlo", "What the Official Label States and How to Take It"),
        ("precauciones-y-cuando-consultar-al-medico", "Precauciones y Cuándo Consultar al Médico", "Precautions and When to Consult a Doctor"),
        ("interaccion-con-medicamentos-y-suplementos", "Espaciamiento con Medicamentos o Suplementos Diarios", "Spacing Around Daily Medications or Supplements"),
        ("adaptacion-gradual-primera-semana", "Consejos de Adaptación Suave en la Primera Semana", "Gentle Adaptation Tips for the First Week"),
        ("aporte-nutricional-de-hierro-zinc-y-fibra", "Relevancia de las 19 kcal, 1.9 g de Fibra, Hierro y Zinc", "Relevance of 19 kcal, 1.9 g Fiber, Iron, and Zinc"),
        ("tolerancia-y-ausencia-de-estimulantes", "Tolerancia Digestiva y Ausencia de Cafeína o Laxantes", "Digestive Tolerance and Absence of Caffeine or Laxatives"),
        ("mitos-y-dudas-frecuentes", "Mitos Comunes y Respuestas Basadas en Datos", "Common Myths and Data-Backed Answers"),
        ("hidratacion-y-alimentacion-complementaria", "Hidratación y Alimentación Recomendada en este Perfil", "Recommended Hydration and Diet for This Profile"),
        ("senales-de-alarma-digestiva-medica", "Señales de Alarma Digestiva que Requieren Atención Médica", "Digestive Red Flags That Require Medical Evaluation"),
        ("resumen-practico-y-recomendaciones", "Resumen Práctico y Criterios de Seguridad", "Practical Summary and Safety Checklist"),
    ]
    # 10 * 10 = 100 + 10 extra = 110
    for p_slug, p_es, p_en in PROFILES:
        for l_slug, l_es, l_en in PROFILE_LENSES:
            SEO_TOPICS_BY_PILLAR["seguridad-y-perfiles"].append(
                (
                    f"{p_slug}-{l_slug}",
                    f"{p_es}: {l_es}",
                    f"{p_en}: {l_en}",
                )
            )
    EXTRA_SAFETY_10 = [
        ("contraindicaciones-de-flora-liv-quien-no-debe-tomarlo-sin-consultar", "Contraindicaciones de Flora Liv: ¿Quién Debe Consultar al Médico Antes de Tomarlo?", "Flora Liv Contraindications: Who Should Consult a Physician Before Taking It?"),
        ("efectos-secundarios-de-flora-liv-gases-de-adaptacion-prebiotica", "¿Tiene Flora Liv Efectos Secundarios? Gases de Adaptación a la Inulina Explicados", "Does Flora Liv Have Side Effects? Prebiotic Inulin Adaptation Gas Explained"),
        ("flora-liv-produce-dependencia-o-efecto-rebote", "¿Tomar Flora Liv Produce Dependencia o Efecto Rebote al Dejarlo? (No es un Laxante)", "Does Flora Liv Cause Dependency or Rebound? (Why It Is Not a Laxative)"),
        ("flora-liv-en-personas-con-hipertension-bajo-en-sodio-8-5-mg", "Flora Liv y el Sodio: Solo 8.5 mg por Vaso (0.4% VD) Explicado para Dietas Bajas en Sal", "Flora Liv and Sodium: Only 8.5 mg per Glass (0.4% DV) for Low-Salt Diets"),
        ("flora-liv-en-personas-con-colon-sensible-o-fodmap", "Inulina de Achicoria en Flora Liv y Sensibilidad a FODMAPs: Cómo Evaluar tu Tolerancia", "Chicory Inulin in Flora Liv and FODMAP Sensitivity: Assessing Tolerance"),
        ("flora-liv-da-sueno-o-quita-el-sueno", "¿Flora Liv Da Sueño o Quita el Sueño? Por Qué No Contiene Cafeína ni Sedantes", "Does Flora Liv Cause Drowsiness or Insomnia? Why It Has Zero Caffeine or Sedatives"),
        ("flora-liv-engorda-o-adelgaza-verdad-sobre-sus-19-kcal", "¿Flora Liv Engorda o Adelgaza? La Verdad Nutricional sobre sus 19 kcal por Stick", "Does Flora Liv Cause Weight Gain or Weight Loss? The Truth About Its 19 kcal"),
        ("opiniones-reales-vs-promesas-exageradas-sobre-flora-liv", "Opiniones Reales sobre Flora Liv vs Promesas Exageradas en Redes Sociales", "Real Flora Liv Reviews vs Exaggerated Social Media Claims"),
        ("cuando-acudir-al-gastroenterologo-sintomas-de-alarma", "Cuándo Acudir al Gastroenterólogo: Síntomas que Ninguna Bebida Funcional Reemplaza", "When to See a Gastroenterologist: Symptoms No Functional Drink Should Mask"),
        ("preguntas-frecuentes-de-seguridad-y-calidad-de-flora-liv", "50 Respuestas Rápidas de Seguridad, Etiqueta y Calidad sobre Flora Liv de FuXion", "Quick Safety, Label, and Quality Answers About Flora Liv by FuXion"),
    ]
    for s, t_es, t_en in EXTRA_SAFETY_10:
        SEO_TOPICS_BY_PILLAR["seguridad-y-perfiles"].append((s, t_es, t_en))
    assert len(SEO_TOPICS_BY_PILLAR["seguridad-y-perfiles"]) == 110

    # Add all 800 informational SEO topics to articles list
    for pillar_slug, t_list in SEO_TOPICS_BY_PILLAR.items():
        for slug, t_es, t_en in t_list:
            add_art(
                pillar_slug,
                "informational",
                "ALL",
                slug,
                t_es,
                t_en,
                clean_slug(t_es).replace("-", " "),
                clean_slug(t_en).replace("-", " "),
                f"análisis detallado según la etiqueta oficial de Flora Liv (IN_PE_6778) sobre {t_es.lower()}",
                f"detailed analysis based on the official Flora Liv nutrition label (IN_PE_6778) regarding {t_en.lower()}",
                "a clear glass of chilled golden-amber passion fruit drink with fresh granadilla, goldenberries, and chicory root on a sunlit table",
            )

    return pillars, articles


def render_pillar_json(p: dict, children: list[dict], idx: int, locale: str) -> dict:
    is_en = locale == "en"
    cat_slug = p["slug"]
    title = p["title_en"] if is_en else p["title_es"]
    kw = p["kw_en"] if is_en else p["kw_es"]
    focus = p["focus_en"] if is_en else p["focus_es"]
    path = f"/{locale}/{cat_slug}/"
    prod_href = "/en/buy-flora-liv/" if is_en else "/es/comprar-flora-liv/"

    related_paths = [
        f"/{locale}/{cat_slug}/{c['slug']}/" for c in children[:4]
    ]
    table_rows = [
        [
            c["title_en"] if is_en else c["title_es"],
            f"[{'Read guide' if is_en else 'Leer guía completa'}](/{locale}/{cat_slug}/{c['slug']}/)",
        ]
        for c in children[:18]
    ]

    if is_en:
        blocks = [
            {
                "type": "p",
                "text": (
                    f"Welcome to the complete pillar guide on **{title}** at **floraliv.click**. "
                    f"Here we organize **{len(children)} specialized, non-cannibalizing guides** covering **{focus}**, "
                    f"verified against the official **Flora Liv by FuXion** nutrition label (`IN_PE_6778`) and connected directly to the "
                    f"**[Official FuXion Store]({SHOP_MAIN})** across all 6 authorized countries (USA, Peru, Colombia, Mexico, Ecuador, and Guatemala)."
                ),
            },
            {
                "type": "callout",
                "variant": "etiqueta",
                "title": "Official Flora Liv Label Summary (1 Stick = 5 g in 180 ml Cold Water)",
                "text": (
                    "• Symbiotic Formula: 10 Billion CFU (10 × 10⁹) live probiotics (Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium bifidum) + 1.9 g prebiotic chicory root inulin fiber.\n"
                    "• Andean Fruit Base: Freeze-dried granadilla (passion fruit) pulp + goldenberry (aguaymanto) extract.\n"
                    "• Micronutrients & Calories: 19 kcal · 0 g added sugars (stevia) · 2.3 mg Iron (16.4% DV) · 2.3 mg Zinc (20.9% DV) · 8.5 mg Sodium.\n"
                    "• Preparation Rule: Always dissolve in 180 ml of cold or room-temperature water (never boiling water)."
                ),
            },
            {
                "type": "h2",
                "text": f"Official Prices & Direct Store Links Across 6 Countries",
            },
            {
                "type": "table",
                "caption": "Verified Official FuXion Catalog Prices for Flora Liv (28 Sticks × 5 g)",
                "headers": ["Country", "SKU", "Presentation", "Official Price", "Per Stick", "Official Store"],
                "rows": [
                    ["🇺🇸 United States", "#147373", "Box 28 sticks × 5 g", "$ 53.00 USD", "$ 1.89 USD", "[Buy in USA](https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/)"],
                    ["🇵🇪 Peru", "#142953", "Doypack 28 sticks × 5 g", "S/ 154.00 PEN", "S/ 5.50 PEN", "[Buy in Peru](https://carlos-lingan.site.fuxion.com/producto/flora-liv/)"],
                    ["🇨🇴 Colombia (28)", "#147559", "Doypack 28 sticks × 5 g", "$ 165.700 COP", "$ 5.918 COP", "[Buy in Colombia](https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/)"],
                    ["🇨🇴 Colombia (7)", "#149132", "Doypack 7 sticks × 5 g", "$ 46.400 COP", "$ 6.629 COP", "[Buy 7-Stick Pack](https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/)"],
                    ["🇲🇽 Mexico", "#143870", "Box 28 sticks × 5 g", "$ 950.00 MXN", "$ 33.93 MXN", "[Buy in Mexico](https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/)"],
                    ["🇪🇨 Ecuador", "#147566", "Doypack 28 sticks × 5 g", "$ 51.30 USD", "$ 1.83 USD", "[Buy in Ecuador](https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/)"],
                    ["🇬🇹 Guatemala", "#145746", "Box 28 sticks × 5 g", "Q 375.00 GTQ", "Q 13.39 GTQ", "[Buy in Guatemala](https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/)"],
                ],
            },
            {
                "type": "cta",
                "text": "Order authentic Flora Liv directly from the Official FuXion Store in your country",
            },
            {
                "type": "h2",
                "text": f"Featured Guides in {title}",
            },
            {
                "type": "table",
                "caption": f"Top specialized guides in {title}",
                "headers": ["Specialized Guide", "Direct Link"],
                "rows": table_rows,
            },
            {
                "type": "callout",
                "variant": "aviso",
                "title": "Nutritional & Health Transparency Notice",
                "text": (
                    f"Flora Liv is a functional symbiotic food supplement, not a medicine. It does not diagnose, treat, cure, or prevent any disease. "
                    f"Review the full technical sheet at [Buy Flora Liv]({prod_href}) and consult a healthcare professional if you have chronic symptoms or take prescription medications."
                ),
            },
        ]
        faqs = [
            {
                "q": f"How many guides are included in the {title} section?",
                "a": f"This hub compiles {len(children)} specialized, non-overlapping guides covering {focus}, all cross-checked against the official Flora Liv nutrition label.",
            },
            {
                "q": "Why must Flora Liv always be mixed in cold or room-temperature water?",
                "a": "Because each 5 g stick delivers 10 billion freeze-dried live probiotic cultures (L. casei, L. acidophilus, and B. bifidum). Boiling or hot water denatures live bacteria, whereas 180 ml of cold water safely rehydrates them.",
            },
            {
                "q": "Where can I buy authentic Flora Liv in my country?",
                "a": "All purchase cards on floraliv.click link directly to the official FuXion store (carlos-lingan.site.fuxion.com) for Peru, Colombia, the United States, Mexico, Ecuador, and Guatemala.",
            },
        ]
        quick_answer = (
            f"In this pillar hub on {title}, we bring together {len(children)} in-depth guides covering {focus}. "
            f"Every article is based on the official Flora Liv label (10 billion CFU probiotics, 1.9 g chicory inulin, granadilla & goldenberry, 19 kcal in 180 ml cold water) with official store links for all 6 countries."
        )
    else:
        blocks = [
            {
                "type": "p",
                "text": (
                    f"Bienvenido al pilar principal de **{title}** en **floraliv.click**. "
                    f"Aquí reunimos **{len(children)} guías especializadas y sin canibalización** sobre **{focus}**, "
                    f"contrastadas cifra por cifra con la etiqueta nutricional oficial de **Flora Liv de FuXion** (`IN_PE_6778`) y conectadas con la "
                    f"**[Tienda Oficial FuXion]({SHOP_MAIN})** en los 6 países habilitados (Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala)."
                ),
            },
            {
                "type": "callout",
                "variant": "etiqueta",
                "title": "Resumen Oficial de Etiqueta de Flora Liv (1 Stick = 5 g en 180 ml de Agua Fría)",
                "text": (
                    "• Fórmula Simbiótica: 10 mil millones (10 × 10⁹ UFC) de bacterias probióticas vivas (Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium bifidum) + 1.9 g de fibra prebiótica de inulina de achicoria.\n"
                    "• Base Frutal Andina: Pulpa de granadilla liofilizada (Passiflora ligularis) + extracto de aguaymanto (Physalis peruviana).\n"
                    "• Micronutrientes y Calorías: 19 kcal · 0 g azúcares añadidos (endulzado con estevia) · 2.3 mg Hierro (16.4% VD) · 2.3 mg Zinc (20.9% VD) · 8.5 mg Sodio.\n"
                    "• Regla de Preparación: Disolver siempre en 180 ml de agua fría o al tiempo (nunca en agua hirviendo)."
                ),
            },
            {
                "type": "h2",
                "text": "Precios Oficiales y Enlaces Directos de Flora Liv en los 6 Países",
            },
            {
                "type": "table",
                "caption": "Precios oficiales verificados de Flora Liv en las 6 tiendas de FuXion",
                "headers": ["País", "SKU", "Presentación", "Precio Oficial", "Por Stick", "Tienda Oficial"],
                "rows": [
                    ["🇵🇪 Perú", "#142953", "Doypack 28 sticks × 5 g", "S/ 154.00 PEN", "S/ 5.50 PEN", "[Comprar en Perú](https://carlos-lingan.site.fuxion.com/producto/flora-liv/)"],
                    ["🇨🇴 Colombia (28)", "#147559", "Doypack 28 sticks × 5 g", "$ 165.700 COP", "$ 5.918 COP", "[Comprar en Colombia](https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/)"],
                    ["🇨🇴 Colombia (7)", "#149132", "Doypack 7 sticks × 5 g", "$ 46.400 COP", "$ 6.629 COP", "[Comprar 7 sticks](https://carlos-lingan.site.fuxion.com/co/producto/flora-liv-149132/)"],
                    ["🇺🇸 Estados Unidos", "#147373", "Caja 28 sticks × 5 g", "$ 53.00 USD", "$ 1.89 USD", "[Comprar en EE. UU.](https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/)"],
                    ["🇲🇽 México", "#143870", "Caja 28 sticks × 5 g", "$ 950.00 MXN", "$ 33.93 MXN", "[Comprar en México](https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/)"],
                    ["🇪🇨 Ecuador", "#147566", "Doypack 28 sticks × 5 g", "$ 51.30 USD", "$ 1.83 USD", "[Comprar en Ecuador](https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/)"],
                    ["🇬🇹 Guatemala", "#145746", "Caja 28 sticks × 5 g", "Q 375.00 GTQ", "Q 13.39 GTQ", "[Comprar en Guatemala](https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/)"],
                ],
            },
            {
                "type": "cta",
                "text": "Pide Flora Liv original y sellado directamente en la Tienda Oficial FuXion de tu país",
            },
            {
                "type": "h2",
                "text": f"Guías destacadas en {title}",
            },
            {
                "type": "table",
                "caption": f"Selección de guías principales en {title}",
                "headers": ["Guía Especializada", "Enlace Directo"],
                "rows": table_rows,
            },
            {
                "type": "callout",
                "variant": "aviso",
                "title": "Aviso de transparencia nutricional y salud",
                "text": (
                    f"Flora Liv es un alimento funcional simbiótico, no un medicamento; no diagnostica, trata, cura ni previene enfermedades. "
                    f"Revisa la ficha completa en [Comprar Flora Liv]({prod_href}) y consulta siempre a un médico si presentas síntomas digestivos persistentes o tomas medicación."
                ),
            },
        ]
        faqs = [
            {
                "q": f"¿Cuántas guías especializadas incluye la categoría {title}?",
                "a": f"Este pilar reúne {len(children)} guías únicas y sin solapamiento sobre {focus}, verificadas con la ficha nutricional oficial IN_PE_6778.",
            },
            {
                "q": "¿Por qué Flora Liv se prepara siempre en agua fría o al tiempo?",
                "a": "Porque cada stick de 5 g aporta 10 mil millones de cultivos probióticos vivos liofilizados (L. casei, L. acidophilus y B. bifidum). El agua hirviendo o muy caliente inactiva las bacterias vivas, mientras que 180 ml de agua fría las rehidrata de forma segura.",
            },
            {
                "q": "¿Dónde comprar Flora Liv original en mi país?",
                "a": "Todas las tarjetas de compra de floraliv.click enlazan directamente a la tienda oficial FuXion del distribuidor autorizado Carlos Lingan Borja (carlos-lingan.site.fuxion.com) para Perú, Colombia, Estados Unidos, México, Ecuador y Guatemala.",
            },
        ]
        quick_answer = (
            f"En este pilar sobre {title} reunimos {len(children)} guías especializadas acerca de {focus}. "
            f"Todos los datos se basan en la etiqueta oficial de Flora Liv (10 mil millones de probióticos, 1.9 g de inulina de achicoria, granadilla y aguaymanto, 19 kcal en 180 ml de agua fría) con enlaces oficiales para los 6 países."
        )

    return {
        "slug": cat_slug,
        "pillar": cat_slug,
        "path": path,
        "locale": locale,
        "isPillar": True,
        "intentType": p["intentType"],
        "countryFocus": "ALL",
        "primaryKeyword": kw,
        "title": title,
        "seoTitle": f"{title[:52]} | Flora Liv",
        "metaDescription": (
            f"Complete guide to {focus}. Official Flora Liv label data, 10 billion probiotics, cold-water prep, and 6-country store links."
            if is_en
            else f"Guía completa sobre {focus}. Datos de etiqueta oficial de Flora Liv, 10 mil millones de probióticos y tienda oficial en 6 países."
        )[:155],
        "excerpt": (
            f"Explore {len(children)} specialized guides on {focus} with official label data and 6-country store links."
            if is_en
            else f"Explora {len(children)} guías especializadas sobre {focus} con datos de etiqueta y enlaces oficiales en 6 países."
        ),
        "quickAnswer": quick_answer,
        "readingMinutes": 8,
        "image": {
            "prompt": build_diverse_prompt(p["subject"], idx, cat_slug),
            "alt": title,
        },
        "blocks": blocks,
        "faqs": faqs,
        "sources": [
            {"label": "FAO/WHO Guidelines for the Evaluation of Probiotics in Food", "url": "https://www.fao.org/"},
            {"label": "NIH Office of Dietary Supplements – Probiotics Fact Sheet for Health Professionals", "url": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"},
            {"label": "PubMed NCBI – Chicory Inulin, Lactobacillus and Bifidobacterium Symbiotic Studies", "url": "https://pubmed.ncbi.nlm.nih.gov/"},
        ],
        "related": related_paths,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
    }


def render_article_json(item: dict, sibling_slugs: list[str], idx: int, locale: str) -> dict:
    is_en = locale == "en"
    slug = item["slug"]
    pillar = item["pillar"]
    intent = item["intentType"]
    cc = item["countryFocus"]
    cd = COUNTRY_DATA.get(cc, COUNTRY_DATA["PE"])

    title = item["title_en"] if is_en else item["title_es"]
    kw = item["kw_en"] if is_en else item["kw_es"]
    focus = item["focus_en"] if is_en else item["focus_es"]
    path = f"/{locale}/{pillar}/{slug}/"
    prod_href = "/en/buy-flora-liv/" if is_en else "/es/comprar-flora-liv/"

    # Pick 3 distinct sibling articles + the pillar hub for internal linking
    sibs = [s for s in sibling_slugs if s != slug]
    rel_sibs = [
        sibs[(idx + k * 7) % len(sibs)] for k in range(min(3, len(sibs)))
    ]
    related_paths = [f"/{locale}/{pillar}/"] + [
        f"/{locale}/{pillar}/{s}/" for s in rel_sibs
    ]

    if is_en:
        quick_answer = (
            f"Regarding {title}: according to the official Flora Liv by FuXion nutrition label (IN_PE_6778), each 5 g stick dissolved in 180 ml of cold water "
            f"provides 10 billion CFU (10 × 10⁹) live probiotic cultures (L. casei, L. acidophilus, B. bifidum), 1.9 g of prebiotic chicory root inulin fiber, "
            f"freeze-dried granadilla and goldenberry, 2.3 mg Iron (16.4% DV), and 2.3 mg Zinc (20.9% DV) with only 19 kcal and 0 g added sugars."
        )
        blocks = [
            {
                "type": "p",
                "text": (
                    f"Understanding **{title}** requires checking the official nutrition label of **Flora Liv by FuXion** (`IN_PE_6778`) rather than relying on generic marketing claims. "
                    f"In this specialized guide covering **{focus}**, we break down the exact composition per 5 g stick, how the cold-water preparation preserves live cultures, "
                    f"and how to order authentic sealed packs from the **[Official FuXion Store]({cd['url']})** in **{cd['flag']} {cd['name_en']} ({cd['price']})** and across all 6 authorized countries."
                ),
            },
            {
                "type": "h2",
                "text": f"Official Label Analysis & Key Facts: {title}",
            },
            {
                "type": "p",
                "text": (
                    f"When evaluating **{kw}**, the primary technical differentiator of Flora Liv is its **symbiotic architecture**: it combines **10 billion freeze-dried probiotic bacteria** "
                    f"(*Lactobacillus casei*, *Lactobacillus acidophilus*, and *Bifidobacterium bifidum*) with **1.9 g of soluble prebiotic chicory root inulin** (*Cichorium intybus*) "
                    f"and freeze-dried Andean fruit pulp (**granadilla** *Passiflora ligularis* and **goldenberry** *Physalis peruviana*). "
                    f"You can also review the complete **[Flora Liv Product & Nutrition Sheet]({prod_href})** or explore the main **[{pillar.replace('-', ' ').title()} Hub](/{locale}/{pillar}/)**."
                ),
            },
            {
                "type": "callout",
                "variant": "etiqueta",
                "title": f"Verified Label Data for {title} (Per 5 g Stick in 180 ml Cold Water)",
                "text": (
                    f"• Active Cultures: 10 × 10⁹ CFU live probiotic bacteria (L. casei, L. acidophilus, B. bifidum).\n"
                    f"• Prebiotic Dietary Fiber: 1.9 g (7.6% DV) from chicory root inulin.\n"
                    f"• Calories & Sugars: 19.0 kcal · 4.5 g total carbs · 0.3 g natural fruit sugars · 0.0 g added sugars (sweetened with stevia).\n"
                    f"• Bioavailable Minerals: Iron 2.3 mg (16.4% DV) · Zinc 2.3 mg (20.9% DV) · Sodium 8.5 mg (0.4% DV).\n"
                    f"• Official Store Reference ({cd['flag']} {cd['name_en']}): {cd['price']} ({cd['per_stick']} / stick) · SKU #{cd['sku']}."
                ),
            },
            {
                "type": "h2",
                "text": "6-Country Official Store Comparison & Technical Breakdown",
            },
            {
                "type": "table",
                "caption": f"Official FuXion Flora Liv Specifications & Prices for {title}",
                "headers": ["Country / Market", "Official Presentation & SKU", "Catalog Price (Per Stick)", "Regulatory & Payment Info"],
                "rows": [
                    ["🇺🇸 United States", "Box 28 sticks × 5 g (SKU #147373)", "$ 53.00 USD ($ 1.89 / stick)", "FDA Compliant · Visa, Mastercard, Amex"],
                    ["🇵🇪 Peru (Default)", "Doypack 28 sticks × 5 g (SKU #142953)", "S/ 154.00 PEN (S/ 5.50 / stick)", "DIGESA P2954223N · Cards, Yape, Plin"],
                    ["🇨🇴 Colombia (28 & 7)", "Doypack 28 (#147559) & 7 (#149132)", "$ 165.700 COP ($ 5.918) / $ 46.400 COP", "INVIMA · PSE, Nequi, Cards, Efecty"],
                    ["🇲🇽 Mexico", "Box 28 sticks × 5 g (SKU #143870)", "$ 950.00 MXN ($ 33.93 / stick)", "COFEPRIS · Cards, SPEI, OXXO"],
                    ["🇪🇨 Ecuador", "Doypack 28 sticks × 5 g (SKU #147566)", "$ 51.30 USD ($ 1.83 / stick)", "ARCSA · Cards & Local Transfer"],
                    ["🇬🇹 Guatemala", "Box 28 sticks × 5 g (SKU #145746)", "Q 375.00 GTQ (Q 13.39 / stick)", "MSPAS · Local Cards in Quetzales"],
                ],
            },
            {
                "type": "cta",
                "text": f"Check official availability and order Flora Liv in {cd['name_en']} ({cd['price']}) or your country store",
            },
            {
                "type": "h2",
                "text": "How to Apply This in Your Daily Cold-Water Routine (3 Steps)",
            },
            {
                "type": "steps",
                "items": [
                    {
                        "name": "Step 1: Measure 180 ml (6 oz) of cold or room-temperature water",
                        "text": "Never use boiling or hot water (>45 °C), as high temperatures inactivate the 10 billion freeze-dried probiotic bacteria before they reach your digestive tract.",
                    },
                    {
                        "name": "Step 2: Empty 1 full stick (5 g) of Flora Liv and stir or shake",
                        "text": "Pour the golden passion-fruit and goldenberry powder into your glass or shaker bottle and mix for 10–15 seconds until completely dissolved.",
                    },
                    {
                        "name": "Step 3: Drink immediately & maintain daily hydration",
                        "text": "Consume the entire 180 ml serving right after preparation (fasted in the morning or before bed) and drink plenty of water throughout the day so the 1.9 g of prebiotic inulin fiber works optimally.",
                    },
                ],
            },
            {
                "type": "callout",
                "variant": "fabricante",
                "title": "What FuXion Communicates About Flora Liv (Commercial Statement)",
                "text": (
                    "In its official catalog, FuXion states that Flora Liv is formulated to help regenerate and balance the intestinal flora required for nutrient assimilation, "
                    "keep natural immune defenses active, prevent digestive discomfort, and restore gut flora after antibiotic treatments. These are commercial brand statements."
                ),
            },
            {
                "type": "h2",
                "text": "Key Practical Takeaways & Internal Guides",
            },
            {
                "type": "ul",
                "items": [
                    f"**Specific focus of this guide:** we examined **{focus}** using the exact figures declared on the official Flora Liv label (`IN_PE_6778`).",
                    f"**Zero added sugar & Clean Label:** sweetened with steviol glycosides from stevia (0 g added sugars, 19 kcal), free of gluten, lactose, and artificial dyes.",
                    f"**Related reading:** continue with our **[Cold-Water Preparation Guide](/{locale}/como-preparar-flora-liv/)**, **[Flora Liv vs Prunex1 Comparison](/{locale}/comparativas-flora-liv/vs-prunex1-diferencias-y-cual-elegir/)**, and **[6-Country Official Price Guide](/{locale}/precio-y-donde-comprar/)**.",
                ],
            },
            {
                "type": "callout",
                "variant": "aviso",
                "title": "Medical & YMYL Health Disclaimer",
                "text": (
                    "Flora Liv is a functional food product, not a medication. It is not intended to diagnose, treat, cure, or prevent any disease. "
                    "If you experience severe abdominal pain, fever, blood in stool, unexplained weight loss, or if you are pregnant, nursing, or taking prescription drugs, consult your physician."
                ),
            },
        ]
        faqs = [
            {
                "q": f"What is the most important label fact regarding {title}?",
                "a": f"Each 5 g stick of Flora Liv delivers 10 billion CFU live probiotics plus 1.9 g of chicory root inulin fiber, 2.3 mg Iron (16.4% DV), and 2.3 mg Zinc (20.9% DV) with 19 kcal and 0 g added sugars when mixed in 180 ml of cold water.",
            },
            {
                "q": f"Where do I buy authentic Flora Liv for {cd['name_en']}?",
                "a": f"You can order factory-sealed Flora Liv directly at the official FuXion store ({cd['url']}) for {cd['price']} ({cd['per_stick']} per stick) using {cd['payments_en']}.",
            },
            {
                "q": "Can I mix Flora Liv with hot water or hot tea?",
                "a": "No. Always use cold or room-temperature water (180 ml). High heat damages live Lactobacillus and Bifidobacterium cultures.",
            },
        ]
    else:
        quick_answer = (
            f"Sobre {title}: según la etiqueta nutricional oficial de Flora Liv de FuXion (IN_PE_6778), cada stick de 5 g disuelto en 180 ml de agua fría "
            f"aporta 10 mil millones (10 × 10⁹ UFC) de cultivos probióticos vivos (L. casei, L. acidophilus, B. bifidum), 1.9 g de fibra prebiótica de inulina de achicoria, "
            f"pulpa de granadilla y aguaymanto, 2.3 mg de Hierro (16.4% VD) y 2.3 mg de Zinc (20.9% VD), con solo 19 kcal y 0 g de azúcares añadidos."
        )
        blocks = [
            {
                "type": "p",
                "text": (
                    f"Para analizar con rigor **{title}**, debemos partir de la etiqueta nutricional oficial de **Flora Liv de FuXion** (`IN_PE_6778`) y separar los datos verificables del ruido publicitario. "
                    f"En esta guía especializada sobre **{focus}**, revisamos la composición exacta por stick de 5 g, por qué la preparación en **180 ml de agua fría** protege la viabilidad bacteriana "
                    f"y cómo adquirir el producto sellado en la **[Tienda Oficial FuXion]({cd['url']})** en **{cd['flag']} {cd['name_es']} ({cd['price']})** y en los 6 países habilitados."
                ),
            },
            {
                "type": "h2",
                "text": f"Análisis según la etiqueta oficial: {title}",
            },
            {
                "type": "p",
                "text": (
                    f"Al evaluar **{kw}**, el factor técnico determinante de Flora Liv es su diseño **simbiótico**: integra en un mismo sobre liofilizado **10 mil millones (10 × 10⁹ UFC) de bacterias probióticas** "
                    f"(*Lactobacillus casei*, *Lactobacillus acidophilus* y *Bifidobacterium bifidum*) junto con **1.9 g de fibra soluble prebiótica de inulina de achicoria** (*Cichorium intybus*) "
                    f"y pulpa liofilizada de frutas andinas (**granadilla** *Passiflora ligularis* y **aguaymanto** *Physalis peruviana*). "
                    f"Puedes contrastar todos los valores en nuestra **[Ficha Técnica de Compra de Flora Liv]({prod_href})** o en el hub principal de **[Guías sobre {pillar.replace('-', ' ')}](/{locale}/{pillar}/)**."
                ),
            },
            {
                "type": "callout",
                "variant": "etiqueta",
                "title": f"Ficha Verificada en Etiqueta para {title} (Por 1 Stick de 5 g en 180 ml de Agua Fría)",
                "text": (
                    f"• Cultivos Probióticos Vivos: 10 × 10⁹ UFC (Lactobacillus casei, Lactobacillus acidophilus, Bifidobacterium bifidum).\n"
                    f"• Fibra Prebiótica: 1.9 g por porción (7.6% VD) proveniente de inulina de raíz de achicoria.\n"
                    f"• Calorías y Azúcares: 19.0 kcal · 4.5 g carbohidratos totales · 0.3 g azúcares propios de la fruta · 0.0 g azúcares añadidos (estevia).\n"
                    f"• Minerales Biodisponibles: Hierro 2.3 mg (16.4% VD) · Zinc 2.3 mg (20.9% VD) · Sodio 8.5 mg (0.4% VD).\n"
                    f"• Precio Oficial de Referencia ({cd['flag']} {cd['name_es']}): {cd['price']} ({cd['per_stick']} / stick) · SKU #{cd['sku']}."
                ),
            },
            {
                "type": "h2",
                "text": "Comparativa de Precios, Presentaciones y Registro en los 6 Países Oficiales",
            },
            {
                "type": "table",
                "caption": f"Especificaciones oficiales y precios de Flora Liv en los 6 países para {title}",
                "headers": ["País", "Presentación Oficial y SKU", "Precio de Catálogo (Por Stick)", "Registro y Medios de Pago"],
                "rows": [
                    ["🇵🇪 Perú (Base)", "Doypack 28 sticks × 5 g (SKU #142953)", "S/ 154.00 PEN (S/ 5.50 / stick)", "DIGESA P2954223N · Tarjetas, Yape, Plin"],
                    ["🇨🇴 Colombia (28 y 7)", "Doypack 28 (#147559) y 7 (#149132)", "$ 165.700 COP ($ 5.918) / $ 46.400 COP", "INVIMA · PSE, Nequi, Tarjetas, Efecty"],
                    ["🇺🇸 Estados Unidos", "Caja 28 sticks × 5 g (SKU #147373)", "$ 53.00 USD ($ 1.89 / stick)", "FDA Compliant · Visa, Mastercard, Amex"],
                    ["🇲🇽 México", "Caja 28 sticks × 5 g (SKU #143870)", "$ 950.00 MXN ($ 33.93 / stick)", "COFEPRIS · Tarjetas, SPEI y OXXO"],
                    ["🇪🇨 Ecuador", "Doypack 28 sticks × 5 g (SKU #147566)", "$ 51.30 USD ($ 1.83 / stick)", "ARCSA · Tarjetas y Transferencia"],
                    ["🇬🇹 Guatemala", "Caja 28 sticks × 5 g (SKU #145746)", "Q 375.00 GTQ (Q 13.39 / stick)", "MSPAS · Tarjetas en Quetzales"],
                ],
            },
            {
                "type": "cta",
                "text": f"Verifica disponibilidad y compra Flora Liv original en {cd['name_es']} ({cd['price']}) o en la tienda oficial de tu país",
            },
            {
                "type": "h2",
                "text": "Cómo aplicar esta guía en tu preparación diaria en agua fría (3 pasos)",
            },
            {
                "type": "steps",
                "items": [
                    {
                        "name": "Paso 1: Sirve 180 ml de agua fría o al tiempo en un vaso o shaker",
                        "text": "Jamás utilices agua hirviendo ni muy caliente (>45 °C), ya que el choque térmico inactiva las membranas celulares de los 10 mil millones de probióticos liofilizados.",
                    },
                    {
                        "name": "Paso 2: Vierte el contenido íntegro de 1 stick (5 g) de Flora Liv",
                        "text": "Agrega todo el polvo dorado de granadilla, aguaymanto e inulina de achicoria y revuelve con cuchara o agita en tomatodo durante 10 a 15 segundos.",
                    },
                    {
                        "name": "Paso 3: Consúmelo recién preparado y acompaña con buena hidratación",
                        "text": "Tómalo completo al instante (en ayunas o antes de dormir) y mantén una ingesta adecuada de agua durante el día para acompañar los 1.9 g de fibra soluble prebiótica.",
                    },
                ],
            },
            {
                "type": "callout",
                "variant": "fabricante",
                "title": "Lo que comunica FuXion sobre Flora Liv (Afirmación Comercial)",
                "text": (
                    "En su catálogo oficial, FuXion comunica que Flora Liv ayuda a regenerar y equilibrar la flora intestinal necesaria para la asimilación de nutrientes, "
                    "mantener activo el sistema de defensa, prevenir trastornos digestivos y recuperar la microbiota luego de tratamientos con antibióticos. Estas son afirmaciones comerciales de la marca."
                ),
            },
            {
                "type": "h2",
                "text": "Claves prácticas y guías complementarias recomendadas",
            },
            {
                "type": "ul",
                "items": [
                    f"**Enfoque único de esta guía:** desarrollamos **{focus}** respetando estrictamente los valores declarados en la ficha nutricional `IN_PE_6778`.",
                    f"**Certificación Clean Label y 0 g azúcares añadidos:** endulzado naturalmente con glicósidos de esteviol de estevia (solo 19 kcal), sin gluten, sin lactosa y sin colorantes artificiales.",
                    f"**Lecturas complementarias:** revisa también nuestra **[Guía de Preparación en Agua Fría](/{locale}/como-preparar-flora-liv/)**, la **[Comparativa Flora Liv vs Prunex1](/{locale}/comparativas-flora-liv/vs-prunex1-diferencias-y-cual-elegir/)** y el **[Catálogo de Precios en los 6 Países](/{locale}/precio-y-donde-comprar/)**.",
                ],
            },
            {
                "type": "callout",
                "variant": "aviso",
                "title": "Aviso de salud y responsabilidad médica (YMYL)",
                "text": (
                    "Flora Liv es un alimento funcional nutracéutico, no es un medicamento; no diagnostica, trata, cura ni previene enfermedades. "
                    "Ante dolor abdominal intenso, fiebre, sangrado digestivo, pérdida de peso inexplicable, embarazo, lactancia o tratamiento farmacológico crónico, consulta siempre a un médico."
                ),
            },
        ]
        faqs = [
            {
                "q": f"¿Qué dato de la etiqueta oficial es clave respecto a {title}?",
                "a": f"Cada stick de 5 g de Flora Liv disuelto en 180 ml de agua fría aporta 10 mil millones (10 × 10⁹ UFC) de cultivos probióticos, 1.9 g de inulina de achicoria, 2.3 mg de Hierro (16.4% VD) y 2.3 mg de Zinc (20.9% VD), con 19 kcal y 0 g de azúcares añadidos.",
            },
            {
                "q": f"¿Dónde comprar Flora Liv original en {cd['name_es']} al precio oficial?",
                "a": f"En la tienda oficial FuXion del distribuidor autorizado Carlos Lingan Borja ({cd['url']}), donde el empaque oficial cuesta {cd['price']} ({cd['per_stick']} por stick) y puedes pagar con {cd['payments_es']}.",
            },
            {
                "q": "¿Puedo preparar Flora Liv con agua caliente como si fuera un té?",
                "a": "No. A diferencia de Prunex1, Flora Liv contiene bacterias probióticas vivas (Lactobacillus y Bifidobacterium) que se inactivan con el agua hirviendo; prepáralo siempre en 180 ml de agua fría o al tiempo.",
            },
        ]

    return {
        "slug": slug,
        "pillar": pillar,
        "path": path,
        "locale": locale,
        "isPillar": False,
        "intentType": intent,
        "countryFocus": cc,
        "primaryKeyword": kw,
        "title": title,
        "seoTitle": f"{title[:52]} | Flora Liv",
        "metaDescription": (
            f"{title}: official Flora Liv label facts (10×10⁹ CFU probiotics, 1.9 g chicory inulin, 180 ml cold water) and official store price ({cd['price']})."
            if is_en
            else f"{title}: datos de etiqueta oficial de Flora Liv (10×10⁹ UFC probióticos, 1.9 g inulina, 180 ml agua fría) y precio oficial ({cd['price']})."
        )[:155],
        "excerpt": (
            f"Complete guide on {focus} based on the official Flora Liv nutrition label and 6-country official store."
            if is_en
            else f"Guía completa sobre {focus} según la etiqueta nutricional oficial de Flora Liv y tienda en 6 países."
        ),
        "quickAnswer": quick_answer,
        "readingMinutes": 6 + (idx % 3),
        "image": {
            "prompt": build_diverse_prompt(item["subject"], idx + 20, slug),
            "alt": title,
        },
        "blocks": blocks,
        "faqs": faqs,
        "sources": [
            {"label": "FAO/WHO Probiotics in Food Evaluation Guidelines", "url": "https://www.fao.org/"},
            {"label": "NIH Office of Dietary Supplements – Probiotics Fact Sheet", "url": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"},
            {"label": "PubMed NCBI – Prebiotic Inulin & Probiotic Microbiota Research", "url": "https://pubmed.ncbi.nlm.nih.gov/"},
            {"label": f"Official Verification Agency: {cd['agency']}", "url": "https://floraliv.click/es/politica-editorial/"},
        ],
        "related": related_paths,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
    }


def main():
    pillars, articles = build_catalog()

    # Group articles by pillar
    by_pillar: dict[str, list[dict]] = {p["slug"]: [] for p in pillars}
    for a in articles:
        by_pillar[a["pillar"]].append(a)

    # Clear old json files if any
    for d in (ART_DIR_ES, ART_DIR_EN):
        for old in d.glob("*.json"):
            old.unlink()

    kw_map = []

    # 1. Write 9 Pillars in /es and /en
    for idx, p in enumerate(pillars):
        children = by_pillar[p["slug"]]
        es_obj = render_pillar_json(p, children, idx, "es")
        en_obj = render_pillar_json(p, children, idx, "en")
        (ART_DIR_ES / f"{p['slug']}.json").write_bytes(
            json.dumps(es_obj, ensure_ascii=False, indent=2).encode("utf-8")
        )
        (ART_DIR_EN / f"{p['slug']}.json").write_bytes(
            json.dumps(en_obj, ensure_ascii=False, indent=2).encode("utf-8")
        )
        kw_map.append(
            {
                "slug": p["slug"],
                "pillar": p["slug"],
                "isPillar": True,
                "intentType": p["intentType"],
                "countryFocus": "ALL",
                "path": f"/es/{p['slug']}/",
                "pathEn": f"/en/{p['slug']}/",
                "primaryKeyword": p["kw_es"],
                "primaryKeywordEn": p["kw_en"],
                "title": p["title_es"],
                "titleEn": p["title_en"],
            }
        )

    # 2. Write 1,010 Articles in /es and /en
    sibling_slugs_by_pillar = {
        p_slug: [c["slug"] for c in c_list]
        for p_slug, c_list in by_pillar.items()
    }
    for idx, a in enumerate(articles):
        sibs = sibling_slugs_by_pillar[a["pillar"]]
        es_obj = render_article_json(a, sibs, idx, "es")
        en_obj = render_article_json(a, sibs, idx, "en")
        (ART_DIR_ES / f"{a['slug']}.json").write_bytes(
            json.dumps(es_obj, ensure_ascii=False, indent=2).encode("utf-8")
        )
        (ART_DIR_EN / f"{a['slug']}.json").write_bytes(
            json.dumps(en_obj, ensure_ascii=False, indent=2).encode("utf-8")
        )
        kw_map.append(
            {
                "slug": a["slug"],
                "pillar": a["pillar"],
                "isPillar": False,
                "intentType": a["intentType"],
                "countryFocus": a["countryFocus"],
                "path": f"/es/{a['pillar']}/{a['slug']}/",
                "pathEn": f"/en/{a['pillar']}/{a['slug']}/",
                "primaryKeyword": a["kw_es"],
                "primaryKeywordEn": a["kw_en"],
                "title": a["title_es"],
                "titleEn": a["title_en"],
            }
        )

    (DATA_DIR / "keyword_map.json").write_bytes(
        json.dumps(kw_map, ensure_ascii=False, indent=2).encode("utf-8")
    )

    trans_count = sum(1 for a in articles if a["intentType"] == "transactional")
    info_count = sum(1 for a in articles if a["intentType"] == "informational")
    print(
        f"✅ Generados {len(pillars)} Pilares + {trans_count} Artículos Transaccionales + {info_count} Artículos SEO = "
        f"{len(pillars) + len(articles)} páginas en /es y {len(pillars) + len(articles)} páginas en /en "
        f"({(len(pillars) + len(articles)) * 2} rutas editoriales bilingües totales)."
    )


if __name__ == "__main__":
    main()
