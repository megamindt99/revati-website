import fs from "node:fs/promises";
import path from "node:path";
import { seedDB } from "../seed";
import type { DB } from "../types";
import type { Repo } from "./repo";

const DATA_FILE = path.join(process.cwd(), "data", "db.json");
export const UPLOAD_DIR = path.join(process.cwd(), "storage", "uploads");

let cache: DB | null = null;
let queue: Promise<unknown> = Promise.resolve();

async function load(): Promise<DB> {
  if (cache) return cache;
  try {
    cache = JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as DB;
    if (backfill(cache)) await persist(cache);
  } catch {
    cache = seedDB();
    await persist(cache);
  }
  return cache;
}

/** One-time migration: adds the Marathi text to a database created before it existed. Runs once, so fields an admin later clears stay empty. */
function backfill(db: DB) {
  if (db.migrations?.includes("marathi")) return false;
  db.migrations = [...(db.migrations ?? []), "marathi"];
  const seed = seedDB();
  let changed = true;
  const fill = <T extends object>(target: T, source: T | undefined, keys: (keyof T)[]) => {
    if (!source) return;
    for (const k of keys)
      if (target[k] === undefined && source[k] !== undefined) {
        target[k] = source[k];
        changed = true;
      }
  };
  for (const p of db.products) fill(p, seed.products.find((s) => s.id === p.id), ["shortDescriptionMr", "descriptionMr", "featuresMr", "materialMr", "careMr"]);
  for (const c of db.categories) fill(c, seed.categories.find((s) => s.id === c.id), ["descriptionMr"]);
  fill(db.settings, seed.settings, ["announcementMr"]);
  return changed;
}

async function persist(db: DB) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = DATA_FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, DATA_FILE);
}

/** Serialises writes so concurrent requests never clobber each other. */
function mutate<T>(fn: (db: DB) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await load();
    const out = fn(db);
    await persist(db);
    return out;
  });
  queue = run.catch(() => undefined);
  return run;
}

function upsert<T extends { id: string }>(list: T[], item: T) {
  const i = list.findIndex((x) => x.id === item.id);
  if (i >= 0) list[i] = item;
  else list.push(item);
  return item;
}

export const localRepo: Repo = {
  listCategories: async () => [...(await load()).categories].sort((a, b) => a.order - b.order),
  upsertCategory: (c) => mutate((db) => upsert(db.categories, c)),
  deleteCategory: (id) => mutate((db) => void (db.categories = db.categories.filter((c) => c.id !== id))),

  listProducts: async () => [...(await load()).products],
  getProduct: async (k) => (await load()).products.find((p) => p.id === k || p.slug === k) ?? null,
  upsertProduct: (p) => mutate((db) => upsert(db.products, p)),
  deleteProduct: (id) => mutate((db) => void (db.products = db.products.filter((p) => p.id !== id))),

  listEnquiries: async () => [...(await load()).enquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  addEnquiry: (e) => mutate((db) => (db.enquiries.push(e), e)),
  updateEnquiry: (id, patch) =>
    mutate((db) => {
      const e = db.enquiries.find((x) => x.id === id);
      if (e) Object.assign(e, patch);
    }),
  deleteEnquiry: (id) => mutate((db) => void (db.enquiries = db.enquiries.filter((e) => e.id !== id))),

  listGallery: async () => [...(await load()).gallery].sort((a, b) => a.order - b.order),
  upsertGalleryItem: (g) => mutate((db) => upsert(db.gallery, g)),
  deleteGalleryItem: (id) => mutate((db) => void (db.gallery = db.gallery.filter((g) => g.id !== id))),

  getSettings: async () => (await load()).settings,
  saveSettings: (s) => mutate((db) => (db.settings = s)),

  async uploadImage(data, folder, filename) {
    const dir = path.join(UPLOAD_DIR, folder);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, filename), data);
    return `/media/${folder}/${filename}`;
  },
};
