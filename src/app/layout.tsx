import type { Metadata } from "next";
import { Manrope, Noto_Serif_JP } from "next/font/google";

import { metadataContent, siteContent } from "@/content/site-content";
import "@/app/globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  variable: "--font-noto-serif-jp",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(metadataContent.siteUrl),
  title: metadataContent.title,
  description: metadataContent.description,
  openGraph: {
    title: metadataContent.title,
    description: metadataContent.description,
    url: metadataContent.siteUrl,
    siteName: siteContent.academyName,
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: metadataContent.ogImage,
        width: 1200,
        height: 630,
        alt: siteContent.academyName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataContent.title,
    description: metadataContent.description,
    images: [metadataContent.ogImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${notoSerifJp.variable} bg-[var(--color-paper)] text-[var(--color-ink)]`}>
        {children}
      </body>
    </html>
  );
}
