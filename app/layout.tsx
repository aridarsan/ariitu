import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Mulish } from "next/font/google";
import { Footer, tiktokUrl } from "@/components/blocks";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { THEME_SCRIPT } from "@/components/ThemeToggle";
import { Sprite } from "@/components/ui";
import { getContent } from "@/lib/content";
import { rich, texts } from "@/lib/text";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: "600", style: ["normal", "italic"], variable: "--ff-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "800"], variable: "--ff-mono" });
const sans = Mulish({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--ff-sans" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ariitu.vercel.app";
// Google Analytics 4 Measurement ID (G-XXXXXXXXXX). Empty = GA is not loaded.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ari itu — Internet, Tech, Useful Tools", template: "%s — ari itu" },
  description: "Belajar teknologi biar hidup lebih mudah. Trik tools AI dan teknologi yang berguna, tiap hari di TikTok @itu.ari.",
  openGraph: { siteName: "ari itu", locale: "id_ID", type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E6E6E6" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1C1D" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const c = await getContent();
  const t = texts(c);
  const items = [
    { href: "/konten", label: t("menu_konten", "Konten") },
    { href: "/tools", label: t("menu_tools", "Tools AI") },
    { href: "/produk", label: t("menu_produk", "Produk") },
    { href: "/kerja-sama", label: t("menu_kerja_sama", "Kerja sama") },
  ];

  return (
    <html lang="id" data-theme="light" className={`${serif.variable} ${mono.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Where the content came from: helps check the Google Sheet connection on the live site. */}
        <meta name="ariitu-data" content={c.source} />
      </head>
      <body>
        <Sprite />
        <a className="skip-link" href="#main">Langsung ke konten</a>
        <Header
          tagline={rich(t("nav_tagline", "Internet · Tech ·\nUseful Tools"))}
          items={items}
          followLabel={t("tombol_follow", "Follow di TikTok")}
          tiktokUrl={tiktokUrl(c)}
        />
        <main id="main">{children}</main>
        <Footer c={c} t={t} />
        <Motion />
        {/* Vercel Web Analytics: page views, referrers and UTM parameters (only counts on Vercel). */}
        <Analytics />
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
