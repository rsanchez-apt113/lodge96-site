import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** YAML parses an unquoted `date: 2026-02-06` into a Date. We want ISO strings. */
function isoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

export type Series = "originals" | "webb-1910" | "plain-english" | string;

export const SERIES: Record<string, { label: string; blurb: string }> = {
  originals: {
    label: "Originals",
    blurb: "New writing on Pythian history, famous Knights, Pythian buildings and Nevada lodges.",
  },
  "webb-1910": {
    label: "Webb, 1910",
    blurb: "Chapters from Hugh Goold Webb's 1910 history of the Order, in his own words.",
  },
  news: {
    label: "Pythian News",
    blurb: "A monthly roundup of what lodges and Grand Lodges around the world are doing.",
  },
  "plain-english": {
    label: "Plain English",
    blurb: "Shorter modern retellings of the book chapters, with notes where historians have since revised the old view.",
  },
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  author?: string;
  excerpt?: string;
  series: Series;
  topic?: string;
  book?: string;
  part?: number;
  /** slug of the paired post: a chapter's plain-English companion, or the chapter it retells */
  pair?: string;
  draft?: boolean;
  /** site path of a header image, e.g. /img/posts/foo.jpg */
  image?: string;
  body: string;
};

/** Today in Pacific time, as YYYY-MM-DD. Posts dated today or earlier are live. */
export function today(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function readAll(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
      return {
        ...data,
        slug: file.replace(/\.md$/, ""),
        title: (data.title as string) ?? file,
        date: isoDate(data.date) ?? "9999-12-31",
        series: (data.series as string) ?? "originals",
        body: content,
      } as Post;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function isLive(p: Post): boolean {
  return !p.draft && p.date <= today();
}

/** Every post that is live today, newest first. */
export function getPosts(): Post[] {
  return readAll().filter(isLive);
}

/** Posts waiting for their date (or marked draft), soonest first. Shown only on /review. */
export function getScheduled(): Post[] {
  return readAll()
    .filter((p) => !isLive(p))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Every post, live or not, so scheduled ones get a page for review. */
export function getAllPosts(): Post[] {
  return readAll();
}

export function getPost(slug: string): Post | null {
  return readAll().find((p) => p.slug === slug) ?? null;
}

export function readingTime(body: string): string {
  const words = body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function formatDate(iso?: string): string {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
