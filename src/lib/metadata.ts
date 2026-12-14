import type { Metadata, Viewport } from "next";
import { getDict, localePath, type Lang } from "@/i18n";
import { site } from "@/site.config";

/** Page metadata with canonical and hreflang links, so each language is indexed as its own page. */
export function pageMetadata(lang: Lang, path: string, page?: { title: string; description: string }): Metadata {
  const t = getDict(lang);
  return {
    ...(page ? { title: page.title, description: page.description } : {}),
    alternates: {
      canonical: localePath(lang, path),
      languages: { en: localePath("en", path), id: localePath("id", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      title: page ? `${page.title} · Sweepo` : t.meta.ogTitle,
      description: page?.description ?? t.meta.ogDescription,
      url: localePath(lang, path),
      type: "website",
      siteName: "Sweepo",
      locale: t.locale,
      // Pages that set their own openGraph lose the folder's hashed image, so they point at a
      // fixed copy in public/brand (keep it in step with the opengraph-image.png files).
      images: [{ url: `/brand/og-${lang}.png`, width: 1200, height: 630, alt: t.meta.ogTitle }],
    },
  };
}

/** The defaults every page in a language starts from. */
export function rootMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: "%s · Sweepo" },
    description: t.meta.description,
    applicationName: "Sweepo",
    authors: [{ name: site.publisher }],
    creator: site.publisher,
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E0E5EC" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1B1F" },
  ],
};
