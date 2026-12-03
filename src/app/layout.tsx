import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import { profile, siteUrl } from "@/data/portfolio";

/* Self-hosted variable fonts — no external requests, no layout shift. */
const inter = localFont({
  src: "../fonts/Inter-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const jetbrains = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-mono-jb",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

/* Covers the Bengali strings used in the project mockups. */
const bengali = localFont({
  src: "../fonts/NotoSansBengali-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Shojol Islam",
    "devshojol",
    "Frontend Developer",
    "Frontend Developer Dhaka",
    "React Developer",
    "React Native Developer",
    "React Developer Bangladesh",
    "Next.js",
    "TypeScript",
    "Expo",
    "MERN",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "profile",
    url: siteUrl,
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    siteName: profile.name,
    locale: "en_US",
    // No `images` key on purpose. File-based metadata outranks the metadata
    // object, so `opengraph-image.tsx` is what actually ships — and it is the
    // 1200x630 the `summary_large_image` card below needs. Naming a file here
    // would be dead config that never reaches the head.
    firstName: profile.firstName,
    username: "devshojol",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Let Google use full-size image previews and untruncated snippets.
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  // `--v2-paper` — the background of the page visitors actually land on, so the
  // browser chrome matches the first paint instead of the old /v1 night blue.
  themeColor: "#05060a",
  colorScheme: "dark",
};

/** Root layout: loads the fonts and wraps every route in the custom cursor and smooth scrolling. */
const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} ${bengali.variable}`}>
      {/* Browser extensions (ColorZilla's `cz-shortcut-listen`, Grammarly, …)
          add attributes to <body> before React hydrates. This only quiets the
          attribute check on this one element, not on anything inside it. */}
      <body className="noise antialiased" suppressHydrationWarning>
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
};

export default RootLayout;
