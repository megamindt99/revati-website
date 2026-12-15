"use client";

import { FitImage } from "@/components/fit-image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useSite } from "@/components/providers";
import { useWhatsApp } from "@/components/whatsapp-button";
import { WhatsAppIcon } from "@/components/icons";
import { PriceOnEnquiry } from "@/components/product-bits";

export default function EnquiryListPage() {
  const { items, setQty, remove, clear, count, t, lang } = useSite();
  const nm = (i: { name: string; nameMr?: string }) => (lang === "mr" && i.nameMr ? i.nameMr : i.name);
  const { open } = useWhatsApp();

  const send = () => open({ type: "cart", items: items.map((i) => ({ name: i.name, nameMr: i.nameMr, code: i.code, qty: i.qty })) });

  return (
    <div className="container-x py-14">
      <h1 className="text-5xl font-bold">{t("list.title")}</h1>
      <p className="mt-2 text-ink/65">{t("list.sub")}</p>

      {items.length === 0 ? (
        <div className="card mx-auto mt-12 max-w-lg p-12 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-gold-500" />
          <h2 className="mt-4 text-3xl font-semibold">{t("list.empty")}</h2>
          <p className="mt-2 text-ink/60">{t("list.emptyText")}</p>
          <Link href="/shop" className="btn-primary mt-6">{t("common.browse")}</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {items.map((i) => (
                <motion.li key={i.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="card flex items-center gap-4 p-3 sm:p-4">
                  <Link href={`/shop/${i.slug}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-cream-200 sm:h-24 sm:w-24">
                    {i.image && <FitImage src={i.image} alt={nm(i)} sizes="96px" />}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gold-600">{i.code}</p>
                    <Link href={`/shop/${i.slug}`} className="block truncate font-display text-xl font-semibold text-maroon-800 hover:underline">{nm(i)}</Link>
                    <PriceOnEnquiry lang={lang} className="!text-sm" />
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-gold-200 bg-cream-50 p-1">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-gold-100" aria-label={t("list.dec", { name: nm(i) })}><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-6 text-center text-sm font-semibold" aria-label={t("list.qty")}>{i.qty}</span>
                    <button onClick={() => setQty(i.id, i.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-gold-100" aria-label={t("list.inc", { name: nm(i) })}><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <button onClick={() => remove(i.id)} className="grid h-9 w-9 place-items-center rounded-full text-ink/40 hover:bg-maroon-50 hover:text-maroon-600" aria-label={t("list.remove", { name: nm(i) })}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <aside className="card h-fit p-7 lg:sticky lg:top-24">
            <h2 className="text-3xl font-semibold">{t("list.summary")}</h2>
            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink/60">{t("list.designs")}</dt><dd className="font-semibold">{items.length}</dd></div>
              <div className="flex justify-between"><dt className="text-ink/60">{t("list.pieces")}</dt><dd className="font-semibold">{count}</dd></div>
              <div className="flex justify-between border-t border-gold-200 pt-3"><dt className="text-ink/60">{t("list.price")}</dt><dd><PriceOnEnquiry lang={lang} className="!text-base" /></dd></div>
            </dl>
            <button onClick={send} className="btn-wa mt-6 w-full py-4 text-base">
              <WhatsAppIcon className="h-5 w-5" /> {t("list.send")}
            </button>
            <p className="mt-3 text-center text-xs text-ink/50">{t("list.note")}</p>
            <button onClick={clear} className="mt-4 w-full text-center text-sm text-ink/50 hover:text-maroon-700">{t("list.clear")}</button>
          </aside>
        </div>
      )}
    </div>
  );
}
