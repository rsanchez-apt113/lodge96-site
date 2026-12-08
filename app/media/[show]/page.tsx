import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOWS, getEpisodes, liveShows, runtime } from "@/lib/podcast";
import { formatDate } from "@/lib/content";
import { absolute, asset } from "@/lib/site";

export function generateStaticParams() {
  return liveShows().map((show) => ({ show }));
}

export async function generateMetadata({ params }: { params: Promise<{ show: string }> }): Promise<Metadata> {
  const { show } = await params;
  const s = SHOWS[show];
  if (!s) return {};
  return {
    title: `${s.title}: every episode summarized`,
    description: s.blurb,
    alternates: { canonical: absolute(`/media/${show}/`) },
  };
}

export default async function ShowPage({ params }: { params: Promise<{ show: string }> }) {
  const { show } = await params;
  const s = SHOWS[show];
  const episodes = getEpisodes(show);
  if (!s || episodes.length === 0) notFound();

  return (
    <main>
      <section className="wrap" style={{ paddingTop: "clamp(3rem, 7vw, 5.5rem)", paddingBottom: "2.5rem" }}>
        <Link href="/media/" className="rubric rubric-red">
          ← Media
        </Link>
        <h1 className="display" style={{ marginTop: "1.25rem", fontSize: "clamp(2.3rem, 5.5vw, 4rem)" }}>
          {s.title}
        </h1>
        <p style={{ marginTop: "1.5rem", maxWidth: "40rem", fontSize: "1.15rem" }}>{s.blurb}</p>
        <p style={{ maxWidth: "40rem", color: "var(--ink-soft)" }}>
          We did not make this show. These are our summaries of each episode, to help Pythians find it. Every page links
          to the episode itself, and the credit belongs to its makers.{" "}
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            Subscribe to {s.maker} on YouTube
          </a>
          .
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: "4rem" }}>
        {episodes.map((e) => (
          <Link
            key={e.slug}
            href={`/media/${show}/${e.slug}/`}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(7rem, 11rem) 1fr",
              gap: "1.5rem",
              alignItems: "start",
              padding: "1.6rem 0",
              borderTop: "1px solid var(--rule-soft)",
              textDecoration: "none",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/img/podcast/${e.youtube}.jpg`)} alt="" style={{ width: "100%", height: "auto" }} />
            <div>
              <span className="rubric" style={{ color: "var(--red)" }}>
                {formatDate(e.date)}
                {e.duration ? ` · ${runtime(e.duration)}` : ""}
              </span>
              <h2 style={{ fontSize: "1.4rem", marginTop: "0.5rem" }}>{e.title}</h2>
              {e.excerpt && (
                <p style={{ color: "var(--ink-soft)", margin: "0.5rem 0 0", fontSize: "1rem" }}>{e.excerpt}</p>
              )}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
