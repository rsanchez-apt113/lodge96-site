import Plate from "@/components/Plate";
import type { Metadata } from "next";
import Link from "next/link";
import { getEpisodes } from "@/lib/podcast";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Pythian media worth your time, including The Knight Life Podcast and the archives and buildings that hold what is left of the Order's past.",
};

const LINKS = [
  {
    title: "Nevada Historical Society, Collection MSNC475",
    kind: "Archive · Reno",
    body: "Seventy-odd boxes of Nevada Pythian material: the minute books of Nevada No. 1 in Virginia City from 1875, Carson No. 4 from December 1873, the Grand Lodge's visitors' registers running 1887 to 1950, and the regalia itself. The finding aid is public and free.",
    url: "https://www.nvhistoricalsociety.org/wp-content/uploads/sites/8/2023/02/MSNC475-Knights-of-Pythias-Finding-Aid.pdf",
  },
  {
    title: "The Knights of Pythias Building, Virginia City",
    kind: "Building · 1876",
    body: "Built by Nevada Lodge No. 1, and a contributing property to a National Historic Landmark district. The Library of Congress holds measured drawings and photographs of it, free and in the public domain.",
    url: "https://www.loc.gov/item/nv0010/",
  },
  {
    title: "Supreme Lodge, Knights of Pythias",
    kind: "The Order",
    body: "The Order's international body, which publishes Pythian International quarterly.",
    url: "https://www.pythias.org/",
  },
  {
    title: "Grand Lodge of Nevada",
    kind: "The Order · Nevada",
    body: "The state body for Nevada's lodges, including ours.",
    url: "http://www.knightsofpythiasnevada.org/",
  },
];

export default function MediaPage() {
  const episodes = getEpisodes("knight-life");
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
          There is almost no Pythian media in the world. What exists, we point to
          here, and we are glad it exists.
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

      {/* ——— Where the Order actually is ——— */}
      <section className="wrap" style={{ paddingTop: "4.5rem" }}>
        <span className="rubric rubric-red">Elsewhere</span>
        <h2 style={{ fontSize: "2.4rem", marginTop: "0.75rem" }}>
          Where the Order keeps itself
        </h2>

        <div style={{ marginTop: "2.5rem" }}>
          {LINKS.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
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
                {l.body}
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
