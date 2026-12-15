"use client";

import { FitImage } from "../fit-image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Hand, Recycle, Sparkles } from "lucide-react";
import { Diya, Mandala, TempleBell } from "../icons";
import { WhatsAppButton } from "../whatsapp-button";
import { useSite } from "../providers";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ images }: { images: string[] }) {
  const { t } = useSite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const slides = images.length ? images : ["/products/r-15/photo.webp"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  const words = t("hero.title").split(" ");

  return (
    <section ref={ref} className="relative overflow-hidden pb-20 pt-6 sm:pb-28 lg:pt-10">
      {/* decorative layer */}
      <motion.div style={{ rotate }} className="pointer-events-none absolute -left-48 top-10 hidden h-[40rem] w-[40rem] text-gold-400/20 md:block">
        <Mandala className="h-full w-full animate-spin-slower" />
      </motion.div>
      <TempleBell className="pointer-events-none absolute left-[6%] top-0 hidden h-28 w-12 origin-top animate-sway lg:block" />
      <TempleBell className="pointer-events-none absolute right-[4%] top-0 hidden h-24 w-10 origin-top animate-sway [animation-delay:-1.5s] lg:block" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div style={{ y: yText }} className="relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="chip mb-6">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            {t("hero.chip")}
            <span className="font-deva text-maroon-600/80">· {t("hero.chipAlt")}</span>
          </motion.p>

          <h1 className="text-[2.7rem] font-bold leading-[0.98] sm:text-6xl lg:text-[4.6rem]">
            {words.map((w, n) => (
              <motion.span
                key={n}
                className={`mr-[0.22em] inline-block ${w.startsWith("*") ? "italic text-gold-gradient" : w.startsWith("~") ? "italic text-rani-500" : ""}`}
                initial={{ opacity: 0, y: 40, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.15 + n * 0.07 }}
              >
                {w.replace(/^[*~]/, "")}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70"
          >
            {t("hero.sub")}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.95 }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary px-7 py-3.5 text-base">
              {t("hero.explore")} <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton intent={{ type: "general" }} className="btn-wa px-7 py-3.5 text-base" />
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.1 } } }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink/70"
          >
            {[
              { i: Hand, t: t("hero.trust1") },
              { i: Recycle, t: t("hero.trust2") },
              { i: Sparkles, t: t("hero.trust3") },
            ].map(({ i: Icon, t: label }) => (
              <motion.li key={label} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-maroon-700 text-gold-300">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* visual */}
        <motion.div style={{ y: yImg }} className="relative mx-auto w-full max-w-[34rem]">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 arch bg-gradient-to-b from-gold-300 via-gold-200 to-transparent opacity-70 blur-[2px]" />
            <div className="arch relative aspect-[4/5] overflow-hidden border-[6px] border-cream-50 bg-cream-200 shadow-lift ring-1 ring-gold-300">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={slides[i]}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: EASE }}
                >
                  <FitImage src={slides[i]} alt={t("hero.alt")} priority={i === 0} sizes="(min-width:1024px) 34rem, 90vw" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-maroon-950/50 to-transparent" />
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5">
                {slides.map((s, n) => (
                  <button
                    key={s}
                    onClick={() => setI(n)}
                    className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-gold-300" : "w-1.5 bg-cream-50/70"}`}
                    aria-label={t("hero.showImage", { n: n + 1 })}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="absolute -left-4 top-[18%] hidden rounded-2xl border border-gold-200 bg-cream-50/95 p-3 pr-5 shadow-lift backdrop-blur sm:flex sm:items-center sm:gap-3 lg:-left-14"
          >
            <span className="relative h-14 w-14 overflow-hidden rounded-xl">
              <FitImage src="/products/r-07/photo.webp" alt="" sizes="56px" />
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold-600">{t("hero.mostLoved")}</span>
              <span className="block font-display text-lg font-semibold text-maroon-800">{t("hero.peacock")}</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="absolute -right-2 bottom-[14%] rotate-[-4deg] rounded-2xl bg-gradient-to-br from-gold-200 to-gold-400 px-5 py-3 text-center shadow-gold sm:-right-8"
          >
            <span className="block font-display text-xl font-bold italic text-maroon-800">{t("common.price")}</span>
            <span className="block font-deva text-xs text-maroon-700">{t("common.priceAlt")}</span>
          </motion.div>

          <Diya className="absolute -bottom-8 -left-2 h-20 w-24 drop-shadow-lg sm:-left-10" />
        </motion.div>
      </div>
    </section>
  );
}
