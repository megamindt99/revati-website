import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { ShopExplorer } from "@/components/shop-explorer";
import { getT } from "@/lib/lang";
import { Rich } from "@/components/rich";

export const metadata: Metadata = {
  title: "Shop Handmade Fur Wool Rangoli Online",
  description:
    "Browse handmade fur wool rangoli designs: peacock, lotus, swastik, diya, toran, floral and grand festive rangoli sets. Reusable rangoli for Diwali, pooja and home décor. Price on enquiry.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, categories, { t }] = await Promise.all([getProducts(), getCategories(), getT()]);
  return (
    <>
      <PageHeader
        eyebrow={t("shop.eyebrow")}
        title={<Rich text={t("shop.title")} />}
        subtitle={t("shop.sub")}
        crumbs={[{ label: t("nav.shop") }]}
      />
      <Suspense>
        <ShopExplorer products={products} categories={categories} />
      </Suspense>
    </>
  );
}
