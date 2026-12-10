import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { LIBRARY, KINDS, QUEUE, coverOf, scanHost } from "@/lib/library";
import { asset } from "@/lib/site";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Library",
  description:
    "The Pythian literature of the nineteenth century, all in the public domain: histories, manuals, regalia catalogs and drill books, with chapters published here in the original and in plain English.",
};

export default function LibraryPage() {
  const posts = getPosts();
  const chapters = (slug: string) => posts.filter((p) => p.book === slug && p.series !== "plain-english").length;

  return (
    <main>
      <PageHead eyebrow="Library" title="The Pythian library">
        <p style={{ fontSize: "1.15rem" }}>
          Everything the Knights of Pythias published before 1929 is in the public domain, and much of it has been
          scanned. Almost none of it is read today, because nobody has gathered it in one place and said what it is.
        </p>
        <p style={{ color: "var(--ink-soft)" }}>
          Each book with a cover below is free to read. The ones marked as being published here come out one chapter a week, first
          in the original wording and then retold in plain English.
        </p>
      </PageHead>

      <section className="wrap" style={{ paddingTop: "3rem" }}>
        {KINDS.map((kind) => {
          const texts = LIBRARY.filter((t) => t.kind === kind);
          if (!texts.length) return null;
          return (
            <div key={kind} style={{ marginBottom: "4rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.5rem" }}>
                <span className="rubric rubric-red">{kind}</span>
                <span style={{ flex: 1, height: 1, background: "var(--rule)" }} />
              </div>
              {texts.map((t) => {
                const n = chapters(t.slug);
                return (
                  <article key={t.slug} style={{ padding: "1.75rem 0", borderTop: "1px solid var(--rule-soft)", display: "grid", gridTemplateColumns: "6.5rem minmax(0, 1fr)", gap: "1.5rem", alignItems: "start" }}>
                    <Link href={`/library/${t.slug}/`} aria-hidden="true" tabIndex={-1}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(coverOf(t) ?? "")} alt="" loading="lazy" style={{ width: "100%", height: "auto", display: "block", boxShadow: "0 1px 4px rgba(20,32,61,0.25)" }} />
                    </Link>
                    <div>
                    <h2 style={{ fontSize: "1.65rem", maxWidth: "48rem" }}>
                      <Link href={`/library/${t.slug}/`} style={{ textDecoration: "none" }}>{t.title}</Link>
                    </h2>
                    <div className="rubric" style={{ marginTop: "0.5rem" }}>
                      {t.author} · {t.year}
                      {t.pipeline ? ` · Being published here${n ? `, ${n} chapters so far` : ""}` : ""}
                    </div>
                    <p style={{ margin: "0.6rem 0 0", maxWidth: "42rem" }}>{t.blurb}</p>
                    <p style={{ margin: "0.75rem 0 0" }}>
                      <Link href={`/library/${t.slug}/`}>About this book</Link>
                      {" · "}
                      <a href={t.url} target="_blank" rel="noopener noreferrer">Read the scan at {scanHost(t)}</a>
                    </p>
                    </div>
                  </article>
                );
              })}
            </div>
          );
        })}

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.5rem" }}>
          <span className="rubric rubric-red">More Pythian books</span>
          <span style={{ flex: 1, height: 1, background: "var(--rule)" }} />
        </div>
        <p style={{ color: "var(--ink-soft)", maxWidth: "42rem" }}>
          We have not found a free scan of these yet. If you own a copy or know of one online,{" "}
          <Link href="/join/">please tell us</Link>.
        </p>
        {QUEUE.map((b) => (
          <div key={b.title} style={{ padding: "1.1rem 0", borderTop: "1px solid var(--rule-soft)" }}>
            <h3 style={{ fontSize: "1.3rem" }}>{b.title}</h3>
            <p style={{ margin: "0.3rem 0 0", color: "var(--ink-soft)" }}>
              {b.author}, {b.year}. {b.note}
            </p>
            <p style={{ margin: "0.5rem 0 0" }}>
              <a href={b.url} target="_blank" rel="noopener noreferrer">See the catalog record at Open Library</a>
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
