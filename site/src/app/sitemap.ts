import type { MetadataRoute } from "next";
import { urlDoSite } from "@/plataforma/acesso";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${urlDoSite()}/`, changeFrequency: "weekly", priority: 1 }];
}
