"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translator, type Lang, type T } from "@/lib/i18n";

export interface CartItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  nameMr?: string;
  image: string;
  qty: number;
}

interface Ctx {
  whatsapp: string;
  lang: Lang;
  t: T;
  items: CartItem[];
  count: number;
  add: (i: Omit<CartItem, "qty">) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
  toast: string | null;
  notify: (msg: string) => void;
  activeProduct: ActiveP | null;
  setActiveProduct: (p: ActiveP | null) => void;
}

type ActiveP = { name: string; nameMr?: string; code: string };

const SiteCtx = createContext<Ctx | null>(null);
const KEY = "revati-enquiry-list";

export function SiteProvider({ whatsapp, lang, children }: { whatsapp: string; lang: Lang; children: React.ReactNode }) {
  const t = useMemo(() => translator(lang), [lang]);
  const [items, setItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [activeProduct, setActiveProduct] = useState<ActiveP | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      whatsapp,
      lang,
      t,
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      add: (i) => {
        setItems((prev) => (prev.some((p) => p.id === i.id) ? prev.map((p) => (p.id === i.id ? { ...p, qty: p.qty + 1 } : p)) : [...prev, { ...i, qty: 1 }]));
        notify(t("toast.added", { name: (lang === "mr" && i.nameMr) || i.name }));
      },
      setQty: (id, qty) => setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, Math.min(99, qty)) } : p))),
      remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      clear: () => setItems([]),
      has: (id) => items.some((p) => p.id === id),
      toast,
      notify,
      activeProduct,
      setActiveProduct,
    }),
    [whatsapp, lang, t, items, toast, notify, activeProduct]
  );

  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}

export function useSite() {
  const c = useContext(SiteCtx);
  if (!c) throw new Error("useSite must be used inside SiteProvider");
  return c;
}

/** Registers the product being viewed so the floating WhatsApp button can reference it. */
export function ActiveProduct({ name, nameMr, code }: ActiveP) {
  const { setActiveProduct } = useSite();
  useEffect(() => {
    setActiveProduct({ name, nameMr, code });
    return () => setActiveProduct(null);
  }, [name, nameMr, code, setActiveProduct]);
  return null;
}
