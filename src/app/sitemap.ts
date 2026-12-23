import type { MetadataRoute } from "next";
import { SITE_URL, PUBLISHED, getAllContent, getCategories } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(PUBLISHED);
  const locales = ["es", "en"] as const;
  const legalSlugs = [
    "sobre-el-distribuidor",
    "contacto",
    "envios-y-devoluciones",
    "aviso-legal",
    "politica-de-privacidad",
    "politica-de-cookies",
    "politica-editorial",
  ];

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  for (const loc of locales) {
    entries.push({
      url: `${SITE_URL}/${loc}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    });

    const prodPath = loc === "en" ? "/en/buy-flora-liv/" : "/es/comprar-flora-liv/";
    entries.push({
      url: `${SITE_URL}${prodPath}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    });

    for (const c of getCategories()) {
      entries.push({
        url: `${SITE_URL}/${loc}/${c.slug}/`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    for (const l of legalSlugs) {
      entries.push({
        url: `${SITE_URL}/${loc}/${l}/`,
        lastModified,
        changeFrequency: "yearly",
        priority: 0.3,
      });
    }

    for (const a of getAllContent(loc)) {
      if (a.isPillar) continue;
      entries.push({
        url: `${SITE_URL}${a.path}`,
        lastModified: new Date(a.dateModified || PUBLISHED),
        changeFrequency: "monthly",
        priority: a.intentType === "transactional" ? 0.85 : 0.78,
      });
    }
  }

  return entries;
}
