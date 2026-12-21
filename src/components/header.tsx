"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { NAV, NAV_KEYS } from "@/lib/site";
import { Logo } from "./logo";
import { useSite } from "./providers";
import { WhatsAppButton } from "./whatsapp-button";
import { WhatsAppIcon } from "./icons";
import { LangSwitch } from "./lang-switch";


export function Header({ announcement }: { announcement?: string }) {
  const pathname = usePathname();
  const { count, t } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {announcement && (
        <div className="relative z-50 bg-maroon-800 text-cream-100">
          <p className="container-x truncate py-2.5 text-center text-xs tracking-wide sm:text-sm">{announcement}</p>
        </div>
      )}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-gold-200/60 bg-cream-50/85 shadow-[0_8px_30px_-20px_rgba(85,18,29,.35)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-3 transition-all duration-500 ${scrolled ? "h-[4.5rem]" : "h-20 sm:h-24"}`}>
          <Logo imgClassName={`transition-all duration-500 ${scrolled ? "h-14" : "h-16 sm:h-[84px]"}`} />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-base font-medium transition-colors 2xl:px-4 2xl:text-[1.075rem] ${
                  isActive(n.href) ? "text-maroon-800" : "text-ink/70 hover:text-maroon-700"
                }`}
              >
                {isActive(n.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-gold-100 ring-1 ring-gold-300/60" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {t(NAV_KEYS[n.href])}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch id="lang-desktop" className="hidden sm:inline-flex" />
            <WhatsAppButton
              intent={{ type: "general" }}
              className="hidden h-11 items-center gap-2 rounded-full bg-[#1faa53] px-4 text-base font-medium text-white transition hover:bg-[#1b9849] md:inline-flex"
              iconClassName="h-5 w-5"
              ariaLabel={t("wa.enquire")}
            >
              <span className="hidden 2xl:inline">{t("header.whatsapp")}</span>
            </WhatsAppButton>
            <Link
              href="/enquiry"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-maroon-700/15 bg-cream-50 text-maroon-700 transition hover:border-maroon-700/40"
              aria-label={t("header.list", { n: count })}
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rani-500 px-1 text-[10px] font-bold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-maroon-700 text-cream-50 xl:hidden"
              aria-label={t("nav.openMenu")}
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-maroon-950/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-cream-50 p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-maroon-700/20" aria-label={t("nav.closeMenu")}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl bg-gold-50 px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-maroon-700/70">{t("lang.label")}</span>
                <LangSwitch id="lang-mobile" />
              </div>
              <motion.nav
                className="mt-4 flex flex-col"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
              >
                {[...NAV, { href: "/enquiry", label: "" }].map((n) => (
                  <motion.div key={n.href} variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}>
                    <Link
                      href={n.href}
                      className={`flex items-center justify-between border-b border-gold-200/70 py-4 font-display text-2xl font-semibold ${
                        isActive(n.href) ? "text-maroon-700" : "text-ink/80"
                      }`}
                    >
                      {t(NAV_KEYS[n.href])}
                      {isActive(n.href) && <span className="h-2 w-2 rounded-full bg-gold-500" />}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
              <div className="mt-auto pt-8">
                <WhatsAppButton intent={{ type: "general" }} className="btn-wa w-full py-3.5">
                  {t("header.chat")}
                </WhatsAppButton>
                <p className="mt-4 text-center font-deva text-sm text-maroon-700/70">{t("brand.subline")}</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function FloatingWhatsApp() {
  const { activeProduct, t, lang } = useSite();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const options = [
    ...(activeProduct
      ? [{ label: t("float.askAbout", { code: activeProduct.code }), sub: (lang === "mr" && activeProduct.nameMr) || activeProduct.name, intent: { type: "product" as const, ...activeProduct } }]
      : []),
    { label: t("float.general"), sub: t("float.generalSub"), intent: { type: "general" as const } },
    { label: t("float.custom"), sub: t("float.customSub"), intent: { type: "custom" as const } },
    {
      label: t("float.delivery"),
      sub: t("float.deliverySub"),
      intent: activeProduct ? { type: "delivery" as const, ...activeProduct } : { type: "delivery" as const },
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="w-[min(88vw,320px)] overflow-hidden rounded-3xl border border-gold-200 bg-cream-50 shadow-lift"
          >
            <div className="bg-[#128c4a] px-5 py-4 text-white">
              <p className="font-display text-xl font-semibold">Revati Art and Crafts</p>
              <p className="text-xs text-white/80">{t("float.replies")}</p>
            </div>
            <ul className="p-2">
              {options.map((o) => (
                <li key={o.label}>
                  <WhatsAppButton
                    intent={o.intent}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-gold-50"
                    iconClassName="h-8 w-8 shrink-0 rounded-full bg-[#1faa53]/10 p-1.5 text-[#1faa53]"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-maroon-800">{o.label}</span>
                      <span className="block truncate text-xs text-ink/60">{o.sub}</span>
                    </span>
                  </WhatsAppButton>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#1faa53] text-white shadow-[0_12px_30px_-8px_rgba(31,170,83,.8)] transition hover:scale-105 sm:h-16 sm:w-16"
        aria-label={open ? t("float.close") : t("float.open")}
        aria-expanded={open}
      >
        {!open && <span className="absolute inset-0 animate-pulsering rounded-full bg-[#1faa53]" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "wa"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
            {open ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

export function Toast() {
  const { toast, t } = useSite();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-maroon-800 px-5 py-3 text-sm text-cream-50 shadow-lift"
          >
            <span className="h-2 w-2 rounded-full bg-gold-400" />
            {toast}
            <Link href="/enquiry" className="font-semibold text-gold-300 underline-offset-4 hover:underline">
              {t("toast.view")}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
