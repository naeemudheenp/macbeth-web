import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Type from the "bckup — a conversation with photographers" design file:
 * Bricolage Grotesque for display, Geist for body, Geist Mono for labels.
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
});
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
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
