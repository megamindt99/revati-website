import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import { getLang } from "@/lib/lang";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "@fontsource/cormorant-garamond/latin-700-italic.css";
import "@fontsource/jost/latin-300.css";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-600.css";
import "@fontsource/tiro-devanagari-marathi/devanagari-400.css";
import "@fontsource/mukta/devanagari-400.css";
import "@fontsource/mukta/devanagari-500.css";
import "@fontsource/mukta/devanagari-600.css";
import "@fontsource/mukta/devanagari-700.css";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Revati Art and Crafts | Handmade Fur Wool Rangoli for Your Home",
    template: "%s | Revati Art and Crafts",
  },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    url: SITE.url,
    title: "Revati Art and Crafts | Handmade Fur Wool Rangoli",
    description: SITE.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Revati Art and Crafts: handmade fur wool rangoli" }],
  },
  twitter: { card: "summary_large_image", title: "Revati Art and Crafts", description: SITE.description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#6a1825",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang === "mr" ? "mr" : "en-IN"}>
      <body>{children}</body>
    </html>
  );
}
