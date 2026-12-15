"use client";

import { useMemo, useState, useEffect, useDeferredValue } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./product-card";
import { WhatsAppButton } from "./whatsapp-button";
import { WOOL_COLOURS, colourName } from "@/lib/colours";
import { locCategory } from "@/lib/i18n";
import { useSite } from "./providers";

const SORTS = {
  featured: "shop.sort.featured",
  code: "shop.sort.code",
  newest: "shop.sort.newest",
  az: "shop.sort.az",
  za: "shop.sort.za",
} as const;
type Sort = keyof typeof SORTS;

export function ShopExplorer({ products, categories }: { products: Product[]; categories: Category[] }) {
  const router = useRouter();
  const sp = useSearchParams();
  const { t, lang } = useSite();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [cat, setCat] = useState(sp.get("category") ?? "all");
  const [sort, setSort] = useState<Sort>((sp.get("sort") as Sort) in SORTS ? (sp.get("sort") as Sort) : "featured");
  const [colour, setColour] = useState(sp.get("colour") ?? "");
  const [onlyAvailable, setOnlyAvailable] = useState(sp.get("available") === "1");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const dq = useDeferredValue(q);

  // keep URL shareable
  useEffect(() => {
    const p = new URLSearchParams();
    if (dq) p.set("q", dq);
    if (cat !== "all") p.set("category", cat);
    if (sort !== "featured") p.set("sort", sort);
    if (colour) p.set("colour", colour);
    if (onlyAvailable) p.set("available", "1");
    const s = p.toString();
    router.replace(s ? `/shop?${s}` : "/shop", { scroll: false });
  }, [dq, cat, sort, colour, onlyAvailable, router]);

  // follow external category links (e.g. footer) while on the page
  useEffect(() => {
    setCat(sp.get("category") ?? "all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp.get("category")]);

  const catBySlug = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, c])), [categories]);
  const catName = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, locCategory(c, lang).name])), [categories, lang]);
  const usedColours = useMemo(() => Object.keys(WOOL_COLOURS).filter((c) => products.some((p) => p.colours.includes(c))), [products]);

  const list = useMemo(() => {
    const terms = dq.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const activeCat = cat !== "all" ? catBySlug[cat] : null;
    const out = products.filter((p) => {
      if (activeCat && p.categoryId !== activeCat.id) return false;
      if (colour && !p.colours.includes(colour)) return false;
      if (onlyAvailable && p.availability === "out_of_stock") return false;
      if (!terms.length) return true;
      const hay = [p.name, p.code, p.code.replace("-", ""), p.nameMr, p.shortDescription, p.shortDescriptionMr, p.description, p.descriptionMr, catName[p.categoryId], ...p.tags, ...p.colours, ...p.colours.map((c) => colourName(c, "mr"))].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    const byCode = (a: Product, b: Product) => a.code.localeCompare(b.code, undefined, { numeric: true });
    const nm = (x: Product) => (lang === "mr" && x.nameMr) || x.name;
    const sorters: Record<Sort, (a: Product, b: Product) => number> = {
      featured: (a, b) => Number(b.featured) - Number(a.featured) || byCode(a, b),
      code: byCode,
      newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
      az: (a, b) => nm(a).localeCompare(nm(b), lang),
      za: (a, b) => nm(b).localeCompare(nm(a), lang),
    };
    return out.sort(sorters[sort]);
  }, [products, dq, cat, colour, onlyAvailable, sort, catBySlug, catName, lang]);

  const activeCategory = cat !== "all" ? catBySlug[cat] : null;
  const activeFilters = (cat !== "all" ? 1 : 0) + (colour ? 1 : 0) + (onlyAvailable ? 1 : 0);
  const reset = () => {
    setQ("");
    setCat("all");
    setColour("");
    setOnlyAvailable(false);
    setSort("featured");
  };

  return (
    <div className="container-x py-12">
      {/* toolbar */}
      <div className="sticky top-16 z-30 -mx-5 mb-8 border-b border-gold-200/60 bg-cream-100/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">{t("shop.searchLabel")}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("shop.search")}
              className="input h-12 rounded-full !pl-11 !pr-10"
              type="search"
            />
            {q && (
              <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/40 hover:text-ink" aria-label={t("shop.clearSearch")}>
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="flex gap-3">
            <button onClick={() => setFiltersOpen((v) => !v)} className="btn-outline h-12 flex-1 md:flex-none" aria-expanded={filtersOpen}>
              <SlidersHorizontal className="h-4 w-4" /> {t("shop.filters")} {activeFilters > 0 && <span className="rounded-full bg-maroon-700 px-1.5 text-[10px] text-cream-50">{activeFilters}</span>}
            </button>
            <label className="relative flex-1 md:flex-none">
              <span className="sr-only">{t("shop.sortBy")}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input h-12 cursor-pointer rounded-full !pr-8 md:w-48">
                {Object.entries(SORTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {t("shop.sortPrefix")}: {t(v)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* category chips */}
        <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {[{ slug: "all", name: t("shop.all"), id: "all" }, ...categories.map((c) => ({ ...c, name: locCategory(c, lang).name }))].map((c) => {
            const active = cat === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => setCat(c.slug)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${active ? "text-cream-50" : "bg-cream-50 text-ink/70 ring-1 ring-gold-200 hover:text-maroon-700"}`}
              >
                {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-maroon-700" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{c.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="flex flex-col gap-5 pt-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="label">{t("shop.colour")}</p>
                  <div className="flex flex-wrap gap-2">
                    {usedColours.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColour(colour === c ? "" : c)}
                        title={colourName(c, lang)}
                        aria-label={t("shop.filterBy", { c: colourName(c, lang) })}
                        aria-pressed={colour === c}
                        className={`h-8 w-8 rounded-full border-2 transition ${colour === c ? "scale-110 border-maroon-700 ring-2 ring-gold-300" : "border-cream-50 ring-1 ring-black/10 hover:scale-110"}`}
                        style={{ background: WOOL_COLOURS[c] }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} className="h-4 w-4 accent-maroon-700" />
                    {t("shop.hideUnavailable")}
                  </label>
                  <button onClick={reset} className="text-sm font-medium text-maroon-700 underline-offset-4 hover:underline">
                    {t("shop.reset")}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {activeCategory && (
        <motion.div key={activeCategory.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 max-w-2xl">
          <p className="font-deva text-gold-600">{locCategory(activeCategory, lang).altName}</p>
          <h2 className="text-4xl font-semibold">{locCategory(activeCategory, lang).name}</h2>
          <p className="mt-2 text-ink/65">{locCategory(activeCategory, lang).description}</p>
        </motion.div>
      )}

      <p className="mb-5 text-sm text-ink/55" aria-live="polite">
        {t("shop.showing", { n: list.length, total: products.length })}
        {colour && t("shop.inColour", { c: colourName(colour, lang) })}
      </p>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} categoryName={catName[p.categoryId]} priority={i < 4} />
          ))}
        </AnimatePresence>
      </motion.div>

      {(list.length === 0 || activeCategory?.slug === "custom-handmade-designs") && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card mx-auto mt-6 max-w-2xl p-10 text-center">
          <h3 className="text-3xl font-semibold">{list.length === 0 && activeCategory?.slug !== "custom-handmade-designs" ? t("shop.noMatch") : t("shop.madeForYou")}</h3>
          <p className="mx-auto mt-3 max-w-md text-ink/65">
            {t("shop.customText")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <WhatsAppButton intent={{ type: "custom", details: q || undefined }}>{t("common.requestCustom")}</WhatsAppButton>
            {list.length === 0 && (
              <button onClick={reset} className="btn-outline">
                {t("shop.clear")}
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
