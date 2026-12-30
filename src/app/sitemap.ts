import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://automatez.si";
  return [
    "",
    "/features",
    "/how-it-works",
    "/faq",
    "/privacy",
    "/terms",
    "/data-deletion",
  ].map((path, index) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: index === 0 ? 1 : 0.7,
  }));
}
