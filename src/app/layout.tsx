import type { Metadata, Viewport } from "next";
import { DM_Mono, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { jsonLd, seo } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.manastej.com"),
  title: seo.Home.title,
  description: seo.Home.description,
  authors: [{ name: "Manastej" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.manastej.com/" },
  openGraph: {
    type: "website",
    siteName: "Manastej",
    locale: "en_IN",
    title: seo.Home.title,
    description: seo.Home.description,
    url: "https://www.manastej.com/",
    images: [
      {
        url: "/assets/og-manastej.jpg",
        width: 1200,
        height: 630,
        alt: "Manastej logo: a brain made of leaves, with the line Fair work. Private care.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.Home.title,
    description: "Manastej finds workplace burnout from real work, not surveys, and gives every employee private therapy and peer support.",
    images: ["/assets/og-manastej.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#F3FAF8" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${fraunces.variable} ${dmMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"6b05ae34a561270014d87fbd"})},document.head.appendChild(o)}initApollo();',
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
