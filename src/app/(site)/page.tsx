import { FitImage } from "@/components/fit-image";
import Link from "next/link";
import { ArrowRight, Gem, Hand, Landmark, MessageCircle, PackageCheck, Palette, Recycle, Search, Sparkles } from "lucide-react";
import { getCategories, getGallery, getProducts, getSettings } from "@/lib/data";
import { getT } from "@/lib/lang";
import { locCategory, locProduct, type TKey } from "@/lib/i18n";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { SectionHeading } from "@/components/section-heading";
import { ProductCard } from "@/components/product-card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Diya, Mandala } from "@/components/icons";
import { PriceOnEnquiry, Swatches } from "@/components/product-bits";
import { Rich } from "@/components/rich";

export default async function HomePage() {
  const [products, categories, settings, gallery, { t, lang }] = await Promise.all([getProducts(), getCategories(), getSettings(), getGallery(), getT()]);
  const catName = Object.fromEntries(categories.map((c) => [c.id, locCategory(c, lang).name]));
  const featured = products
    .filter((p) => p.featured && p.availability !== "out_of_stock")
    .sort((a, b) => Number(b.code === "R-25") - Number(a.code === "R-25"))
    .slice(0, 8);
  const spotlight = products.find((p) => p.code === "R-25") ?? featured[0];
  const S = spotlight ? locProduct(spotlight, lang) : null;
  const counts = Object.fromEntries(categories.map((c) => [c.id, products.filter((p) => p.categoryId === c.id).length]));

  const why: [typeof Hand, TKey, TKey][] = [
    [Hand, "home.why1", "home.why1d"],
    [Landmark, "home.why2", "home.why2d"],
    [Recycle, "home.why3", "home.why3d"],
    [Palette, "home.why4", "home.why4d"],
    [Gem, "home.why5", "home.why5d"],
    [PackageCheck, "home.why6", "home.why6d"],
  ];
  const steps: [typeof Hand, TKey, TKey][] = [
    [Search, "home.how1", "home.how1d"],
    [MessageCircle, "home.how2", "home.how2d"],
    [PackageCheck, "home.how3", "home.how3d"],
  ];

  return (
    <>
      <Hero images={settings.heroImages} />
      <Marquee />

      {/* Shop by category */}
      <section className="container-x py-24">
        <SectionHeading eyebrow={t("home.col.eyebrow")} title={t("home.col.title")} subtitle={t("home.col.sub")} />
        <Stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {categories.map((c) => {
            const L = locCategory(c, lang);
            return (
              <StaggerItem key={c.id}>
                <Link href={`/shop?category=${c.slug}`} className="group relative block overflow-hidden rounded-[2rem] bg-maroon-900 shadow-soft">
                  <div className="relative aspect-[4/5] lg:aspect-[4/4.2]">
                    {c.image && (
                      <FitImage src={c.image} alt={L.name} sizes="(min-width:1024px) 33vw, 50vw" className="transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      {L.altName && <p className="font-deva text-xs text-gold-300 sm:text-sm">{L.altName}</p>}
                      <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-cream-50 sm:text-3xl">{L.name}</h3>
                      <p className="mt-2 hidden text-sm text-cream-100/75 sm:line-clamp-2">{L.description}</p>
                      <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-gold-300 sm:text-sm">
                        {counts[c.id] ? counts[c.id] === 1 ? t("common.design1") : t("common.designs", { n: counts[c.id] }) : t("common.madeForYou")}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* Featured */}
      <section className="relative bg-gradient-to-b from-cream-200/60 to-transparent py-24">
        <div className="container-x">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow={t("home.feat.eyebrow")} title={<Rich text={t("home.feat.title")} />} subtitle={t("home.feat.sub")} />
            <Reveal className="mb-10 md:mb-14">
              <Link href="/shop" className="btn-outline">
                {t("common.viewAll", { n: products.length })} <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} categoryName={catName[p.categoryId]} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight */}
      {spotlight && S && (
        <section className="container-x py-24">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-maroon-800 text-cream-100 shadow-lift">
            <Mandala className="pointer-events-none absolute -right-32 -top-32 h-[36rem] w-[36rem] animate-spin-slower text-gold-300/10" />
            <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
              <Reveal className="relative">
                <div className="relative aspect-square overflow-hidden rounded-[2rem] ring-4 ring-gold-400/30">
                  <FitImage src={spotlight.images[0]} alt={S.name} sizes="(min-width:1024px) 40vw, 90vw" />
                </div>
                <span className="absolute -left-3 -top-3 rounded-2xl bg-gradient-to-br from-gold-200 to-gold-400 px-4 py-2 font-display text-3xl font-bold text-maroon-800 shadow-gold">{spotlight.code}</span>
              </Reveal>
              <Reveal delay={0.15}>
                {S.altName && <p className="font-deva text-gold-300">{S.altName}</p>}
                <h2 className="mt-2 text-4xl font-bold text-cream-50 sm:text-5xl">{S.name}</h2>
                <p className="mt-5 leading-relaxed text-cream-100/80">{S.description.split("\n")[0]}</p>
                <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                  {S.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 shrink-0 text-gold-400" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-xs uppercase tracking-wider text-cream-100/60">{t("common.colours")}</span>
                  <Swatches colours={spotlight.colours} size="lg" lang={lang} />
                </div>
                <PriceOnEnquiry lang={lang} className="mt-6 !text-2xl !text-gold-300" />
                <div className="mt-6 flex flex-wrap gap-3">
                  <WhatsAppButton intent={{ type: "product", name: spotlight.name, nameMr: spotlight.nameMr, code: spotlight.code }}>
                    {t("home.spot.enquireFor", { code: spotlight.code })}
                  </WhatsAppButton>
                  <Link href={`/shop/${spotlight.slug}`} className="btn border border-gold-300/50 text-gold-200 hover:bg-gold-300 hover:text-maroon-900">
                    {t("common.viewDetails")}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Why Revati */}
      <section className="container-x py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-soft">
                <FitImage src="/gallery/crafting-shubh-labh.webp" alt="Handcrafting a Shubh swastik fur wool rangoli" sizes="(min-width:1024px) 45vw, 90vw" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft">
                <FitImage src="/products/r-01/closeup.webp" alt="Close-up of the peacock's fur wool texture" sizes="25vw" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft">
                <FitImage src="/products/r-02/closeup.webp" alt="Close-up of the floral mandala" sizes="25vw" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-full border border-gold-200 bg-cream-50 px-6 py-3 text-center shadow-lift">
              <span className="font-display text-lg font-semibold italic text-maroon-700">{t("home.crafted")}</span>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading align="left" eyebrow={t("home.why.eyebrow")} title={<Rich text={t("home.why.title")} />} />
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {why.map(([Icon, tk, dk]) => (
                <StaggerItem key={tk} className="card group p-5 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-maroon-600 to-maroon-800 text-gold-300 transition-transform duration-500 group-hover:rotate-6">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{t(tk)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{t(dk)}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="bg-cream-200/50 py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t("home.how.eyebrow")} title={t("home.how.title")} subtitle={t("home.how.sub")} />
          <Stagger className="relative grid gap-6 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-10 hidden h-px border-t-2 border-dashed border-gold-300 md:block" />
            {steps.map(([Icon, tk, dk], n) => (
              <StaggerItem key={tk} className="relative text-center">
                <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-cream-100 bg-gradient-to-br from-gold-300 to-gold-500 text-maroon-800 shadow-gold">
                  <Icon className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-maroon-700 text-xs font-bold text-cream-50">{n + 1}</span>
                </span>
                <h3 className="mt-5 text-2xl font-semibold">{t(tk)}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink/65">{t(dk)}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <WhatsAppButton intent={{ type: "delivery" }} className="btn-wa px-7 py-3.5">
              {t("home.how.cta")}
            </WhatsAppButton>
          </Reveal>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="container-x py-24">
        <SectionHeading eyebrow={t("home.gal.eyebrow")} title={t("home.gal.title")} subtitle={t("home.gal.sub")} />
        <Stagger className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {gallery.slice(0, 6).map((g, i) => (
            <StaggerItem key={g.id} className={`group relative overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "md:row-span-2" : ""}`}>
              <Link href="/gallery" className="block h-full w-full">
                <FitImage src={g.src} alt={g.alt} sizes="(min-width:768px) 25vw, 50vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-maroon-950/0 transition group-hover:bg-maroon-950/25" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Link href="/gallery" className="btn-outline">
            {t("home.gal.cta")} <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* Testimonials: only shown once genuine reviews are added in Admin → Settings */}
      {settings.testimonials.length > 0 && (
        <section className="container-x py-16">
          <SectionHeading eyebrow={t("home.test.eyebrow")} title={t("home.test.title")} />
          <Stagger className="grid gap-6 md:grid-cols-3">
            {settings.testimonials.map((tm) => (
              <StaggerItem key={tm.id} className="card p-7">
                <p className="font-display text-5xl leading-none text-gold-400">“</p>
                <p className="mt-2 leading-relaxed text-ink/75">{tm.text}</p>
                <p className="mt-5 font-semibold text-maroon-800">{tm.name}</p>
                {tm.place && <p className="text-sm text-ink/50">{tm.place}</p>}
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Custom order CTA */}
      <section className="container-x pb-8 pt-12">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-maroon-700 via-maroon-800 to-maroon-950 px-6 py-16 text-center text-cream-100 shadow-lift sm:px-12">
          <Mandala className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 animate-spin-slow text-gold-300/15" />
          <Mandala className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 animate-spin-slow text-gold-300/15 [animation-direction:reverse]" />
          <Diya className="mx-auto h-16 w-20" />
          <p className="mt-4 font-deva text-gold-300">{t("home.cta.eyebrow")}</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-4xl font-bold text-cream-50 sm:text-5xl">{t("home.cta.title")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-cream-100/75">{t("home.cta.sub")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton intent={{ type: "custom" }} className="btn-gold px-7 py-3.5 text-base">
              {t("common.requestCustom")}
            </WhatsAppButton>
            <Link href="/contact" className="btn border border-cream-100/30 px-7 py-3.5 text-base text-cream-50 hover:bg-cream-50 hover:text-maroon-800">
              {t("common.contactUs")}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
