import type { Metadata } from "next";
import { Italiana, Montserrat } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/common/MotionProvider";

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Alma Host | Hospedaje premium en Pucallpa",
  description:
    "Suites y departamentos equipados en Pucallpa. Elegancia que se siente, comodidad que se vive.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${italiana.variable} ${montserrat.variable} antialiased`}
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
