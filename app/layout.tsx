import type { Metadata, Viewport } from "next";
import { Sora, Syne } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-sora",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const siteUrl = "https://chinmaymittal.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Chinmay Mittal — Software Engineer",
  description:
    "Portfolio of Chinmay Mittal, a software engineer and full-stack developer building fast, delightful web and app experiences.",
  keywords: [
    "Chinmay Mittal",
    "Software Engineer",
    "Full-Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Chinmay Mittal" }],
  openGraph: {
    title: "Chinmay Mittal — Software Engineer",
    description:
      "Portfolio of Chinmay Mittal, a software engineer and full-stack developer.",
    url: siteUrl,
    siteName: "Chinmay Mittal",
    type: "website",
    images: [
      {
        url: "/images/mine.png",
        width: 800,
        height: 800,
        alt: "Chinmay Mittal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chinmay Mittal — Software Engineer",
    description:
      "Portfolio of Chinmay Mittal, a software engineer and full-stack developer.",
    images: ["/images/mine.png"],
  },
  icons: {
    icon: "/logo/favicon.svg",
    apple: "/logo/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0C0E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${syne.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/journey/thapar-campus.webp"
          type="image/webp"
        />
        <link
          rel="preload"
          as="image"
          href="/journey/elc-intern.webp"
          type="image/webp"
        />
        <link
          rel="preload"
          as="image"
          href="/journey/zscaler-intern.webp"
          type="image/webp"
        />
        <link
          rel="preload"
          as="image"
          href="/images/chinmay-portrait.jpg"
          type="image/jpeg"
        />
      </head>
      <body className="bg-ground font-sans text-ink antialiased">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
