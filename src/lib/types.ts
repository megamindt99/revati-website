export type Availability = "in_stock" | "made_to_order" | "out_of_stock";

export interface Category {
  id: string;
  slug: string;
  name: string;
  nameMr?: string;
  description: string;
  descriptionMr?: string;
  image?: string;
  order: number;
}

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  nameMr?: string;
  categoryId: string;
  shortDescription: string;
  shortDescriptionMr?: string;
  description: string;
  descriptionMr?: string;
  images: string[];
  colours: string[];
  features: string[];
  featuresMr?: string[];
  material: string;
  materialMr?: string;
  dimensions?: string;
  care: string;
  careMr?: string;
  availability: Availability;
  featured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  /** Reserved for future checkout. Never shown while null. */
  price?: number | null;
}

export type EnquiryType = "product" | "general" | "custom" | "delivery" | "cart" | "contact";
export type EnquiryStatus = "new" | "contacted" | "converted" | "closed";

export interface Enquiry {
  id: string;
  type: EnquiryType;
  productCode?: string;
  productName?: string;
  items?: { code: string; name: string; qty: number }[];
  name?: string;
  phone?: string;
  city?: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
}

export type GalleryCategory = "designs" | "festival" | "closeups" | "craft" | "customers";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  place?: string;
  text: string;
}

export interface SiteSettings {
  announcement: string;
  announcementMr?: string;
  heroImages: string[];
  whatsappNumber: string; // digits only, with country code
  phoneDisplay: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  testimonials: Testimonial[];
}

export interface DB {
  categories: Category[];
  products: Product[];
  enquiries: Enquiry[];
  gallery: GalleryItem[];
  settings: SiteSettings;
  /** Data migrations already applied (local store only). */
  migrations?: string[];
}
