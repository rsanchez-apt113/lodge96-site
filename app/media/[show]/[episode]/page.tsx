import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { SHOWS, getEpisode, getEpisodes, liveShows, runtime } from "@/lib/podcast";
import { formatDate } from "@/lib/content";
import { absolute } from "@/lib/site";

export function generateStaticParams() {
  return liveShows().flatMap((show) => getEpisodes(show).map((e) => ({ show, episode: e.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ show: string; episode: string }>;
}): Promise<Metadata> {
  const { show, episode } = await params;
  const e = getEpisode(show, episode);
  if (!e) return {};
  const title = `${e.title} | ${SHOWS[show].title}`;
  return {
    title,
    description: e.excerpt,
    alternates: { canonical: absolute(`/media/${show}/${e.slug}/`) },
    openGraph: { title, description: e.excerpt, type: "article" },
  };
}

export default async function EpisodePage({ params }: { params: Promise<{ show: string; episode: string }> }) {
  const { show, episode } = await params;
  const s = SHOWS[show];
  const e = getEpisode(show, episode);
  if (!s || !e) notFound();

  const all = getEpisodes(show);
  const at = all.findIndex((x) => x.slug === e.slug);
  const newer = at > 0 ? all[at - 1] : null;
  const older = at < all.length - 1 ? all[at + 1] : null;
  const watch = `https://www.youtube.com/watch?v=${e.youtube}`;

  return (
    <main>
      <article className="wrap-narrow" style={{ paddingTop: "clamp(2.5rem, 6vw, 4.5rem)" }}>
        <header style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href={`/media/${show}/`} className="rubric rubric-red">
            {s.title}
          </Link>
          <h1 style={{ fontSize: "clamp(1.9rem, 5vw, 3rem)", marginTop: "1rem", lineHeight: 1.1 }}>{e.title}</h1>
          <p style={{ marginTop: "1rem", color: "var(--ink-faint)", fontSize: "0.95rem" }}>
            {formatDate(e.date)}
            {e.duration ? ` · ${runtime(e.duration)}` : ""}
            {e.guests?.length ? ` · With ${e.guests.join(" and ")}` : ""}
          </p>
        </header>

        <div className="video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${e.youtube}`}
            title={e.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p className="notice" style={{ marginTop: "1.5rem" }}>
          This episode was made by{" "}
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.maker}
          </a>
          , not by our lodge. What follows is our summary.{" "}
          <a href={watch} target="_blank" rel="noopener noreferrer">
            Watch the full episode on YouTube
          </a>
          {s.contact ? (
            <>
              {" "}or write to the makers at <a href={`mailto:${s.contact}`}>{s.contact}</a>
            </>
          ) : null}
          .
        </p>

        <div className="prose" style={{ marginTop: "2rem" }}>
          <Markdown>{e.body}</Markdown>
        </div>

        <p style={{ marginTop: "2.5rem", textAlign: "center" }}>
          <a
            href={watch}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Watch on YouTube →
          </a>
        </p>

        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--rule-soft)",
            fontSize: "0.95rem",
          }}
        >
          <span>{older && <Link href={`/media/${show}/${older.slug}/`}>← {older.title}</Link>}</span>
          <span style={{ textAlign: "right" }}>
            {newer && <Link href={`/media/${show}/${newer.slug}/`}>{newer.title} →</Link>}
          </span>
        </nav>
      </article>
    </main>
  );
}
