import "server-only";
import { cache } from "react";
import { repo } from "./db";
import type { Product } from "./types";

export const getCategories = cache(() => repo.listCategories());
export const getSettings = cache(() => repo.getSettings());
export const getGallery = cache(() => repo.listGallery());

export const getProducts = cache(async () => {
  const list = await repo.listProducts();
  return list.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
});

export const getProductBySlug = cache((slug: string) => repo.getProduct(slug));

export async function getRelated(p: Product, n = 4) {
  const all = (await getProducts()).filter((x) => x.id !== p.id && x.availability !== "out_of_stock");
  const tagScore = (x: Product) => x.tags.filter((t) => p.tags.includes(t)).length;
  return all
    .map((x) => ({ x, s: (x.categoryId === p.categoryId ? 3 : 0) + tagScore(x) + (x.featured ? 0.5 : 0) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((r) => r.x);
}
