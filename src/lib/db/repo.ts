import type { Category, Enquiry, GalleryItem, Product, SiteSettings } from "../types";

/**
 * Storage-agnostic data access. The site talks only to this interface, so the
 * backing store (local JSON for development, Supabase/Postgres in production)
 * can be swapped without touching any page or component.
 */
export interface Repo {
  listCategories(): Promise<Category[]>;
  upsertCategory(c: Category): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  listProducts(): Promise<Product[]>;
  getProduct(idOrSlug: string): Promise<Product | null>;
  upsertProduct(p: Product): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  listEnquiries(): Promise<Enquiry[]>;
  addEnquiry(e: Enquiry): Promise<Enquiry>;
  updateEnquiry(id: string, patch: Partial<Enquiry>): Promise<void>;
  deleteEnquiry(id: string): Promise<void>;

  listGallery(): Promise<GalleryItem[]>;
  upsertGalleryItem(g: GalleryItem): Promise<GalleryItem>;
  deleteGalleryItem(id: string): Promise<void>;

  getSettings(): Promise<SiteSettings>;
  saveSettings(s: SiteSettings): Promise<SiteSettings>;

  /** Stores an (already optimised) image and returns its public URL. */
  uploadImage(data: Buffer, folder: string, filename: string): Promise<string>;
}
