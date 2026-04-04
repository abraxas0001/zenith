import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://zenithfarmsteads.com";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/nimz`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/connectivity`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/property/buchenalli`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/property/hallikhed`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/property/buchenalli/clips`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${base}/property/hallikhed/clips`, changeFrequency: "monthly", priority: 0.65 },
  ];
}
