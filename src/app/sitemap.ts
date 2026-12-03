import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

const ROUTES = [
  "",
  "/chinese-gender-chart",
  "/how-it-works",
  "/lunar-age-calculator",
  "/chinese-lunar-calendar",
  "/accuracy-and-limitations",
  "/faq",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-and-disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03");
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/chinese-gender-chart" ? 0.9 : 0.7,
  }));
}
