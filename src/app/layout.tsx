import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { gymJsonLd, JsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, MobileCTABar } from "@/components/layout/Floating";
import { MotionProvider } from "@/components/ui/Reveal";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.domain),
  title: { default: site.seo.title, template: `%s | ${site.brand.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
    siteName: site.brand.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: site.brand.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [site.seo.ogImage],
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: site.theme.background,
  width: "device-width",
  initialScale: 1,
};

// Brand colours from site.ts → CSS variables used by Tailwind (bg-brand, text-accent...).
const themeVars = {
  "--brand": site.theme.brand,
  "--accent": site.theme.accent,
  "--brand-text": site.theme.brandText,
  "--accent-text": site.theme.accentText,
  "--bg": site.theme.background,
  "--surface": site.theme.surface,
} as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${bebas.variable} ${inter.variable} antialiased`} style={themeVars}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <JsonLd data={gymJsonLd()} />
      </head>
      <body className="min-h-screen">
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <MobileCTABar />
        </MotionProvider>
      </body>
    </html>
  );
}
