import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site-config";
import type { BreadcrumbItem } from "@/components/Breadcrumbs";

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${params.path}`;
  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical: params.path,
    },
    openGraph: {
      title: `${params.title} | ${SITE_NAME}`,
      description: params.description,
      url,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${params.title} | ${SITE_NAME}`,
      description: params.description,
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
