"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";
import { Lightbox } from "./lightbox";
import { useSite } from "./providers";
import type { TKey } from "@/lib/i18n";

const TAB_KEYS: Record<GalleryCategory | "all", TKey> = {
  all: "gal.all",
  designs: "gal.designs",
  festival: "gal.festival",
  closeups: "gal.closeups",
  craft: "gal.craft",
  customers: "gal.customers",
};

export const GALLERY_TABS: { key: GalleryCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "designs", label: "Rangoli Designs" },
  { key: "festival", label: "Festival Decorations" },
  { key: "closeups", label: "Product Close-ups" },
  { key: "craft", label: "Handmade Craftsmanship" },
  { key: "customers", label: "Customer Photos" },
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const { t: tr } = useSite();
  const [tab, setTab] = useState<GalleryCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => (tab === "all" ? items : items.filter((g) => g.category === tab)), [items, tab]);
  const tabs = GALLERY_TABS.filter((t) => t.key === "all" || items.some((g) => g.category === t.key) || t.key === "customers");

  return (
    <div className="container-x py-14">
      <div className="no-scrollbar mb-10 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${tab === t.key ? "text-cream-50" : "bg-cream-50 text-ink/70 ring-1 ring-gold-200 hover:text-maroon-700"}`}
          >
            {tab === t.key && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-maroon-700" />}
            <span className="relative">{tr(TAB_KEYS[t.key])}</span>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="card mx-auto max-w-xl p-10 text-center">
          <h3 className="text-3xl font-semibold">{tr("gal.emptyTitle")}</h3>
          <p className="mt-3 text-ink/65">{tr("gal.emptyText")}</p>
        </div>
      ) : (
        <motion.div layout className="columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {shown.map((g, i) => (
              <motion.button
                layout
                key={g.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.3) }}
                onClick={() => setOpen(i)}
                className="group relative mb-3 block w-full overflow-hidden rounded-3xl bg-cream-200 shadow-soft sm:mb-5"
                aria-label={tr("gal.open", { alt: g.alt })}
              >
                <Image src={g.src} alt={g.alt} width={800} height={800} sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw" className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-maroon-950/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="flex w-full items-center justify-between gap-2 text-left text-sm text-cream-50">
                    {g.alt}
                    <Expand className="h-4 w-4 shrink-0" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Lightbox images={shown.map((g) => ({ src: g.src, alt: g.alt }))} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}
