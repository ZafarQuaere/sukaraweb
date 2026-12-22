import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sukara | Clothing manufacturer since 1985",
    template: "%s | Sukara",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Sukara",
    "clothing manufacturer",
    "babywear",
    "childrenswear",
    "ladieswear",
    "sportswear",
    "garment manufacturing",
  ],
  openGraph: {
    title: "Sukara | Clothing manufacturer since 1985",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Sukara clothing manufacturer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sukara | Clothing manufacturer since 1985",
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-ink">
        <Script id="sukara-motion-ready" strategy="beforeInteractive">
          {`try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("motion-ready")}}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
