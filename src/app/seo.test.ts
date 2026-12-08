import { describe, it, expect, vi } from "vitest";

vi.mock("next/font/google", () => ({ JetBrains_Mono: () => ({ variable: "font-mono" }) }));
vi.mock("@vercel/analytics/next", () => ({ Analytics: () => null }));
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata } from "@/app/layout";
import { profile } from "@/content/profile";

describe("SEO", () => {
  it("el sitemap lista las páginas públicas con URL absoluta", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toEqual([
      "https://iamangel.dev/",
      "https://iamangel.dev/about",
      "https://iamangel.dev/projects",
      "https://iamangel.dev/contact",
    ]);
  });

  it("robots permite indexar y apunta al sitemap", () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toBe("https://iamangel.dev/sitemap.xml");
  });

  it("la metadata usa la descripción del perfil y la URL del sitio", () => {
    expect(metadata.description).toBe(profile.description);
    expect(metadata.metadataBase?.toString()).toBe("https://iamangel.dev/");
    expect(metadata.openGraph?.description).toBe(profile.description);
  });
});
