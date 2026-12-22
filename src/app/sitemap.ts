import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/portofolio/",
    "/experience/",
    "/contact/",
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
