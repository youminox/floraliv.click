#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera imágenes WebP realistas (< 100 KB) mediante OpenAI ChatGPT Image API (quality="medium")
a través de la Edge Function `floraliv-images` en Supabase (`charlielingan` - ehwjvuhbimqakvzqbvvg),
las comprime en 3 tamaños responsivos (1200x675 <=68KB, 800x450 <=42KB, 400x225 <=18KB)
y verifica diversidad visual mediante perceptual dHash (distancia de Hamming) para evitar
imágenes similares entre artículos.
"""
from __future__ import annotations

import concurrent.futures
import io
import json
import sys
import time
import urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src" / "content" / "articles"
AMB_DIR = ROOT / "public" / "img" / "ambiente"
ART_IMG_DIR = ROOT / "public" / "img" / "articulos"

EF_URL = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/floraliv-images"
EF_TOKEN = "floraliv-img-2026"

BASE_STYLE = (
    "Photorealistic editorial lifestyle photography, natural physical materials, crisp focus, "
    "shot on full-frame 35mm camera, authentic textures, warm natural daylight, no text, no logos, no letters, no watermarks."
)

HOME_PROMPTS: dict[str, str] = {
    # 11 Home & Preparation Scenes
    "home-hero-ambiente": (
        "Wide-angle morning kitchen counter scene in a bright modern apartment: a tall clear crystal glass of chilled golden-amber passion fruit (granadilla) "
        "and goldenberry (aguaymanto) drink with condensation droplets, beside a halved fresh orange granadilla, a ceramic bowl of goldenberries, and a glass pitcher of cold water"
    ),
    "og-default": (
        "Clean studio-lit three-quarter tabletop still life on warm travertine stone showing a tall crystal glass of cold golden-amber passion fruit drink "
        "surrounded by fresh halved granadilla, bright orange goldenberries (aguaymanto), and roasted chicory root pieces"
    ),
    "home-manana-fresca": (
        "Sunlit breakfast table by an airy window with sheer linen curtains: a chilled glass of golden-amber passion fruit beverage, a bowl of fresh fruit, "
        "and a carafe of cold water in early morning golden light"
    ),
    "home-post-antibioticos": (
        "Calm wellness desk setup in warm daylight: a tall glass of cold golden-amber symbiotic passion fruit drink next to a daily planner, "
        "a glass of pure cold water, and a wooden bowl of fresh goldenberries and chicory root"
    ),
    "home-agua-fria": (
        "Macro close-up photograph of a clear glass pitcher pouring crisp cold water with ice cubes into a tall glass containing golden-amber passion fruit powder swirling smoothly"
    ),
    "home-vs-prunex1": (
        "Side-by-side overhead comparison flat lay on oak wood: on the left a tall chilled glass of golden-amber passion fruit drink with fresh granadilla; "
        "on the right a ceramic mug of warm dark reddish-amber prune herbal infusion with dried prunes and star anise"
    ),
    "home-oficina-shaker": (
        "Modern minimalist office desk with a laptop, notebook, indoor green plant, and a clear BPA-free shaker bottle filled with a cold golden-amber passion fruit beverage"
    ),
    "home-6-paises": (
        "Editorial flat-lay on a warm wooden dining table featuring a chilled glass of golden-amber granadilla drink surrounded by fresh Andean goldenberries, passion fruit, and a travel notebook"
    ),
    "preparacion-paso-1": (
        "Close-up of a glass measuring pitcher pouring 180 ml of crystal-clear cold water into a tall transparent glass on a wooden kitchen counter, crisp morning light"
    ),
    "preparacion-paso-2": (
        "High-speed macro photograph of fine golden-orange passion fruit and prebiotic powder falling from above into a glass of cold water, creating a luminous golden swirl"
    ),
    "preparacion-paso-3": (
        "A stainless steel spoon stirring a refreshing cold golden-amber passion fruit drink in a tall crystal glass with condensation droplets on a marble counter"
    ),
    # 9 Category Hubs (PILLARS)
    "cat-precio-y-donde-comprar": (
        "Three-quarter editorial tabletop scene on light oak wood showing a chilled glass of golden-amber passion fruit drink beside a laptop, shopping basket icon props, and fresh granadilla"
    ),
    "cat-comparativas-flora-liv": (
        "Overhead comparison flat lay on slate stone displaying a tall glass of golden-amber passion fruit drink next to bowls of plain yogurt, kefir grains, goldenberries, and chicory root"
    ),
    "cat-que-es-flora-liv": (
        "Botanical editorial portrait on travertine marble: a crystal glass of cold golden-amber symbiotic drink flanked by halved passion fruit (granadilla), goldenberries, and natural fiber roots"
    ),
    "cat-ingredientes-flora-liv": (
        "Detailed macro knolling composition on rustic wood: halved granadilla showing glossy seeds, bright orange aguaymanto fruits in their papery husks, chicory root slices, and green stevia leaves"
    ),
    "cat-como-preparar-flora-liv": (
        "Bright kitchen island setup showing a 180 ml glass of cold water, a glass shaker bottle, ice cubes, a silver spoon, and a freshly mixed golden-amber passion fruit drink"
    ),
    "cat-microbiota-y-digestion": (
        "Light healthy dining table scene with a chilled glass of golden-amber passion fruit beverage beside fiber-rich whole foods, artichokes, chicory, oats, and fresh tropical fruits"
    ),
    "cat-flora-intestinal-y-defensas": (
        "Vibrant morning terrace table with a tall glass of golden-amber passion fruit and goldenberry drink surrounded by citrus slices, goldenberries, and sun-dappled green leaves"
    ),
    "cat-rutinas-y-horarios": (
        "Split morning and evening lifestyle composition: a chilled glass of golden-amber drink on a wooden nightstand beside a classic wristwatch, an open book, and a pitcher of cold water"
    ),
    "cat-seguridad-y-perfiles": (
        "Warm family kitchen table with a pitcher of cold water, two glasses of golden-amber passion fruit beverage, fresh fruits, and a clean nutritional notebook"
    ),
}

TOP_ARTICLE_SLUGS: list[str] = [
    "precio-flora-liv-peru-soles-28-sticks",
    "precio-flora-liv-colombia-pesos-28-y-7-sticks",
    "precio-flora-liv-estados-unidos-usd-caja-28-sticks",
    "precio-flora-liv-mexico-pesos-mxn-caja-28-sticks",
    "precio-flora-liv-ecuador-dolares-doypack-28-sticks",
    "precio-flora-liv-guatemala-quetzales-caja-28-sticks",
    "vs-prunex1-diferencias-y-cual-elegir",
    "como-combinar-prunex1-y-flora-liv-paso-a-paso",
    "vs-liquid-fiber-fibra-prebiotica-vs-simbiotico",
    "vs-probix-polvo-en-agua-fria-vs-gomitas-probioticas",
    "etiqueta-oficial-explicada-linea-por-linea",
    "que-significa-10-mil-millones-de-bacterias-probioticas-ufc",
    "temperatura-exacta-del-agua-fria-o-al-tiempo-paso-a-paso-y-tiempos",
    "por-que-el-agua-hirviendo-inactiva-los-probioticos-conservacion-de-los-10-mil-millones-ufc",
    "recuperar-flora-intestinal-despues-de-antibioticos-protocolo-de-horarios-en-agua-fria",
    "en-ayunas-vs-antes-de-dormir-cual-es-el-mejor-horario",
]


def compute_dhash(img: Image.Image, hash_size: int = 8) -> int:
    resized = img.convert("L").resize((hash_size + 1, hash_size), Image.Resampling.LANCZOS)
    pixels = list(resized.getdata())
    diff = 0
    bit = 1
    for row in range(hash_size):
        offset = row * (hash_size + 1)
        for col in range(hash_size):
            if pixels[offset + col] > pixels[offset + col + 1]:
                diff |= bit
            bit <<= 1
    return diff


def hamming_dist(h1: int, h2: int) -> int:
    return bin(h1 ^ h2).count("1")


def save_responsive_webp(raw_bytes: bytes, dest_dir: Path, slug: str) -> tuple[int, int]:
    dest_dir.mkdir(parents=True, exist_ok=True)
    img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    dhash = compute_dhash(img)

    tw, th = 1200, 675
    rw, rh = img.size
    target_ratio = tw / th
    cur_ratio = rw / rh
    if cur_ratio > target_ratio:
        new_w = int(rh * target_ratio)
        left = (rw - new_w) // 2
        img = img.crop((left, 0, left + new_w, rh))
    elif cur_ratio < target_ratio:
        new_h = int(rw / target_ratio)
        top = (rh - new_h) // 2
        img = img.crop((0, top, rw, top + new_h))

    variants = [
        (f"{slug}.webp", (1200, 675), 68_000),
        (f"{slug}-800.webp", (800, 450), 42_000),
        (f"{slug}-400.webp", (400, 225), 18_000),
    ]

    main_size = 0
    for fname, dims, max_bytes in variants:
        resized = img.resize(dims, Image.Resampling.LANCZOS)
        out_path = dest_dir / fname
        buf = io.BytesIO()
        q = 80
        while q >= 35:
            buf.seek(0)
            buf.truncate(0)
            resized.save(buf, format="WEBP", quality=q, method=6)
            if buf.tell() <= max_bytes:
                break
            q -= 6
        if buf.tell() > 95_000:
            smaller = resized.resize((int(dims[0] * 0.8), int(dims[1] * 0.8)), Image.Resampling.LANCZOS)
            buf.seek(0)
            buf.truncate(0)
            smaller.save(buf, format="WEBP", quality=45, method=6)
        data = buf.getvalue()
        out_path.write_bytes(data)
        if fname == f"{slug}.webp":
            main_size = len(data)
    return main_size, dhash


def call_image_ef(slug: str, prompt: str) -> bytes:
    full_prompt = prompt if BASE_STYLE in prompt else f"{prompt}. {BASE_STYLE}"
    payload = json.dumps({"slug": slug, "prompt": full_prompt}).encode("utf-8")
    req = urllib.request.Request(
        EF_URL,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "x-floraliv-token": EF_TOKEN,
            "User-Agent": "FloralivClick-Generator/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    if not res.get("ok") or not res.get("url"):
        raise RuntimeError(f"EF error for {slug}: {res}")
    img_req = urllib.request.Request(res["url"], headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(img_req, timeout=45) as img_resp:
        return img_resp.read()


def process_one(task: tuple[str, str, Path]) -> tuple[str, int, int, str]:
    slug, prompt, dest_dir = task
    out_file = dest_dir / f"{slug}.webp"
    if out_file.exists() and 1200 < out_file.stat().st_size < 100_000:
        img = Image.open(out_file)
        return slug, out_file.stat().st_size, compute_dhash(img), "cached"

    last_err = None
    for attempt in range(3):
        try:
            raw = call_image_ef(slug, prompt)
            size_b, dhash = save_responsive_webp(raw, dest_dir, slug)
            return slug, size_b, dhash, "generated"
        except Exception as exc:
            last_err = exc
            time.sleep(2.0 + attempt * 2.0)
    raise RuntimeError(f"Failed {slug}: {last_err}")


def audit_dhash_diversity(records: list[tuple[str, int, int, str]]) -> None:
    seen: list[tuple[str, int]] = []
    near_dups: list[tuple[str, str, int]] = []
    for slug, _sz, h, _st in records:
        for prev_slug, prev_h in seen:
            dist = hamming_dist(h, prev_h)
            if dist <= 4:
                near_dups.append((slug, prev_slug, dist))
        seen.append((slug, h))
    print(
        f"🔎 Auditoría perceptual dHash ({len(records)} imágenes): {len(near_dups)} pares similares (umbral <= 4 bits)."
    )
    for a, b, d in near_dups[:10]:
        print(f"   ⚠️ Similar ({d} bits): {a} <-> {b}")


def load_tasks(mode: str, limit: int = 20) -> list[tuple[str, str, Path]]:
    tasks: list[tuple[str, str, Path]] = []
    if mode in ("home", "all-home"):
        for slug, prompt in HOME_PROMPTS.items():
            tasks.append((slug, prompt, AMB_DIR))
        return tasks
    if mode == "top":
        for slug in TOP_ARTICLE_SLUGS:
            p = ART_DIR / f"{slug}.json"
            if p.exists():
                art = json.loads(p.read_text(encoding="utf-8"))
                tasks.append((slug, art["image"]["prompt"], ART_IMG_DIR))
        return tasks
    if mode == "batch":
        count = 0
        for p in sorted(ART_DIR.glob("*.json")):
            art = json.loads(p.read_text(encoding="utf-8"))
            if art.get("isPillar"):
                continue
            slug = art["slug"]
            if not (ART_IMG_DIR / f"{slug}.webp").exists():
                tasks.append((slug, art["image"]["prompt"], ART_IMG_DIR))
                count += 1
                if count >= limit:
                    break
        return tasks
    raise SystemExit(f"Modo desconocido: {mode}. Usa: home | top | batch [N]")


def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else "home"
    limit = int(sys.argv[2]) if len(sys.argv) > 2 else 20
    tasks = load_tasks(mode, limit)
    print(
        f"🎨 Procesando {len(tasks)} imágenes (modo='{mode}') < 100 KB vía ChatGPT Image API (quality=medium)..."
    )
    ok_records: list[tuple[str, int, int, str]] = []
    failures: list[tuple[str, str]] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        fut_map = {pool.submit(process_one, t): t[0] for t in tasks}
        for fut in concurrent.futures.as_completed(fut_map):
            slug = fut_map[fut]
            try:
                rec = fut.result()
                ok_records.append(rec)
                print(f"  ✓ [{rec[3]}] {rec[0]}.webp ({rec[1]/1024:.1f} KB)", flush=True)
            except Exception as exc:
                failures.append((slug, str(exc)))
                print(f"  ✗ [error] {slug}: {exc}", flush=True)

    audit_dhash_diversity(ok_records)
    print(f"Resumen: {len(ok_records)} OK / {len(failures)} errores.")
    if failures:
        sys.exit(1)


if __name__ == "__main__":
    main()
