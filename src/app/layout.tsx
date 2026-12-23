import type { Metadata } from "next";
import { Figtree, Jost } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/common/MotionProvider";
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

const description =
  "Suites y departamentos equipados en Pucallpa, Ucayali. Tarifas corporativas, piscina, rooftop y atención personalizada. Reserva directa por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alma Host | Hospedaje premium en Pucallpa",
    template: "%s | Alma Host",
  },
  description,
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
    title: "Alma Host | Hospedaje premium en Pucallpa",
    description,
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
