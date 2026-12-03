import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/subjects", "/tutors", "/results", "/contact", "/book-trial", "/privacy"];

  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...site.subjects.map((s) => ({ url: `${site.url}/subjects/${s.slug}` })),
  ];
}