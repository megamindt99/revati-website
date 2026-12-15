import { getCategories, getSettings } from "@/lib/data";
import { SITE } from "@/lib/site";
import { getT } from "@/lib/lang";
import { SiteProvider } from "@/components/providers";
import { FloatingWhatsApp, Header, Toast } from "@/components/header";
import { Footer } from "@/components/footer";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories, { lang, t }] = await Promise.all([getSettings(), getCategories(), getT()]);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og-image.jpg`,
    telephone: `+${settings.whatsappNumber}`,
    slogan: SITE.tagline,
    sameAs: [settings.instagram, settings.facebook].filter(Boolean),
  };

  return (
    <SiteProvider whatsapp={settings.whatsappNumber} lang={lang}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-maroon-700 focus:px-4 focus:py-2 focus:text-cream-50">
        {t("nav.skip")}
      </a>
      <Header announcement={(lang === "mr" && settings.announcementMr) || settings.announcement} />
      <main id="main">{children}</main>
      <Footer settings={settings} categories={categories} />
      <FloatingWhatsApp />
      <Toast />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </SiteProvider>
  );
}
