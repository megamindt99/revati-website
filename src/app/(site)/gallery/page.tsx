import type { Metadata } from "next";
import { getGallery } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { GalleryGrid } from "@/components/gallery-grid";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Rich } from "@/components/rich";
import { getT } from "@/lib/lang";

export const metadata: Metadata = {
  title: "Gallery: Handmade Rangoli Designs & Festival Decorations",
  description: "See Revati's handmade fur wool rangoli up close: festival decorations, rangoli designs, product close-ups and handmade craftsmanship.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [items, { t }] = await Promise.all([getGallery(), getT()]);
  return (
    <>
      <PageHeader
        eyebrow={t("gal.eyebrow")}
        title={<Rich text={t("gal.title")} />}
        subtitle={t("gal.sub")}
        crumbs={[{ label: t("nav.gallery") }]}
      />
      <GalleryGrid items={items} />
      <div className="container-x text-center">
        <p className="text-ink/65">{t("gal.share")}</p>
        <WhatsAppButton intent={{ type: "contact", message: t("gal.shareMsg") }} className="btn-outline mt-4">
          {t("gal.shareBtn")}
        </WhatsAppButton>
      </div>
    </>
  );
}
