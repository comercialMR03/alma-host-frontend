import type { Metadata } from "next";
import { Figtree, Jost } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/common/MotionProvider";
import { seo } from "@/data/copy";
import { site, siteUrl, isIndexable } from "@/lib/site";

// Títulos: geométrica y fina, como las letras del logo
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

// Textos, menú y botones
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: seo.titleTemplate,
  },
  description: seo.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: isIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: site.name,
    url: "/",
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${jost.variable} ${figtree.variable} font-body antialiased`}
      >
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
      </body>
    </html>
  );
}
