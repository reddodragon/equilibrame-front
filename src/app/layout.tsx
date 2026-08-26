import type { Metadata } from "next";
import { DM_Sans, EB_Garamond, Montserrat } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const displayFont = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const labelFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Equli - Perfumes y Bienestar Minimalista",
  description: "Equilíbrame - E-commerce minimalista de perfumes, aromas y bienestar para ventas minoristas y mayoristas/revendedores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${displayFont.variable} ${bodyFont.variable} ${labelFont.variable}`}
    >
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
