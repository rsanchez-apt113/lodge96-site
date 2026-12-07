"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/site";

export type PostCard = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  excerpt?: string;
  series: string;
  seriesLabel: string;
  readTime: string;
  image?: string;
};

export default function PostList({
  posts,
  filters,
}: {
  posts: PostCard[];
  /** series key -> label; when given, shows the filter chips */
  filters?: Record<string, string>;
}) {
  const [series, setSeries] = useState<string | null>(null);

  // Allow /blog/?series=webb-1910 links from the library and elsewhere.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("series");
    if (s && filters?.[s] && posts.some((p) => p.series === s)) setSeries(s);
  }, [filters, posts]);

  function choose(s: string | null) {
    setSeries(s);
    const url = new URL(window.location.href);
    if (s) url.searchParams.set("series", s);
    else url.searchParams.delete("series");
    window.history.replaceState(null, "", url);
  }

  const shown = series ? posts.filter((p) => p.series === series) : posts;

  return (
    <>
      {filters && (
        <div className="chips" role="group" aria-label="Filter by series" style={{ marginBottom: "1.5rem" }}>
          <button type="button" className="chip" aria-pressed={series === null} onClick={() => choose(null)}>
            Everything
          </button>
          {Object.entries(filters).filter(([key]) => posts.some((p) => p.series === key)).map(([key, label]) => (
            <button key={key} type="button" className="chip" aria-pressed={series === key} onClick={() => choose(key)}>
              {label}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 && (
        <p style={{ color: "var(--ink-faint)", fontStyle: "italic" }}>Nothing in this series yet. The first one is on its way.</p>
      )}

      <div>
        {shown.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            style={{
              textDecoration: "none",
              display: "grid",
              gridTemplateColumns: post.image ? "4.5rem minmax(0, 1fr) auto" : "minmax(0, 1fr) auto",
              gap: "1.5rem",
              alignItems: "baseline",
              padding: "1.4rem 0",
              borderTop: "1px solid var(--rule-soft)",
            }}
          >
            {post.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(post.image)} alt="" loading="lazy" style={{ width: "4.5rem", height: "4.5rem", objectFit: "cover", alignSelf: "start", marginTop: "0.3rem" }} />
            )}
            <div>
              <span className={`series-tag series-${post.series}`}>{post.seriesLabel}</span>
              <h3 style={{ fontSize: "1.55rem", marginTop: "0.35rem" }}>{post.title}</h3>
              {post.excerpt && (
                <p style={{ color: "var(--ink-soft)", margin: "0.4rem 0 0", maxWidth: "44rem" }}>{post.excerpt}</p>
              )}
            </div>
            <span style={{ whiteSpace: "nowrap", textAlign: "right", fontSize: "0.85rem", color: "var(--ink-faint)" }}>
              {post.dateLabel}
              <br />
              {post.readTime}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
