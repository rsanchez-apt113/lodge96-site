import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { LIBRARY } from "@/lib/library";
import { absolute } from "@/lib/site";
import { getEpisodes, liveShows } from "@/lib/podcast";
import { getMedia } from "@/lib/media";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/history/", "/blog/", "/library/", "/lodges/", "/calendar/", "/members/", "/photos/", "/join/", "/media/"];
  return [
    ...pages.map((p) => ({ url: absolute(p) })),
    ...LIBRARY.map((b) => ({ url: absolute(`/library/${b.slug}/`) })),
    ...liveShows().flatMap((s) => [
      { url: absolute(`/media/${s}/`) },
      ...getEpisodes(s).map((e) => ({ url: absolute(`/media/${s}/${e.slug}/`), lastModified: e.date })),
    ]),
    ...getMedia().map((m) => ({ url: absolute(`/media/more/${m.slug}/`) })),
    ...getPosts().map((p) => ({ url: absolute(`/blog/${p.slug}/`), lastModified: p.date })),
  ];
}
