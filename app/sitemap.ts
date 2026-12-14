import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ariitu.vercel.app";
const PAGES = ["", "/konten", "/tools", "/produk", "/kerja-sama", "/faq", "/refund", "/kontak"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE_URL}${p}` }));
}
