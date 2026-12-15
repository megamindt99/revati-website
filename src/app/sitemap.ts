import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const now = new Date();
  const pages = ["", "/shop", "/collection", "/gallery", "/about", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...categories.map((c) => ({ url: `${SITE.url}/shop?category=${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((p) => ({
      url: `${SITE.url}/shop/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.9 : 0.7,
      images: p.images.slice(0, 3).map((i) => (i.startsWith("http") ? i : `${SITE.url}${i}`)),
    })),
  ];
}
