# floraliv.click — Portal SEO Bilingüe (`/es` & `/en`) · Flora Liv de FuXion (6 Países)

Sitio web SEO bilingüe (`/es` y `/en`) especializado en **Flora Liv de FuXion**, diseñado para posicionar en Google sin canibalización y dirigir todas las conversiones hacia la tienda oficial del distribuidor autorizado en los **6 países habilitados**:
- **Perú (Default):** `https://carlos-lingan.site.fuxion.com/producto/flora-liv/` (`S/ 154.00 PEN` · Doypack 28 sticks × 5 g · SKU `142953`)
- **Colombia:** `https://carlos-lingan.site.fuxion.com/co/producto/flora-liv/` (`$ 165.700 COP` · 28 sticks · SKU `147559` y Doypack 7 sticks a `$ 46.400 COP` en `/co/producto/flora-liv-149132/`)
- **Estados Unidos:** `https://carlos-lingan.site.fuxion.com/us/producto/flora-liv/` (`$ 53.00 USD` · Caja 28 sticks × 5 g · SKU `147373`)
- **México:** `https://carlos-lingan.site.fuxion.com/mx/producto/flora-liv/` (`$ 950.00 MXN` · Caja 28 sticks × 5 g · SKU `143870`)
- **Ecuador:** `https://carlos-lingan.site.fuxion.com/ec/producto/flora-liv/` (`$ 51.30 USD` · Doypack 28 sticks × 5 g · SKU `147566`)
- **Guatemala:** `https://carlos-lingan.site.fuxion.com/gt/producto/flora-liv/` (`Q 375.00 GTQ` · Caja 28 sticks × 5 g · SKU `145746`)

Titular y distribuidor autorizado independiente: **CARLOS LINGAN BORJA**, domiciliado en **Lima, Perú** (`info@charlielingan.com`).

## Stack y Arquitectura
- **Next.js 16 (App Router, `trailingSlash`) + React 19 + TypeScript + Tailwind CSS v4**.
- **Detección automática de idioma (`middleware.ts`):** Los visitantes que se conectan desde países angloparlantes (`US`, `CA`, `GB`, `AU`, etc.) o con navegador en inglés son dirigidos automáticamente a `/en/`; los de habla hispana a `/es/`, con selector manual en el encabezado.
- **Efectos interactivos de la Home (inspirados en `prunex1.com` y `matchapep-t.com`):**
  - Canvas de partículas simbióticas repelidas por el puntero + bodegón 3D con tilt (`pointermove` y `deviceorientation`) + medalla circular SVG giratoria + selector de los 6 países.
  - Escena fijada con GSAP 3 + ScrollTrigger ("Del stick a tu vaso de agua fría") y Lenis smooth scroll.
  - Visualización SVG animada de simbiosis (`FiberGel.tsx`), órbita 360° de ingredientes (`IngredientOrbit.tsx`), contadores nutricionales (`NutritionCounters.tsx`), escena arrastrable Día ↔ Noche (`DayNightSlider.tsx`), carrusel de momentos (`MomentsCarousel.tsx`) y calculadora de presupuesto mensual multi-país (`PriceBlock.tsx`).
- **Contenido SEO Bilingüe Sin Canibalización (1,019 páginas en `/es` + 1,019 páginas en `/en` = 2,038 rutas):**
  - 9 Pilares + 210 Artículos Transaccionales + 800 Artículos SEO Informacionales.
  - Todos los artículos incluyen la tarjeta transaccional `<ProductCTA />` a mitad y al final del contenido hacia `https://carlos-lingan.site.fuxion.com/producto/flora-liv/` (con selector directo de los 6 países).
- **Imágenes Realistas (`< 100 KB`) y Chat Online (`gpt-4o-mini`):**
  - Edge Function `floraliv-images`: genera imágenes realistas con la API de OpenAI (`quality: "medium"`), comprimidas a WebP `< 100 KB` y auditadas con hash perceptual `dHash`.
  - Edge Function `floraliv-chat`: asesor IA bilingüe con modelo predeterminado `gpt-4o-mini`, conectado al panel administrador en `charlielingan.com` (apartado `floraliv.click`).
