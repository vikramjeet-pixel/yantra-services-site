import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl;
  return [{ url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
