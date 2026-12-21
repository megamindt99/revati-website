import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brush, ChevronRight, Hand, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import { getCategories, getProductBySlug, getRelated } from "@/lib/data";
import { SITE } from "@/lib/site";
import { colourHex, colourName } from "@/lib/colours";
import { getT } from "@/lib/lang";
import { locCategory, locProduct } from "@/lib/i18n";
import { ProductGallery } from "@/components/product-gallery";
import { ProductActions } from "@/components/product-actions";
import { ProductCard } from "@/components/product-card";
import { AvailabilityBadge, PriceOnEnquiry } from "@/components/product-bits";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { ActiveProduct } from "@/components/providers";
import { OrnamentDivider } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  // notFound() here (before streaming starts) makes the response a real HTTP 404, not a "soft" 404
  if (!p) notFound();
  const title = `${p.name} (${p.code}): Handmade Fur Wool Rangoli`;
  const description = `${p.shortDescription} Handmade, reusable fur wool rangoli by Revati Art and Crafts. Colours: ${p.colours.join(", ")}. Price on enquiry via WhatsApp.`;
  return {
    title,
    description,
    keywords: [p.name, `${p.name} rangoli`, ...p.tags.map((t) => `${t} rangoli`), ...SITE.keywords.slice(0, 4)],
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title, description, url: `/shop/${p.slug}`, images: p.images.slice(0, 2).map((url) => ({ url, alt: p.name })) },
    twitter: { card: "summary_large_image", title, description, images: p.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProductBySlug((await params).slug);
  if (!p) notFound();
  const [categories, related, { t, lang }] = await Promise.all([getCategories(), getRelated(p), getT()]);
  const category = categories.find((c) => c.id === p.categoryId);
  const catName = Object.fromEntries(categories.map((c) => [c.id, locCategory(c, lang).name]));
  const L = locProduct(p, lang);
  const catL = category ? locCategory(category, lang) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    mpn: p.code,
    description: p.description.replace(/\n+/g, " "),
    image: p.images.map((i) => (i.startsWith("http") ? i : `${SITE.url}${i}`)),
    brand: { "@type": "Brand", name: SITE.name },
    category: category?.name,
    material: "Fur wool",
    color: p.colours.join(", "),
    url: `${SITE.url}/shop/${p.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE.url}/shop` },
      ...(category ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE.url}/shop?category=${category.slug}` }] : []),
      { "@type": "ListItem", position: category ? 4 : 3, name: p.name },
    ],
  };

  return (
    <>
      <ActiveProduct name={p.name} nameMr={p.nameMr} code={p.code} />
      <div className="container-x pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-ink/50">
          <Link href="/" className="hover:text-maroon-700">{t("common.home")}</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-maroon-700">{t("common.shop")}</Link>
          {category && (
            <>
              <ChevronRight className="h-3 w-3" />
              <Link href={`/shop?category=${category.slug}`} className="hover:text-maroon-700">{catL?.name}</Link>
            </>
          )}
          <ChevronRight className="h-3 w-3" />
          <span className="text-maroon-700">{p.code}</span>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-8 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={p.images} name={L.name} code={p.code} />

        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-maroon-700 px-3.5 py-1 font-display text-lg font-bold text-gold-200">{p.code}</span>
            <AvailabilityBadge value={p.availability} lang={lang} />
            {category && (
              <Link href={`/shop?category=${category.slug}`} className="text-xs font-medium uppercase tracking-wider text-gold-600 hover:underline">
                {catL?.name}
              </Link>
            )}
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl">{L.name}</h1>
          {L.altName && <p className="mt-2 font-deva text-lg text-maroon-600/80">{L.altName}</p>}
          <p className="mt-4 text-lg leading-relaxed text-ink/70">{L.shortDescription}</p>

          <div className="mt-6 flex flex-col gap-2 rounded-2xl sm:flex-row sm:items-center sm:justify-between border border-gold-200 bg-gradient-to-r from-gold-50 to-cream-50 px-5 py-4">
            <div>
              <PriceOnEnquiry lang={lang} className="!text-2xl" />
              <p className="font-deva text-xs text-maroon-700/70">{t("common.priceAlt")}</p>
            </div>
            <p className="text-xs text-ink/55 sm:max-w-[11rem] sm:text-right">{t("p.priceNote")}</p>
          </div>

          <div className="mt-7">
            <p className="label">{t("p.colours")}</p>
            <div className="flex flex-wrap gap-2">
              {p.colours.map((c) => (
                <span key={c} className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-cream-50 py-1 pl-1 pr-3 text-sm">
                  <span className="h-6 w-6 rounded-full ring-1 ring-black/10" style={{ background: colourHex(c) }} />
                  {colourName(c, lang)}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink/50">{t("p.colourNote")}</p>
          </div>

          <div className="mt-8">
            <ProductActions product={p} />
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
            {L.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-ink/75">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Details */}
      <section className="container-x py-12">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card p-7 sm:p-10">
            <h2 className="text-3xl font-semibold">{t("p.about")}</h2>
            <OrnamentDivider className="!justify-start mt-3" />
            <div className="mt-5 space-y-4 leading-relaxed text-ink/75">
              {L.description.split(/\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card divide-y divide-gold-200/60 p-2">
            {[
              { i: Hand, t: t("p.material"), d: L.material },
              ...(p.dimensions ? [{ i: Ruler, t: t("p.dimensions"), d: p.dimensions }] : []),
              { i: ShieldCheck, t: t("p.reuse"), d: t("p.reuseText") },
              { i: Brush, t: t("p.care"), d: L.care },
            ].map(({ i: Icon, t: title, d }) => (
              <div key={title} className="flex gap-4 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-maroon-700 text-gold-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-maroon-700">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{d}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-16">
          <SectionHeading eyebrow={t("p.related.eyebrow")} title={t("p.related")} />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} categoryName={catName[r.categoryId]} />
            ))}
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}
