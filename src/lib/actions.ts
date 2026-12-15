"use server";

import sharp from "sharp";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { repo, newId, usingSupabase } from "./db";
import { seedDB } from "./seed";
import { requireAdmin } from "./session";
import { checkPassword, createSessionToken, SESSION_COOKIE, SESSION_TTL_SECONDS } from "./auth";
import type { Availability, Category, EnquiryStatus, GalleryCategory, Product, SiteSettings } from "./types";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const list = (f: FormData, k: string) =>
  str(f, k)
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);
const lines = (f: FormData, k: string) =>
  str(f, k)
    .split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean);
const opt = (f: FormData, k: string) => str(f, k) || undefined;
const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

function refresh() {
  revalidatePath("/", "layout");
}

/* ───────────── Auth ───────────── */

const attempts = new Map<string, { n: number; until: number }>();

export async function loginAction(_: { error?: string } | undefined, form: FormData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const a = attempts.get(ip);
  if (a && a.until > Date.now()) return { error: "Too many attempts. Please wait a few minutes and try again." };

  if (!(await checkPassword(str(form, "password")))) {
    const n = (a?.n ?? 0) + 1;
    attempts.set(ip, { n, until: n >= 5 ? Date.now() + 5 * 60_000 : 0 });
    return { error: "Incorrect password." };
  }
  attempts.delete(ip);
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  const next = str(form, "next");
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/** One-time import of the starter catalogue into an empty Supabase database. */
export async function importStarterCatalogueAction() {
  await requireAdmin();
  if (!usingSupabase || (await repo.listProducts()).length) return;
  const db = seedDB();
  for (const c of db.categories) await repo.upsertCategory(c);
  for (const p of db.products) await repo.upsertProduct(p);
  for (const g of db.gallery) await repo.upsertGalleryItem(g);
  await repo.saveSettings(db.settings);
  revalidatePath("/", "layout");
}

/* ───────────── Images ───────────── */

const MAX_BYTES = 15 * 1024 * 1024;

export async function uploadImagesAction(form: FormData): Promise<{ urls: string[]; error?: string }> {
  await requireAdmin();
  const folder = slugify(str(form, "folder") || "misc") || "misc";
  const urls: string[] = [];
  for (const entry of form.getAll("files")) {
    if (!(entry instanceof File) || entry.size === 0) continue;
    if (!entry.type.startsWith("image/")) return { urls, error: `${entry.name} is not an image.` };
    if (entry.size > MAX_BYTES) return { urls, error: `${entry.name} is larger than 15 MB.` };
    try {
      const out = await sharp(Buffer.from(await entry.arrayBuffer()))
        .rotate()
        .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer();
      urls.push(await repo.uploadImage(out, folder, `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.webp`));
    } catch {
      return { urls, error: `Could not process ${entry.name}.` };
    }
  }
  return { urls };
}

/* ───────────── Products ───────────── */

export async function saveProductAction(_: unknown, form: FormData): Promise<{ error?: string; ok?: boolean }> {
  await requireAdmin();
  const id = str(form, "id");
  const name = str(form, "name");
  const code = str(form, "code").toUpperCase();
  if (!name || !code) return { error: "Product name and code are required." };

  const all = await repo.listProducts();
  if (all.some((p) => p.code.toUpperCase() === code && p.id !== id)) return { error: `Code ${code} is already used by another product.` };

  const existing = id ? await repo.getProduct(id) : null;
  let images: string[] = [];
  try {
    images = JSON.parse(str(form, "images") || "[]");
  } catch {}

  const slugBase = `${slugify(code)}-${slugify(name)}`;
  const product: Product = {
    id: existing?.id ?? newId("prd"),
    slug: existing && existing.code === code && existing.name === name ? existing.slug : slugBase,
    code,
    name,
    nameMr: str(form, "nameMr") || undefined,
    categoryId: str(form, "categoryId"),
    shortDescription: str(form, "shortDescription"),
    description: str(form, "description"),
    images: images.filter((u) => typeof u === "string"),
    colours: form.getAll("colours").map(String),
    features: list(form, "features"),
    material: str(form, "material"),
    dimensions: str(form, "dimensions") || undefined,
    care: str(form, "care"),
    shortDescriptionMr: opt(form, "shortDescriptionMr"),
    descriptionMr: opt(form, "descriptionMr"),
    featuresMr: lines(form, "featuresMr").length ? lines(form, "featuresMr") : undefined,
    materialMr: opt(form, "materialMr"),
    careMr: opt(form, "careMr"),
    availability: (str(form, "availability") as Availability) || "in_stock",
    featured: form.get("featured") === "on",
    tags: list(form, "tags").map((t) => t.toLowerCase()),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    price: existing?.price ?? null,
  };
  if (all.some((p) => p.slug === product.slug && p.id !== product.id)) product.slug += "-" + product.id.slice(-4);
  await repo.upsertProduct(product);
  refresh();
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  await repo.deleteProduct(id);
  refresh();
}

export async function quickUpdateProductAction(id: string, patch: { availability?: Availability; featured?: boolean }) {
  await requireAdmin();
  const p = await repo.getProduct(id);
  if (!p) return;
  await repo.upsertProduct({ ...p, ...patch, updatedAt: new Date().toISOString() });
  refresh();
}

/* ───────────── Categories ───────────── */

export async function saveCategoryAction(_: unknown, form: FormData): Promise<{ error?: string; ok?: boolean }> {
  await requireAdmin();
  const name = str(form, "name");
  if (!name) return { error: "Category name is required." };
  const id = str(form, "id") || newId("cat");
  const cats = await repo.listCategories();
  const slug = slugify(str(form, "slug") || name);
  if (cats.some((c) => c.slug === slug && c.id !== id)) return { error: "Another category already uses this URL slug." };
  const c: Category = {
    id,
    slug,
    name,
    nameMr: str(form, "nameMr") || undefined,
    description: str(form, "description"),
    descriptionMr: opt(form, "descriptionMr"),
    image: str(form, "image") || undefined,
    order: Number(str(form, "order")) || cats.length + 1,
  };
  await repo.upsertCategory(c);
  refresh();
  return { ok: true };
}

export async function deleteCategoryAction(id: string): Promise<{ error?: string }> {
  await requireAdmin();
  const used = (await repo.listProducts()).filter((p) => p.categoryId === id).length;
  if (used) return { error: `Move the ${used} product(s) in this category first.` };
  await repo.deleteCategory(id);
  refresh();
  return {};
}

/* ───────────── Enquiries ───────────── */

export async function updateEnquiryAction(id: string, patch: { status?: EnquiryStatus; notes?: string }) {
  await requireAdmin();
  await repo.updateEnquiry(id, patch);
  revalidatePath("/admin", "layout");
}

export async function deleteEnquiryAction(id: string) {
  await requireAdmin();
  await repo.deleteEnquiry(id);
  revalidatePath("/admin", "layout");
}

/* ───────────── Gallery ───────────── */

export async function addGalleryItemsAction(urls: string[], category: GalleryCategory, alt: string) {
  await requireAdmin();
  const existing = await repo.listGallery();
  let order = existing.reduce((m, g) => Math.max(m, g.order), 0);
  for (const src of urls) {
    await repo.upsertGalleryItem({ id: newId("g"), src, alt: alt || "Revati handmade rangoli", category, order: ++order });
  }
  refresh();
}

export async function updateGalleryItemAction(id: string, patch: { alt?: string; category?: GalleryCategory; order?: number }) {
  await requireAdmin();
  const g = (await repo.listGallery()).find((x) => x.id === id);
  if (!g) return;
  await repo.upsertGalleryItem({ ...g, ...patch });
  refresh();
}

export async function deleteGalleryItemAction(id: string) {
  await requireAdmin();
  await repo.deleteGalleryItem(id);
  refresh();
}

/* ───────────── Settings ───────────── */

export async function saveSettingsAction(_: unknown, form: FormData): Promise<{ error?: string; ok?: boolean }> {
  await requireAdmin();
  const prev = await repo.getSettings();
  const wa = str(form, "whatsappNumber").replace(/\D/g, "");
  if (wa.length < 10) return { error: "WhatsApp number must include the country code, e.g. 919637930252." };
  let heroImages: string[] = prev.heroImages;
  let testimonials = prev.testimonials;
  try {
    heroImages = JSON.parse(str(form, "heroImages"));
    testimonials = JSON.parse(str(form, "testimonials"));
  } catch {}
  const url = (v: string) => (v && !/^https?:\/\//.test(v) ? `https://${v}` : v);
  const s: SiteSettings = {
    announcement: str(form, "announcement"),
    announcementMr: opt(form, "announcementMr"),
    heroImages,
    whatsappNumber: wa,
    phoneDisplay: str(form, "phoneDisplay"),
    email: str(form, "email"),
    address: str(form, "address"),
    instagram: url(str(form, "instagram")),
    facebook: url(str(form, "facebook")),
    testimonials: testimonials.filter((t) => t.name && t.text),
  };
  await repo.saveSettings(s);
  refresh();
  return { ok: true };
}
