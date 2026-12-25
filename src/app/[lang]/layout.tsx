import type { Metadata } from "next";
import { Figtree, Jost } from "next/font/google";
import "../globals.css";
import { DictionaryProvider } from "@/components/common/DictionaryProvider";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/common/MotionProvider";
import { getDictionary, toClientDictionary } from "@/data/dictionary";
import { languages, locales, localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/routes";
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

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { lang, seo } = await getDictionary();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: seo.title,
      template: seo.titleTemplate,
    },
    description: seo.description,
    applicationName: site.name,
    robots: isIndexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: locales[lang].replace("-", "_"),
      siteName: site.name,
      url: localizedPath(lang, routes.home),
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: seo.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const dictionary = await getDictionary();

  return (
    <html lang={dictionary.lang}>
      <body
        className={`${jost.variable} ${figtree.variable} font-body antialiased`}
      >
        <DictionaryProvider dictionary={toClientDictionary(dictionary)}>
          <MotionProvider>
            <Navbar />
            {children}
            <Footer />
            <WhatsAppFloat />
          </MotionProvider>
        </DictionaryProvider>
      </body>
    </html>
  );
}
