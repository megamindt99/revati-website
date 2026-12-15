import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { seedDB } from "../seed";
import type { Category, Enquiry, GalleryItem, Product, SiteSettings } from "../types";
import type { Repo } from "./repo";

/**
 * Supabase (Postgres + Storage) implementation. Used automatically when
 * SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set. Schema: supabase/schema.sql.
 * Runs server-side only with the service-role key; the browser never talks to
 * Supabase directly, so Row Level Security can stay locked down.
 */
let client: SupabaseClient | null = null;
const sb = () =>
  (client ??= createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  }));
const BUCKET = process.env.SUPABASE_BUCKET || "media";

function check<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(`Supabase: ${res.error.message}`);
  return res.data;
}

// snake_case <-> camelCase mapping
const toRow = (o: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace(/[A-Z]/g, (m) => "_" + m.toLowerCase()), v ?? null]));
const fromRow = <T>(o: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()), v ?? undefined])) as T;

export const supabaseRepo: Repo = {
  async listCategories() {
    const rows = check(await sb().from("categories").select("*").order("order"));
    return (rows ?? []).map((r) => fromRow<Category>(r));
  },
  async upsertCategory(c) {
    check(await sb().from("categories").upsert(toRow({ ...c })));
    return c;
  },
  async deleteCategory(id) {
    check(await sb().from("categories").delete().eq("id", id));
  },

  async listProducts() {
    const rows = check(await sb().from("products").select("*").order("created_at"));
    return (rows ?? []).map((r) => fromRow<Product>(r));
  },
  async getProduct(k) {
    if (!/^[a-z0-9-]+$/i.test(k)) return null;
    const rows = check(await sb().from("products").select("*").or(`id.eq.${k},slug.eq.${k}`).limit(1));
    return rows?.[0] ? fromRow<Product>(rows[0]) : null;
  },
  async upsertProduct(p) {
    check(await sb().from("products").upsert(toRow({ ...p })));
    return p;
  },
  async deleteProduct(id) {
    check(await sb().from("products").delete().eq("id", id));
  },

  async listEnquiries() {
    const rows = check(await sb().from("enquiries").select("*").order("created_at", { ascending: false }));
    return (rows ?? []).map((r) => fromRow<Enquiry>(r));
  },
  async addEnquiry(e) {
    check(await sb().from("enquiries").insert(toRow({ ...e })));
    return e;
  },
  async updateEnquiry(id, patch) {
    check(await sb().from("enquiries").update(toRow({ ...patch })).eq("id", id));
  },
  async deleteEnquiry(id) {
    check(await sb().from("enquiries").delete().eq("id", id));
  },

  async listGallery() {
    const rows = check(await sb().from("gallery").select("*").order("order"));
    return (rows ?? []).map((r) => fromRow<GalleryItem>(r));
  },
  async upsertGalleryItem(g) {
    check(await sb().from("gallery").upsert(toRow({ ...g })));
    return g;
  },
  async deleteGalleryItem(id) {
    check(await sb().from("gallery").delete().eq("id", id));
  },

  async getSettings() {
    const rows = check(await sb().from("settings").select("data").eq("id", 1).limit(1));
    return (rows?.[0]?.data as SiteSettings) ?? seedDB().settings;
  },
  async saveSettings(s) {
    check(await sb().from("settings").upsert({ id: 1, data: s }));
    return s;
  },

  async uploadImage(data, folder, filename) {
    const key = `${folder}/${filename}`;
    check(await sb().storage.from(BUCKET).upload(key, data, { contentType: "image/webp", upsert: true }));
    return sb().storage.from(BUCKET).getPublicUrl(key).data.publicUrl;
  },
};
