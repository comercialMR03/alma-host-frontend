import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/common/MotionProvider";
import { site, siteUrl, isIndexable } from "@/lib/site";

// Fuente oficial de la marca (solo existe en peso Medium) para los títulos
const mluvka = localFont({
  src: "../fonts/Mluvka-Medium.otf",
  variable: "--font-mluvka",
  weight: "500",
  display: "swap",
});

// Serifa para los textos: contrasta con los títulos en Mluvka
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"], // refuerza las letras cuando el texto es pequeño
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
        className={`${mluvka.variable} ${newsreader.variable} font-body antialiased`}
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
