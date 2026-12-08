import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export const routes = ["/", "/about", "/projects", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, profile.siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
