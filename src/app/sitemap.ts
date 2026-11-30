import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";

const pages: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/evrs-community", changeFrequency: "monthly", priority: 0.7 },
  { path: "/evrs-corporate", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.6 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
  { path: "/vendor-form-2026", changeFrequency: "monthly", priority: 0.5 },
  { path: "/races/qidfa", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/lahbab", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/wadi-al-helo", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/falaj-al-mualla", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/masfout", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/al-rams", changeFrequency: "monthly", priority: 0.8 },
  { path: "/races/al-shuwaib", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ ...page, url: absoluteUrl(page.path) }));
}