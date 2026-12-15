import { NextResponse } from "next/server";
import { repo, usingSupabase } from "@/lib/db";
import { isAdmin } from "@/lib/session";
import { seedDB } from "@/lib/seed";

/**
 * One-time import of the starter catalogue into an empty Supabase database.
 * Call while signed in as admin:  POST /api/admin/seed
 */
export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!usingSupabase) return NextResponse.json({ error: "Supabase is not configured; the local store seeds itself." }, { status: 400 });
  if ((await repo.listProducts()).length) return NextResponse.json({ error: "Database already has products; nothing imported." }, { status: 409 });
  const db = seedDB();
  for (const c of db.categories) await repo.upsertCategory(c);
  for (const p of db.products) await repo.upsertProduct(p);
  for (const g of db.gallery) await repo.upsertGalleryItem(g);
  await repo.saveSettings(db.settings);
  return NextResponse.json({ ok: true, categories: db.categories.length, products: db.products.length, gallery: db.gallery.length });
}
