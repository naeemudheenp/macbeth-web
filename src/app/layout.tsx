import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Geist for display and body, Geist Mono for labels. Bricolage Grotesque was
 * dropped 2026-12-18: the new design doesn't use it, and its Google Fonts
 * fetch failed a production build on Vercel.
 */
const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
});

export const metadata: Metadata = {
  title: "bckup — the platform for professional photographers",
  description:
    "bckup runs everything after the shutter: live event galleries, client sharing, guest photo search and WhatsApp updates, with every original kept on drives you own.",
  openGraph: {
    title: "bckup — the platform for professional photographers",
    description:
      "Live event galleries, client sharing and guest photo search in one place, with your archive on drives you own.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
