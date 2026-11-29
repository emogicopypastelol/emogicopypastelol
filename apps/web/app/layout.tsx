import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppOverlays } from "@/components/AppOverlays";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site";
import { GLYPH_WARMUP_SCRIPT } from "@/lib/glyphWarmup";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e10" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "CopyPaste Unicode — Emoji & Symbols Copy Paste",
    template: "%s | CopyPaste Unicode",
  },
  description:
    "Search, discover, and copy emojis, symbols, Unicode characters, arrows, hearts, stars, math symbols, and more. One click to copy.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "emoji copy paste",
    "symbols",
    "heart symbols",
    "arrow symbols",
    "unicode characters",
    "text symbols",
    "copy paste",
    "aesthetic symbols",
    "special characters",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CopyPaste Unicode",
    title: "CopyPaste Unicode — Emoji & Symbols Copy Paste",
    description:
      "Search, discover, and copy emojis, symbols, and Unicode characters. One click to copy and paste anywhere.",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CopyPaste Unicode — Emoji & Symbols Copy Paste",
    description:
      "Search, discover, and copy emojis, symbols, and Unicode characters. One click to copy.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      "x-default": SITE_URL,
    },
  },
};

// Vercel Web Analytics must be enabled for the project, or its script 404s (a console error that
// costs Lighthouse Best Practices points). Set NEXT_PUBLIC_VERCEL_ANALYTICS=1 once it is.
const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1";

// Runs before first paint so the homepage reserves the "Recently copied" row only for visitors who
// have recents (no layout shift for them, no empty row for everyone else).
const HAS_RECENT_SCRIPT = `try{var s=localStorage,r=JSON.parse(s.getItem("copypaste:recent")||s.getItem("copypaste:tray")||"[]");if(r.length)document.documentElement.setAttribute("data-has-recent","")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the pre-paint script below adds an attribute React didn't render.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HAS_RECENT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: GLYPH_WARMUP_SCRIPT }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-dvh flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <AppOverlays />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "CopyPaste Unicode",
              url: SITE_URL,
              description:
                "Search, discover, and copy emojis, symbols, and Unicode characters.",
              inLanguage: "en",
              publisher: {
                "@type": "Organization",
                name: "CopyPaste Unicode",
                url: SITE_URL,
              },
            }),
          }}
        />
        {ANALYTICS_ENABLED && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  );
}
