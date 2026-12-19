import type { MetadataRoute } from "next";
import { origin } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: origin.href }, { url: new URL("/menu", origin).href }];
}
