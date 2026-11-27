import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  SITE_URL,
  OG_DEFAULT,
  absolute,
  getCategories,
  getCategory,
  getPillar,
  trimTitle,
  type Locale,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: { locale: string; categoria: string }[] = [];
  for (const locale of ["es", "en"]) {
    for (const c of getCategories()) {
      out.push({ locale, categoria: c.slug });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; categoria: string }>;
}): Promise<Metadata> {
  const { locale: rawLoc, categoria } = await params;
  const locale: Locale = rawLoc === "en" ? "en" : "es";
  const a = getPillar(categoria, locale);
  const c = getCategory(categoria);
  if (!a && !c) return {};
  const title = a
    ? trimTitle(a.seoTitle)
    : locale === "en"
    ? `${c!.nameEn} | Flora Liv FuXion`
    : `${c!.name} | Flora Liv FuXion`;
  const description = a
    ? a.metaDescription
    : locale === "en"
    ? c!.descriptionEn
    : c!.description;
  const url = `${SITE_URL}/${locale}/${categoria}/`;
  const img = a?.imageUrl ? absolute(a.imageUrl) : OG_DEFAULT();
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        es: `${SITE_URL}/es/${categoria}/`,
        en: `${SITE_URL}/en/${categoria}/`,
        "x-default": `${SITE_URL}/es/${categoria}/`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      images: [{ url: img, width: 1200, height: 675, alt: a?.image.alt || title }],
    },
  };
}

export default async function PillarPage({
  params,
}: {
  params: Promise<{ locale: string; categoria: string }>;
}) {
  const { locale: rawLoc, categoria } = await params;
  if (rawLoc !== "es" && rawLoc !== "en") notFound();
  const locale: Locale = rawLoc;
  const a = getPillar(categoria, locale);
  if (!a) notFound();
  return <ArticleLayout a={a} locale={locale} />;
}
