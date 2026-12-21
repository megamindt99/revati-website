import type { Metadata } from "next";
import Image from "next/image";
import { FitImage } from "@/components/fit-image";
import Link from "next/link";
import { Gem, Hand, Landmark, Palette, Recycle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Diya, Mandala, OrnamentDivider } from "@/components/icons";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Rich } from "@/components/rich";
import { getT } from "@/lib/lang";
import { translator, type TKey } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About Us: Handmade with Love",
  description:
    "At Revati Art and Crafts, every handmade fur wool rangoli brings happiness, tradition and beauty into your home. Discover our story and craftsmanship.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { i: Hand, k: "about.v1" },
  { i: Landmark, k: "about.v2" },
  { i: Recycle, k: "about.v3" },
  { i: Palette, k: "about.v4" },
  { i: Gem, k: "about.v5" },
] as const;

export default async function AboutPage() {
  const { t, lang } = await getT();
  const alt = translator(lang === "mr" ? "en" : "mr");
  return (
    <>
      <PageHeader eyebrow={t("about.eyebrow")} title={<Rich text={t("about.title")} />} crumbs={[{ label: t("nav.about") }]} />

      <section className="container-x grid items-center gap-14 py-20 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] border-[6px] border-cream-50 shadow-lift ring-1 ring-gold-300">
            <FitImage src="/gallery/crafting-grand-set.webp" alt="Arranging a handmade fur wool rangoli set" sizes="(min-width:1024px) 45vw, 90vw" />
          </div>
          <div className="absolute -bottom-8 -right-2 w-44 overflow-hidden rounded-3xl border-4 border-cream-50 shadow-lift sm:-right-8 sm:w-56">
            <Image src="/products/r-21/closeup.webp" alt="Close-up of lotus rangoli" width={400} height={400} className="h-auto w-full" />
          </div>
          <Diya className="absolute -left-4 bottom-10 h-16 w-20" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">{t("about.eyebrow2")}</p>
          <h2 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">{t("about.h2")}</h2>
          <OrnamentDivider className="!justify-start mt-5" />
          <p className="mt-6 font-display text-2xl italic leading-snug text-maroon-700">
            {t("about.quote")}
          </p>
          <p className="mt-5 leading-relaxed text-ink/75">
            {t("about.p1")}
          </p>
          <p className="mt-4 leading-relaxed text-ink/75">
            {t("about.p2")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">{t("about.explore")}</Link>
            <WhatsAppButton intent={{ type: "general" }} className="btn-outline">{t("about.talk")}</WhatsAppButton>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-maroon-800 py-24">
        <Mandala className="pointer-events-none absolute -right-40 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 animate-spin-slower text-gold-300/10" />
        <div className="container-x relative">
          <SectionHeading light eyebrow={t("about.values.eyebrow")} title={t("about.values.title")} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map(({ i: Icon, k }) => (
              <StaggerItem key={k} className="group rounded-3xl border border-gold-300/20 bg-maroon-900/40 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-gold-300/50">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-maroon-900 transition-transform duration-500 group-hover:rotate-6">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-tight text-cream-50">{t(k)}</h3>
                <p className={`mt-1 text-sm text-gold-300/90 ${lang === "mr" ? "" : "font-deva"}`}>{alt(k)}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream-100/70">{t(`${k}d` as TKey)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="container-x py-24 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold sm:text-5xl">{t("about.occTitle")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink/65">{t("about.occ")}</p>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton intent={{ type: "custom" }}>{t("about.plan")}</WhatsAppButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
