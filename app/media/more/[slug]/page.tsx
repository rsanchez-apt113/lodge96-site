import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { getMedia } from "@/lib/media";
import { absolute, asset } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getMedia().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getMedia().find((x) => x.slug === slug);
  if (!m) return {};
  return {
    title: m.title,
    description: m.excerpt,
    alternates: { canonical: absolute(`/media/more/${slug}/`) },
    openGraph: { title: m.title, description: m.excerpt, type: "article" },
  };
}

export default async function MediaItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMedia().find((x) => x.slug === slug);
  if (!m) notFound();
  const videos = m.youtube ?? [];

  return (
    <main>
      <article className="wrap-narrow" style={{ paddingTop: "clamp(2.5rem, 6vw, 4.5rem)" }}>
        <header style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/media/" className="rubric rubric-red">
            ← Media
          </Link>
          <h1 style={{ fontSize: "clamp(1.9rem, 5vw, 3rem)", marginTop: "1rem", lineHeight: 1.1 }}>{m.title}</h1>
          <p style={{ marginTop: "1rem", color: "var(--ink-faint)", fontSize: "0.95rem" }}>{m.kind}</p>
        </header>

        {videos.map((id, i) => (
          <div key={id}>
            {videos.length > 1 && <h2 style={{ fontSize: "1.3rem", marginTop: "1.5rem" }}>Part {i + 1}</h2>}
            <div className="video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={videos.length > 1 ? `${m.title}, part ${i + 1}` : m.title}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        ))}

        {m.player && (
          <iframe
            src={m.player}
            title={`Listen: ${m.title}`}
            loading="lazy"
            style={{ width: "100%", height: 200, border: 0, display: "block" }}
          />
        )}

        {m.image && (
          <figure className="plate" style={{ maxWidth: "30rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(m.image)} alt={m.imageAlt ?? ""} />
            {m.imageCredit && (
              <figcaption>
                <span className="plate-credit">{m.imageCredit}</span>
              </figcaption>
            )}
          </figure>
        )}

        <p className="notice" style={{ marginTop: "1.5rem" }}>
          {m.section === "look" ? "This was made by " : "This belongs to "}
          {m.makerUrl ? (
            <a href={m.makerUrl} target="_blank" rel="noopener noreferrer">
              {m.maker}
            </a>
          ) : (
            m.maker
          )}
          , not our lodge. What follows is our summary.
        </p>

        <div className="prose" style={{ marginTop: "2rem" }}>
          <Markdown>{m.body}</Markdown>
        </div>

        <p style={{ marginTop: "2.5rem", textAlign: "center" }}>
          <a href={m.url} target="_blank" rel="noopener noreferrer" className="btn">
            {m.action} →
          </a>
        </p>
        <p style={{ marginTop: "2rem", textAlign: "center" }}>
          <Link href="/media/">More Pythian media</Link>
        </p>
      </article>
    </main>
  );
}
