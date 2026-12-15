import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Category, SiteSettings } from "@/lib/types";
import { NAV, NAV_KEYS } from "@/lib/site";
import { getT } from "@/lib/lang";
import { locCategory } from "@/lib/i18n";
import { Logo } from "./logo";
import { FacebookIcon, InstagramIcon, Mandala } from "./icons";
import { WhatsAppButton } from "./whatsapp-button";

export async function Footer({ settings, categories }: { settings: SiteSettings; categories: Category[] }) {
  const { t, lang } = await getT();
  return (
    <footer className="relative mt-24 overflow-hidden bg-maroon-900 text-cream-200">
      <div className="motif-border opacity-80" />
      <Mandala className="pointer-events-none absolute -right-40 -top-20 h-[34rem] w-[34rem] animate-spin-slower text-gold-400/[0.07]" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-200/70">
            {t("footer.about")}
          </p>
          <p className="mt-3 font-deva text-sm text-gold-300/90">{t("brand.taglineAlt")}</p>
          <div className="mt-6 flex gap-3">
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-gold-300/30 transition hover:bg-gold-400 hover:text-maroon-900">
                <InstagramIcon className="h-5 w-5" />
              </a>
            )}
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-gold-300/30 transition hover:bg-gold-400 hover:text-maroon-900">
                <FacebookIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-gold-300">{t("footer.explore")}</h3>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-cream-200/75 transition hover:text-gold-300">
                  {t(NAV_KEYS[n.href])}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-gold-300">{t("footer.collections")}</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?category=${c.slug}`} className="text-cream-200/75 transition hover:text-gold-300">
                  {locCategory(c, lang).name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl text-gold-300">{t("footer.order")}</h3>
          <ul className="space-y-3 text-sm text-cream-200/80">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a href={`tel:+${settings.whatsappNumber}`} className="hover:text-gold-300">
                {settings.phoneDisplay}
              </a>
            </li>
            {settings.email && (
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${settings.email}`} className="hover:text-gold-300">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.address && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {settings.address}
              </li>
            )}
          </ul>
          <WhatsAppButton intent={{ type: "general" }} className="btn-wa mt-6">
            {t("footer.orderWa")}
          </WhatsAppButton>
        </div>
      </div>
      <div className="border-t border-gold-300/15">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Revati Art and Crafts. {t("footer.rights")}</p>
          <p>{t("footer.crafted")}</p>
        </div>
      </div>
    </footer>
  );
}
