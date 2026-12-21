import type { Metadata } from "next";
import { FitImage } from "@/components/fit-image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories, getProducts } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/motion";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Rich } from "@/components/rich";
import { getT } from "@/lib/lang";
import { locCategory, locProduct, num } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Our Collection: Rangoli Sets, Peacock, Floral & Festive Designs",
  description: "Explore Revati's collections of handmade fur wool rangoli: premium sets, grand festive sets, peacock designs, floral rangoli, decorative pieces and custom handmade designs.",
  alternates: { canonical: "/collection" },
};

export default async function CollectionPage() {
  const [categories, products, { t, lang }] = await Promise.all([getCategories(), getProducts(), getT()]);

  return (
    <>
      <PageHeader
        eyebrow={t("col.eyebrow")}
        title={<Rich text={t("col.title")} />}
        subtitle={t("col.sub")}
        crumbs={[{ label: t("nav.collection") }]}
      />
      <div className="container-x space-y-20 py-20 sm:space-y-28">
        {categories.map((c, i) => {
          const items = products.filter((p) => p.categoryId === c.id);
          const thumbs = items.slice(0, 4);
          const flip = i % 2 === 1;
          const cl = locCategory(c, lang);
          return (
            <section key={c.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16" aria-labelledby={`col-${c.slug}`}>
              <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                <div className="arch relative aspect-[4/4.4] overflow-hidden border-[6px] border-cream-50 shadow-lift ring-1 ring-gold-300">
                  {c.image && <FitImage src={c.image} alt={cl.name} sizes="(min-width:1024px) 45vw, 90vw" className="transition-transform duration-[1.5s] hover:scale-105" />}
                </div>
                <span className={`absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl bg-maroon-700 px-5 py-3 font-display text-2xl font-bold text-gold-200 shadow-lift`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow">{cl.altName}</p>
                <h2 id={`col-${c.slug}`} className="mt-2 text-4xl font-bold sm:text-5xl">{cl.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">{cl.description}</p>
                {thumbs.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {thumbs.map((p) => (
                      <Link key={p.id} href={`/shop/${p.slug}`} className="group flex items-center gap-3 rounded-2xl border border-gold-200 bg-cream-50 p-2 pr-4 transition hover:-translate-y-0.5 hover:shadow-soft">
                        <span className="relative h-12 w-12 overflow-hidden rounded-xl">
                          <FitImage src={p.images[0]} alt="" sizes="48px" />
                        </span>
                        <span>
                          <span className="block text-[11px] font-bold text-gold-600">{p.code}</span>
                          <span className="block max-w-[10rem] truncate text-sm font-medium text-maroon-800">{locProduct(p, lang).name}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  {items.length > 0 ? (
                    <Link href={`/shop?category=${c.slug}`} className="btn-primary">
                      {items.length === 1 ? t("col.view1") : t("col.view", { n: num(items.length, lang) })} <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                  <WhatsAppButton intent={items.length ? { type: "general" } : { type: "custom" }} className={items.length ? "btn-outline" : "btn-wa"}>
                    {items.length ? t("col.ask") : t("common.requestCustom")}
                  </WhatsAppButton>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>
    </>
  );
}
