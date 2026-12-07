import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { LIBRARY } from "@/lib/library";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/history/", "/blog/", "/library/", "/lodges/", "/calendar/", "/members/", "/photos/", "/join/", "/media/"];
  return [
    ...pages.map((p) => ({ url: absolute(p) })),
    ...LIBRARY.map((b) => ({ url: absolute(`/library/${b.slug}/`) })),
    ...getPosts().map((p) => ({ url: absolute(`/blog/${p.slug}/`), lastModified: p.date })),
  ];
}
