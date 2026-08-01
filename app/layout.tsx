import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Genaro Delgado — AI & Software Developer",
  description: "Portfolio of Genaro Delgado, an Information Technology student at UTEC working full-time at Tata Consultancy Services, focused on AI, data and backend development.",
  keywords: ["Genaro Delgado", "AI Developer", "Python Developer", "Machine Learning", "Backend Developer", "Montevideo", "Uruguay"],
  authors: [{ name: "Genaro Delgado" }],
  creator: "Genaro Delgado",
  icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_UY",
    url: siteUrl,
    siteName: "Genaro Delgado — Portfolio",
    title: "Genaro Delgado — AI & Software Developer",
    description: "Information Technology student at UTEC working full-time at TCS, with experience in Python, machine learning, data and backend development.",
    images: [{ url: "/og.png", width: 1728, height: 910, alt: "Genaro Delgado — AI and Software Developer" }],
  },
  twitter: { card: "summary_large_image", title: "Genaro Delgado — AI & Software Developer", description: "AI, data and backend development. Currently working full-time at TCS.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
