import { SERIES, formatDate, readingTime, type Post } from "./content";
import type { PostCard } from "@/components/PostList";

export function toCard(p: Post): PostCard {
  return {
    slug: p.slug,
    title: p.title,
    date: p.date,
    dateLabel: formatDate(p.date),
    excerpt: p.excerpt,
    series: p.series,
    seriesLabel: SERIES[p.series]?.label ?? p.series,
    readTime: readingTime(p.body),
    image: p.image,
  };
}

export const SERIES_FILTERS: Record<string, string> = Object.fromEntries(
  Object.entries(SERIES).map(([k, v]) => [k, v.label]),
);
