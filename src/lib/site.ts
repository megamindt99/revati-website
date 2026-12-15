import type { TKey } from "./i18n";

export const SITE = {
  name: "Revati Art and Crafts",
  shortName: "Revati",
  tagline: "Handmade Creations for Your Home",
  taglineMr: "तुमच्या घरासाठी हाताने बनवलेली कलाकृती",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Handmade fur wool rangoli by Revati Art and Crafts. Reusable, vibrant rangoli designs, peacock, lotus, swastik, toran and grand festive sets, crafted at home with love for every festival.",
  keywords: [
    "handmade wool rangoli",
    "fur wool rangoli online",
    "handmade rangoli sets",
    "decorative rangoli for festivals",
    "reusable rangoli designs",
    "handmade Indian home decor",
    "readymade rangoli",
    "Diwali rangoli decoration",
    "rangoli toran",
  ],
  defaultWhatsApp: "919637930252",
  defaultPhone: "+91 96379 30252",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop Products" },
  { href: "/collection", label: "Our Collection" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export const NAV_KEYS: Record<string, TKey> = {
  "/": "nav.home",
  "/shop": "nav.shop",
  "/collection": "nav.collection",
  "/gallery": "nav.gallery",
  "/about": "nav.about",
  "/contact": "nav.contact",
  "/enquiry": "nav.enquiryList",
};

