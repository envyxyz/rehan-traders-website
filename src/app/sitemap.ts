import type { MetadataRoute } from "next"

import { site } from "@/content"
import { brands, guides, services } from "@/content-large"

export const dynamic = "force-static"

/**
 * Sitemap with image references for Google Image Sitemaps.
 * Uses a fixed lastModified so builds don't churn the date on every deploy
 * (Google treats a changed lastmod as a recrawl signal — only bump it when
 * the page content actually changes).
 *
 * @see https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Bump this date when meaningful site content changes (copy, services, images).
  // 7 Nov 2026: every page got a new title and description, and some got in-copy links.
  // 15 Nov 2026: repair pages got a second (detail) photo; brand pages, the Hafeez Center page (/visit) and the price guide added.
  const lastModified = "2026-11-15"
  // 23 Dec 2026: headings, titles, questions and links on the home, repairs, reviews, FAQ, repair and brand pages.
  const changed = "2026-12-23"

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/`,
      lastModified: changed,
      images: [
        `${site.url}/images/storefront-1280.webp`,
        `${site.url}/images/microscope-bench-1280.webp`,
        `${site.url}/images/logo.png`,
      ],
    },
    {
      url: `${site.url}/repairs`,
      lastModified: changed,
    },
    {
      url: `${site.url}/quote`,
      lastModified,
    },
    {
      url: `${site.url}/book`,
      lastModified,
    },
    {
      url: `${site.url}/visit`,
      lastModified,
      images: [
        `${site.url}/images/storefront-1280.webp`,
      ],
    },
    {
      url: `${site.url}/courier`,
      lastModified,
    },
    {
      url: `${site.url}/reviews`,
      lastModified: changed,
    },
    {
      url: `${site.url}/faq`,
      lastModified: changed,
    },
    {
      url: `${site.url}/guides`,
      lastModified,
    },
    {
      url: `${site.url}/about`,
      lastModified,
      images: [
        `${site.url}/images/microscope-bench-1280.webp`,
        `${site.url}/images/workbench-team-1280.webp`,
      ],
    },
    {
      url: `${site.url}/privacy`,
      lastModified,
    },
    {
      url: `${site.url}/terms`,
      lastModified,
    },
  ]

  // 13 Nov 2026: every repair page got its long section and more questions.
  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.url}/repairs/${s.slug}`,
    lastModified: changed,
    images: [s.image, s.detailPhoto].filter(Boolean).map((n) => `${site.url}/images/${n}-1280.webp`),
  }))

  const brandRoutes: MetadataRoute.Sitemap = brands.map((b) => ({
    url: `${site.url}/repairs/${b.slug}`,
    lastModified: changed,
    images: [b.image, b.detailPhoto].filter(Boolean).map((n) => `${site.url}/images/${n}-1280.webp`),
  }))

  const guideRoutes: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${site.url}/guides/${g.slug}`,
    lastModified: g.updated,
    images: g.figure ? [`${site.url}/guides/figures/${g.slug}.png`] : [], // a guide without a drawing has no PNG
  }))

  return [...staticRoutes, ...serviceRoutes, ...brandRoutes, ...guideRoutes]
}
