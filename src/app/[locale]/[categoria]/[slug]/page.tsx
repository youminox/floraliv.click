import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  SITE_URL,
  OG_DEFAULT,
  absolute,
  getAllContent,
  getArticle,
  trimTitle,
  type Locale,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: { locale: string; categoria: string; slug: string }[] = [];
  for (const locale of ["es", "en"] as const) {
    for (const a of getAllContent(locale)) {
      if (!a.isPillar) {
        out.push({ locale, categoria: a.pillar, slug: a.slug });
      }
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLoc, categoria, slug } = await params;
  const locale: Locale = rawLoc === "en" ? "en" : "es";
  const a = getArticle(categoria, slug, locale);
  if (!a) return {};
  const title = trimTitle(a.seoTitle);
  const url = `${SITE_URL}${a.path}`;
  const img = a.imageUrl ? absolute(a.imageUrl) : OG_DEFAULT();
  return {
    title,
    description: a.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        es: `${SITE_URL}/es/${categoria}/${slug}/`,
        en: `${SITE_URL}/en/${categoria}/${slug}/`,
        "x-default": `${SITE_URL}/es/${categoria}/${slug}/`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title,
      description: a.metaDescription,
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      images: [{ url: img, width: 1200, height: 675, alt: a.image.alt }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; categoria: string; slug: string }>;
}) {
  const { locale: rawLoc, categoria, slug } = await params;
  if (rawLoc !== "es" && rawLoc !== "en") notFound();
  const locale: Locale = rawLoc;
  const a = getArticle(categoria, slug, locale);
  if (!a) notFound();
  return <ArticleLayout a={a} locale={locale} />;
}
