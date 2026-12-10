import Plate from "@/components/Plate";
import type { Metadata } from "next";
import Link from "next/link";
import { SHOWS, getEpisodes, liveShows } from "@/lib/podcast";
import { getMedia } from "@/lib/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Pythian media worth your time, including The Knight Life Podcast and the archives and buildings that hold what is left of the Order's past.",
};

export default function MediaPage() {
  const episodes = getEpisodes("knight-life");
  const others = liveShows().filter((s) => s !== "knight-life");
  return (
    <main>
      <section
        className="wrap"
        style={{
          paddingTop: "clamp(3rem, 7vw, 5.5rem)",
          paddingBottom: "3rem",
          borderBottom: "1px solid var(--rule)",
        }}
      >
        <span className="rubric rubric-red impress d1">Media</span>
        <h1
          className="display impress d2"
          style={{ marginTop: "1.25rem", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          Media
        </h1>
        <p
          className="impress d3"
          style={{ marginTop: "1.75rem", maxWidth: "38rem", fontSize: "1.2rem" }}
        >
          These podcasts, videos and articles help keep the story of the Knights of
          Pythias alive. We are happy they exist and grateful to the people who
          made them.
        </p>
        <Plate
          width="44rem"
          src="/img/pd/parade-ferndale-1896.jpg"
          alt="A Pythian parade with horses and carriages on a small-town main street"
          caption="A Pythian parade in Ferndale, California, on May 8, 1896."
          credit="Public domain, Wikimedia Commons"
          href="https://commons.wikimedia.org/wiki/File:Knights_of_Pythian_Parade_1896.jpg"
        />
      </section>

      {/* ——— The Knight Life ——— */}
      <section className="castle" style={{ padding: "4.5rem 0", marginTop: "0" }}>
        <div className="wrap" style={{ position: "relative" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(19rem, 1fr))",
              gap: "clamp(2rem, 5vw, 4rem)",
              alignItems: "center",
            }}
          >
            <div>
              <span className="rubric">The Podcast</span>
              <h2
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3rem)",
                  marginTop: "1rem",
                  color: "var(--candle)",
                }}
              >
                The Knight Life
              </h2>
              <p style={{ marginTop: "1.25rem", color: "var(--ink-soft)" }}>
                A podcast about the Knights of Pythias, made by Pythians. As far as
                we can tell it is the only one still making new episodes.
              </p>
              <p style={{ color: "var(--ink-soft)" }}>
                We had nothing to do with making it. We are simply glad somebody
                did, and we would rather send you to them than pretend we are the
                only ones doing this.
              </p>
              <a
                href="https://www.youtube.com/@TheKnightLifePodcast"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "1.5rem",
                  background: "var(--candle)",
                  color: "var(--night)",
                  padding: "0.9rem 2rem",
                  fontSize: "0.72rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Watch on YouTube →
              </a>
              {episodes.length > 0 && (
                <Link
                  href="/media/knight-life/"
                  style={{
                    display: "inline-block",
                    marginTop: "1.5rem",
                    marginLeft: "1rem",
                    border: "1px solid var(--candle)",
                    color: "var(--candle)",
                    padding: "0.9rem 2rem",
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.22em",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  Every episode, summarized ({episodes.length})
                </Link>
              )}
            </div>

            <div
              style={{
                border: "1px solid var(--rule)",
                padding: "0.5rem",
                background: "rgba(0,0,0,0.35)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                  overflow: "hidden",
                }}
              >
                <iframe
                  src="https://www.youtube-nocookie.com/embed/videoseries?list=UU3jV7RloJcevZA436PzVZsA"
                  title="The Knight Life Podcast"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Other Pythian voices ——— */}
      {others.length > 0 && (
        <section className="wrap" style={{ paddingTop: "4.5rem" }}>
          <span className="rubric rubric-red">More to watch</span>
          <h2 style={{ fontSize: "2.4rem", marginTop: "0.75rem" }}>Other Pythian voices</h2>
          <p style={{ marginTop: "1rem", maxWidth: "40rem", color: "var(--ink-soft)" }}>
            Lodge talks, interviews and tours made by other people. We summarized each one so you can find the part you
            want, and every page sends you back to the makers.
          </p>
          <div style={{ marginTop: "2rem" }}>
            {others.map((key) => {
              const s = SHOWS[key];
              const eps = getEpisodes(key);
              const n = eps.length;
              return (
                <Link
                  key={key}
                  href={n === 1 ? `/media/${key}/${eps[0].slug}/` : `/media/${key}/`}
                  style={{
                    textDecoration: "none",
                    display: "block",
                    padding: "1.9rem 0",
                    borderTop: "1px solid var(--rule-soft)",
                  }}
                >
                  <span className="rubric" style={{ color: "var(--red)" }}>
                    {n === 1 ? "1 video" : `${n} videos`} summarized
                  </span>
                  <h3 style={{ fontSize: "1.5rem", marginTop: "0.6rem" }}>{s.title}</h3>
                  <p style={{ color: "var(--ink-soft)", margin: "0.5rem 0 0", maxWidth: "46rem", fontSize: "1.02rem" }}>
                    {s.blurb}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ——— Worth a look ——— */}
      <section className="wrap" style={{ paddingTop: "4.5rem" }}>
        <span className="rubric rubric-red">Worth a look</span>
        <h2 style={{ fontSize: "2.4rem", marginTop: "0.75rem" }}>Pythians in other people&apos;s work</h2>
        <div style={{ marginTop: "2.5rem" }}>
          {getMedia("look").map((l) => (
            <Link
              key={l.slug}
              href={`/media/more/${l.slug}/`}
              style={{
                textDecoration: "none",
                display: "block",
                padding: "1.9rem 0",
                borderTop: "1px solid var(--rule-soft)",
              }}
            >
              <span className="rubric" style={{ color: "var(--red)" }}>
                {l.kind}
              </span>
              <h3 style={{ fontSize: "1.5rem", marginTop: "0.6rem" }}>{l.title}</h3>
              <p style={{ color: "var(--ink-soft)", margin: "0.5rem 0 0", maxWidth: "46rem", fontSize: "1.02rem" }}>
                {l.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ——— Where the Order actually is ——— */}
      <section className="wrap" style={{ paddingTop: "4.5rem" }}>
        <span className="rubric rubric-red">Elsewhere</span>
        <h2 style={{ fontSize: "2.4rem", marginTop: "0.75rem" }}>
          Where the Order keeps itself
        </h2>

        <div style={{ marginTop: "2.5rem" }}>
          {getMedia("elsewhere").map((l) => (
            <Link
              key={l.slug}
              href={`/media/more/${l.slug}/`}
              style={{
                textDecoration: "none",
                display: "block",
                padding: "1.9rem 0",
                borderTop: "1px solid var(--rule-soft)",
              }}
            >
              <span className="rubric" style={{ color: "var(--red)" }}>
                {l.kind}
              </span>
              <h3 style={{ fontSize: "1.5rem", marginTop: "0.6rem" }}>{l.title}</h3>
              <p
                style={{
                  color: "var(--ink-soft)",
                  margin: "0.5rem 0 0",
                  maxWidth: "46rem",
                  fontSize: "1.02rem",
                }}
              >
                {l.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
