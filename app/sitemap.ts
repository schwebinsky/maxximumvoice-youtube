import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.maxximumvoice.com";
  return [
    { url: `${base}/de`, lastModified: new Date(), changeFrequency: "weekly", priority: 1, alternates: { languages: { de: `${base}/de`, en: `${base}/en` } } },
    { url: `${base}/en`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9, alternates: { languages: { de: `${base}/de`, en: `${base}/en` } } },
    { url: `${base}/impressum`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
  ];
}
