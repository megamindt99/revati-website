import type { Metadata } from "next";
import { Clock, Mail, MapPin, Palette, Phone, Truck } from "lucide-react";
import { getProducts, getSettings } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { Rich } from "@/components/rich";
import { getT } from "@/lib/lang";

export const metadata: Metadata = {
  title: "Contact Us: Order Handmade Rangoli on WhatsApp",
  description: "Contact Revati Art and Crafts on WhatsApp (+91 96379 30252) for prices, custom handmade rangoli orders and delivery details.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, products, { t, lang }] = await Promise.all([getSettings(), getProducts(), getT()]);

  const quick = [
    { icon: WhatsAppIcon, t: t("float.general"), d: t("float.generalSub"), intent: { type: "general" as const } },
    { icon: Palette, t: t("float.custom"), d: t("float.customSub"), intent: { type: "custom" as const } },
    { icon: Truck, t: t("float.delivery"), d: t("float.deliverySub"), intent: { type: "delivery" as const } },
  ];

  return (
    <>
      <PageHeader
        eyebrow={t("contact.eyebrow")}
        title={<Rich text={t("contact.title")} />}
        subtitle={t("contact.sub")}
        crumbs={[{ label: t("nav.contact") }]}
      />

      <section className="container-x py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {quick.map(({ icon: Icon, t: title, d, intent }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <WhatsAppButton intent={intent} className="card group flex items-center gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lift" iconClassName="hidden">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#1faa53] text-white transition-transform group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </span>
                <span>
                  <span className="block font-display text-2xl font-semibold text-maroon-800">{title}</span>
                  <span className="block text-sm text-ink/60">{d}</span>
                </span>
              </WhatsAppButton>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="space-y-6">
            <div className="card p-7">
              <h2 className="text-3xl font-semibold">{lang === "mr" ? "रेवती आर्ट अँड क्राफ्ट्स" : "Revati Art and Crafts"}</h2>
              <p className={`mt-1 text-sm text-gold-600 ${lang === "mr" ? "" : "font-deva"}`}>{t("brand.taglineAlt")}</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-maroon-700 text-gold-300"><Phone className="h-4 w-4" /></span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-ink/50">{t("contact.call")}</span>
                    <a href={`tel:+${settings.whatsappNumber}`} className="font-semibold text-maroon-800 hover:underline">{settings.phoneDisplay}</a>
                  </span>
                </li>
                {settings.email && (
                  <li className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-maroon-700 text-gold-300"><Mail className="h-4 w-4" /></span>
                    <a href={`mailto:${settings.email}`} className="font-semibold text-maroon-800 hover:underline">{settings.email}</a>
                  </li>
                )}
                {settings.address && (
                  <li className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-maroon-700 text-gold-300"><MapPin className="h-4 w-4" /></span>
                    <span className="text-ink/75">{settings.address}</span>
                  </li>
                )}
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-maroon-700 text-gold-300"><Clock className="h-4 w-4" /></span>
                  <span className="text-ink/75">{t("contact.reply")}</span>
                </li>
              </ul>
              {(settings.instagram || settings.facebook) && (
                <div className="mt-6 flex gap-3 border-t border-gold-200 pt-6">
                  {settings.instagram && (
                    <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2"><InstagramIcon className="h-4 w-4" /> Instagram</a>
                  )}
                  {settings.facebook && (
                    <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2"><FacebookIcon className="h-4 w-4" /> Facebook</a>
                  )}
                </div>
              )}
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-gold-200 to-gold-400 p-7 text-maroon-900 shadow-gold">
              <p className="font-display text-2xl font-bold italic">{t("common.price")}</p>
              <p className="mt-1 text-sm">{t("contact.priceText")}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm products={products.map((p) => ({ code: p.code, name: lang === "mr" && p.nameMr ? p.nameMr : p.name }))} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
