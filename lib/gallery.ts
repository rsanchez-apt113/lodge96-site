import gallery from "@/content/data/gallery.json";

export type Photo = { src: string; alt: string };
export type Album = {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  title: string;
  caption?: string;
  photos: Photo[];
  /** A YouTube link, played on the page */
  youtube?: string;
  /** Any other video link (Facebook, Instagram), shown as a button */
  videoLink?: string;
};

/** Newest first. */
export function getAlbums(): Album[] {
  return [...(gallery as Album[])].sort((a, b) => b.date.localeCompare(a.date));
}

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
