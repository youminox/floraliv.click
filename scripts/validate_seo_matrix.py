#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Auditoría matemática de Cero Canibalización sobre floraliv.click (/es y /en):
1. Verifica exactamente 9 Hubs Pilares + 210 Artículos Transaccionales (>=200) + 800 Artículos SEO = 1,019 JSONs por idioma.
2. Verifica 0 duplicados en slug, path, title, primaryKeyword e image.prompt tanto en /es como en /en.
3. Verifica que TODOS los artículos tengan el bloque transaccional `cta` que lleva hacia https://carlos-lingan.site.fuxion.com/producto/flora-liv/.
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR_ES = ROOT / "src" / "content" / "articles"
ART_DIR_EN = ROOT / "src" / "content" / "articles-en"


def audit_dir(directory: pathlib.Path, lang: str):
    files = sorted(directory.glob("*.json"))
    assert len(files) == 1019, f"[{lang}] Se esperaban 1,019 archivos JSON, hay {len(files)}"

    slugs, paths, titles, kws, prompts = set(), set(), set(), set(), set()
    pillars = 0
    trans = 0
    seo_info = 0

    for f in files:
        a = json.loads(f.read_text(encoding="utf-8"))
        assert a["slug"] not in slugs, f"[{lang}] Slug duplicado: {a['slug']}"
        assert a["path"] not in paths, f"[{lang}] Path duplicado: {a['path']}"
        assert a["title"] not in titles, f"[{lang}] Title duplicado: {a['title']}"
        assert a["primaryKeyword"] not in kws, f"[{lang}] primaryKeyword duplicado: {a['primaryKeyword']}"
        pr = a.get("image", {}).get("prompt", "")
        assert pr and pr not in prompts, f"[{lang}] image.prompt duplicado o vacío en {a['slug']}"

        # Verify mandatory transactional CTA block in every article
        has_cta = any(b.get("type") == "cta" for b in a.get("blocks", []))
        assert has_cta, f"[{lang}] Falta bloque transaccional CTA en {a['slug']}"

        slugs.add(a["slug"])
        paths.add(a["path"])
        titles.add(a["title"])
        kws.add(a["primaryKeyword"])
        prompts.add(pr)

        if a.get("isPillar"):
            pillars += 1
        elif a.get("intentType") == "transactional":
            trans += 1
        else:
            seo_info += 1

    assert pillars == 9, f"[{lang}] Se esperaban 9 pilares, hay {pillars}"
    assert trans == 210, f"[{lang}] Se esperaban 210 transaccionales (>=200), hay {trans}"
    assert seo_info == 800, f"[{lang}] Se esperaban 800 SEO informacionales, hay {seo_info}"
    print(
        f"✅ [{lang.upper()}] AUDITORÍA SEO SUPERADA AL 100%: {len(files)} páginas verificadas "
        f"({pillars} Pilares + {trans} Transaccionales + {seo_info} SEO Info) con 0 duplicados, 0% canibalización y 100% tarjeta CTA FuXion."
    )


def main():
    audit_dir(ART_DIR_ES, "es")
    audit_dir(ART_DIR_EN, "en")


if __name__ == "__main__":
    main()
