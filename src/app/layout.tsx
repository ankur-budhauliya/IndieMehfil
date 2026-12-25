import type { Metadata, Viewport } from "next";
import {
  Bebas_Neue,
  JetBrains_Mono,
  Manrope,
  Playfair_Display,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import {
  DEFAULT_OG_IMAGE_PATH,
  SEO_DEFAULTS,
  SITE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
  toAbsoluteAssetUrl,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: siteConfig.name,
  title: {
    default: SEO_DEFAULTS.homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: SEO_DEFAULTS.homeDescription,
  keywords: [...SEO_DEFAULTS.coreKeywords],
  authors: [{ name: siteConfig.name, url: `${SITE_URL}/` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: siteConfig.name,
    title: SEO_DEFAULTS.homeTitle,
    description: SEO_DEFAULTS.homeDescription,
    images: [
      {
        url: toAbsoluteAssetUrl(DEFAULT_OG_IMAGE_PATH),
        alt: "IndieMehfil independent musicians performing live at an intimate gathering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_DEFAULTS.homeTitle,
    description: SEO_DEFAULTS.homeDescription,
    images: [toAbsoluteAssetUrl(DEFAULT_OG_IMAGE_PATH)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${manrope.variable} ${playfairDisplay.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#080808] text-white">
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#ED1C24] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
