import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Single items on the Media page: one video, podcast episode, article, archive or building per file in
 * content/media/<slug>.md. Each gets its own page at /media/more/<slug>/ with the video or audio embedded,
 * our summary and a link out to the original. Whole shows live in lib/podcast.ts instead.
 */
export type MediaItem = {
  slug: string;
  title: string;
  /** look: other people's work. elsewhere: archives, buildings and Pythian bodies. */
  section: "look" | "elsewhere";
  /** position within the section */
  order: number;
  /** small label on the card, such as "Video · 2021" */
  kind: string;
  /** who made it */
  maker: string;
  makerUrl?: string;
  /** the original */
  url: string;
  /** button text, such as "Watch on YouTube" */
  action: string;
  /** YouTube ids, in order, if it is a video */
  youtube?: string[];
  /** the host's own embeddable player, if it is audio */
  player?: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  excerpt: string;
  body: string;
};

const DIR = path.join(process.cwd(), "content", "media");

export function getMedia(section?: MediaItem["section"]): MediaItem[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      return { ...data, slug: f.replace(/\.md$/, ""), body: content } as MediaItem;
    })
    .filter((m) => !section || m.section === section)
    .sort((a, b) => a.order - b.order);
}
