import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

/**
 * Geist for display and body, Geist Mono for labels, served from the `geist`
 * package (local files). Google-hosted fonts were dropped 2026-12-18: their
 * download failed two production builds on Vercel.
 */

export const metadata: Metadata = {
  title: "bckup — photography studio management",
  description:
    "bckup is studio management for wedding and event photographers: clients, live event galleries, guest photo search, WhatsApp updates and delivery in one place, with every original kept on drives you own.",
  openGraph: {
    title: "bckup — photography studio management",
    description:
      "Your whole studio in one place: clients, events, galleries and delivery, with your archive on drives you own.",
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
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
