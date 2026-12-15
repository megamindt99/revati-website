"use client";

import { FitImage } from "./fit-image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { AvailabilityBadge, PriceOnEnquiry, Swatches } from "./product-bits";
import { WhatsAppButton } from "./whatsapp-button";
import { useSite } from "./providers";
import { locProduct } from "@/lib/i18n";

export function ProductCard({ product: p, categoryName, priority = false }: { product: Product; categoryName?: string; priority?: boolean }) {
  const { add, has, lang, t } = useSite();
  const L = locProduct(p, lang);
  const inList = has(p.id);
  const href = `/shop/${p.slug}`;
  const [main, alt] = [p.images[0] ?? "/og-image.jpg", p.images[1]];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold-200/70 bg-cream-50 shadow-soft transition-shadow duration-500 hover:shadow-lift"
    >
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-cream-200" aria-label={t("common.viewDetailsOf", { name: L.name })}>
        <FitImage
          src={main}
          alt={`${L.name} (${p.code})`}
          priority={priority}
          sizes="(min-width:1280px) 22vw, (min-width:768px) 33vw, 50vw"
          className="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        {alt && (
          <div className="absolute inset-0 bg-cream-200 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
            <FitImage src={alt} alt="" sizes="(min-width:1280px) 22vw, (min-width:768px) 33vw, 50vw" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-maroon-700/90 px-3 py-1 font-display text-sm font-bold tracking-wide text-gold-200 backdrop-blur">{p.code}</span>
        {p.featured && <span className="absolute right-3 top-3 rounded-full bg-gold-300 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-maroon-900">{t("common.bestseller")}</span>}
        <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-cream-50 text-maroon-700 opacity-0 shadow transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          {categoryName ? <span className="truncate text-[11px] font-medium uppercase tracking-wider text-gold-600">{categoryName}</span> : <span />}
          <AvailabilityBadge value={p.availability} lang={lang} className="hidden sm:inline-flex" />
        </div>
        <h3 className="font-display text-xl font-semibold leading-tight text-maroon-800 sm:text-[1.4rem]">
          <Link href={href} className="hover:text-maroon-600">
            {L.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/65">{L.shortDescription}</p>
        <div className="mt-3 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <Swatches colours={p.colours} max={6} lang={lang} />
          <PriceOnEnquiry lang={lang} className="whitespace-nowrap !text-[0.95rem] sm:!text-base" />
        </div>

        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-4 sm:grid-cols-2">
          <Link href={href} className="btn-outline whitespace-nowrap !px-3 !py-2.5 text-xs sm:text-sm">
            <span className="sm:hidden">{t("common.details")}</span>
            <span className="hidden sm:inline">{t("common.viewDetails")}</span>
          </Link>
          <WhatsAppButton
            intent={{ type: "product", name: p.name, nameMr: p.nameMr, code: p.code }}
            className="btn-wa !px-3 !py-2.5 text-xs sm:text-sm"
            iconClassName="h-4 w-4"
            ariaLabel={t("wa.enquireAbout", { name: L.name })}
          >
            <span className="hidden sm:inline">{t("wa.enquireShort")}</span>
          </WhatsAppButton>
        </div>
        <button
          onClick={() => add({ id: p.id, slug: p.slug, code: p.code, name: p.name, nameMr: p.nameMr, image: main })}
          className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium transition ${
            inList ? "text-leaf-600" : "text-ink/55 hover:text-maroon-700"
          }`}
        >
          {inList ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {inList ? t("common.inList") : t("common.addToList")}
        </button>
      </div>
    </motion.article>
  );
}
