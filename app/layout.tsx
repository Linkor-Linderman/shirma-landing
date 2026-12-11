import type { Metadata, Viewport } from "next";
import { Golos_Text, JetBrains_Mono } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { Analytics } from "@/components/analytics";
import { meta } from "@/lib/content";
import { sanitizeYmId } from "@/lib/analytics/ym";
import { isSitePublic } from "@/lib/site";
import "./globals.css";

const golos = Golos_Text({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-golos",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const published = isSitePublic();

export const metadata: Metadata = {
  title: {
    default: meta.title,
    template: "%s — Ширма",
  },
  description: meta.description,
  robots: published
    ? { index: true, follow: true }
    : { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/brand/icon-app.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "512x512" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F9FA",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ymId = sanitizeYmId(process.env.NEXT_PUBLIC_YM_ID);

  return (
    <html lang="ru" className={`${golos.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:ring-2 focus:ring-ring"
        >
          К содержанию
        </a>
        {children}
        <Suspense fallback={null}>
          <Analytics ymId={ymId} />
        </Suspense>
      </body>
    </html>
  );
}
