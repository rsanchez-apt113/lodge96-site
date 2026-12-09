import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Pythian shows we summarize. We made none of them: every page credits and links back to the makers. */
export const SHOWS: Record<
  string,
  { title: string; maker: string; blurb: string; url: string; contact?: string }
> = {
  "knight-life": {
    title: "The Knight Life Podcast",
    maker: "The Knight Life Podcast",
    blurb:
      "A podcast about the Knights of Pythias, made by Pythians. Lodge life, the Uniform Rank, the Pythian Sisters, readings from The Golden Shield of Pythian Knighthood and late-night talk about the ritual.",
    url: "https://www.youtube.com/@TheKnightLifePodcast",
    contact: "theknightlifepodcast@gmail.com",
  },
  "cardozo-lodge": {
    title: "Talks from Benjamin N. Cardozo Lodge",
    maker: "Benjamin N. Cardozo Lodge No. 163/157",
    blurb:
      "Brothers of Benjamin N. Cardozo Lodge in Fair Lawn, New Jersey, telling the Order's founding stories at their own meetings: Justus Rathbone, the Founder's Week and the legend of Damon and Pythias.",
    url: "https://www.youtube.com/@BenjaminN.CardozoLodge",
  },
  "historical-light": {
    title: "Historical Light Masonic Podcast",
    maker: "the Historical Light Masonic Podcast",
    blurb:
      "A Masonic history podcast. Its episode on the Knights of Pythias is the longest modern conversation about the Order we have found.",
    url: "https://www.youtube.com/@HistoricalLight",
  },
  "points-of-light": {
    title: "Points of Light Radio",
    maker: "Points of Light Radio",
    blurb:
      "Stan Miller's podcast about fraternal orders. He has sat down with Pythians from Virginia to London, and his show is how The Knight Life's host first found the Order.",
    url: "https://www.youtube.com/@pointsoflightradio9785",
  },
  "tacoma-talks": {
    title: "Tacoma Talks",
    maker: "Tacoma Talks",
    blurb:
      "A local show from Tacoma, Washington. Its tour of the Pythian Temple, home of Commencement Lodge No. 7, walks through the building and its lodge room.",
    url: "https://www.youtube.com/@tacomatalks6889",
  },
};

export type Episode = {
  show: string;
  slug: string;
  title: string;
  /** YouTube video id */
  youtube: string;
  /** YYYY-MM-DD, the date the makers published it */
  date: string;
  /** seconds */
  duration?: number;
  guests?: string[];
  excerpt?: string;
  body: string;
};

const ROOT = path.join(process.cwd(), "content", "podcast");

function iso(v: unknown): string {
  return v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "").slice(0, 10);
}

/** Every summarized episode of a show, newest first. */
export function getEpisodes(show: string): Episode[] {
  const dir = path.join(ROOT, show);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return { ...data, show, slug: f.replace(/\.md$/, ""), date: iso(data.date), body: content } as Episode;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getEpisode(show: string, slug: string): Episode | null {
  return getEpisodes(show).find((e) => e.slug === slug) ?? null;
}

/** Shows that have at least one summarized episode. */
export function liveShows(): string[] {
  return Object.keys(SHOWS).filter((s) => getEpisodes(s).length > 0);
}

export function runtime(seconds?: number): string {
  if (!seconds) return "";
  const m = Math.round(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`;
}
