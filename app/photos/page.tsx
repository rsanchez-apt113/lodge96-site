import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { getAlbums, youtubeId } from "@/lib/gallery";
import { formatDate } from "@/lib/content";
import { asset, LODGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photos and Video",
  description: "Photos and video of Clark County Lodge No. 96, Knights of Pythias, at the lodge and at events around Boulder City.",
};

export default function PhotosPage() {
  const albums = getAlbums();
  return (
    <main>
      <PageHead eyebrow="Our lodge" title="Photos and Video">
        <p style={{ fontSize: "1.1rem" }}>
          Our lodge at work and at play, at the hall and around Boulder City.
          {LODGE.facebook && (
            <> There is more on our <a href={LODGE.facebook}>Facebook page</a>.</>
          )}
        </p>
      </PageHead>

      <section className="wrap" style={{ paddingTop: "2.5rem" }}>
        {albums.map((a) => {
          const yt = a.youtube ? youtubeId(a.youtube) : null;
          return (
            <article key={a.slug} id={a.slug} style={{ padding: "2rem 0", borderTop: "1px solid var(--rule-soft)" }}>
              <span className="rubric rubric-red">{formatDate(a.date)}</span>
              <h2 style={{ fontSize: "1.9rem", marginTop: "0.4rem" }}>{a.title}</h2>
              {a.caption && <p style={{ color: "var(--ink-soft)", maxWidth: "42rem", margin: "0.5rem 0 0" }}>{a.caption}</p>}
              {yt && (
                <div className="video-frame" style={{ maxWidth: "48rem" }}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${yt}`}
                    title={a.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              )}
              {a.photos.length > 0 && (
                <div className="gallery-grid">
                  {a.photos.map((p) => (
                    <a key={p.src} href={asset(p.src)} target="_blank" rel="noopener noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(p.src)} alt={p.alt} loading="lazy" />
                    </a>
                  ))}
                </div>
              )}
              {a.videoLink && (
                <p style={{ marginTop: "1rem" }}>
                  <a className="btn ghost" href={a.videoLink} target="_blank" rel="noopener noreferrer">Watch the video</a>
                </p>
              )}
            </article>
          );
        })}
        <p style={{ marginTop: "2rem" }}>
          <Link href="/members/">About our lodge</Link> · <Link href="/calendar/">What is coming up</Link>
        </p>
      </section>
    </main>
  );
}
