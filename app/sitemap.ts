import type { MetadataRoute } from "next";

const siteUrl = "https://azka-birthday-mauve.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "yearly", priority: 1 },
    { url: `${siteUrl}/site-map`, changeFrequency: "yearly", priority: 0.4 },
  ];
}
