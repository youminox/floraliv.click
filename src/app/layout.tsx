import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import {
  SITE_NAME,
  SITE_URL,
  OG_DEFAULT,
  organizationLd,
  personLd,
} from "@/lib/content";
import ChatWidget from "@/components/ChatWidget";
import SmoothScroll from "@/components/SmoothScroll";
import { JsonLd } from "@/components/Breadcrumbs";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Flora Liv de FuXion: 10 Mil Millones de Probióticos, Precio y Cómo Tomar",
    template: "%s",
  },
  description:
    "Guía especializada de Flora Liv de FuXion según su etiqueta oficial: 10 mil millones de cultivos probióticos, fibra prebiótica de inulina de achicoria, granadilla y aguaymanto. Precios oficiales y compra en Perú (S/ 154), Colombia ($ 165.700), EE. UU. ($ 53), México ($ 950), Ecuador ($ 51.30) y Guatemala (Q 375).",
  applicationName: SITE_NAME,
  alternates: {
    canonical: `${SITE_URL}/es/`,
    languages: {
      "es-PE": `${SITE_URL}/es/`,
      es: `${SITE_URL}/es/`,
      "en-US": `${SITE_URL}/en/`,
      en: `${SITE_URL}/en/`,
      "x-default": `${SITE_URL}/es/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    alternateLocale: ["en_US"],
    siteName: SITE_NAME,
    url: `${SITE_URL}/es/`,
    images: [
      {
        url: OG_DEFAULT(),
        width: 1200,
        height: 675,
        alt: "Flora Liv de FuXion: bebida fría de granadilla con 10 mil millones de probióticos",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0093DD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-1070738569472471" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1070738569472471"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="antialiased selection:bg-[#8CC63F] selection:text-[#12232E]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                inLanguage: ["es", "en"],
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              organizationLd,
              personLd,
            ],
          }}
        />
        {children}
        <ChatWidget />
        <SmoothScroll />
      </body>
    </html>
  );
}
