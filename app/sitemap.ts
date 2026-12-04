import type { MetadataRoute } from "next";
import { courses, site } from "@/lib/site";
import { allPosts, postHref } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about-us/", "/contact/", "/blog/", "/privacy-policy/", "/terms-and-conditions/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...courses.map((c) => ({ url: `${site.url}/${c.slug}/` })),
    ...allPosts.map((p) => ({ url: `${site.url}${postHref(p)}`, lastModified: p.date })),
  ];
}
