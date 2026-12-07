import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { LIBRARY, coverOf } from "@/lib/library";
import { asset } from "@/lib/site";
import { getPosts, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return LIBRARY.map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }): Promise<Metadata> {
  const { book } = await params;
  const b = LIBRARY.find((x) => x.slug === book);
  return b ? { title: `${b.title} (${b.year})`, description: b.blurb } : {};
}

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const b = LIBRARY.find((x) => x.slug === book);
  if (!b) notFound();

  const posts = getPosts().filter((p) => p.book === b.slug);
  const originals = posts.filter((p) => p.series !== "plain-english").sort((x, y) => (x.part ?? 0) - (y.part ?? 0));
  const companion = (slug: string) => posts.find((p) => p.series === "plain-english" && p.pair === slug);

  return (
    <main>
      <PageHead eyebrow={`${b.author} · ${b.year}`} title={b.title}>
        <p style={{ fontSize: "1.1rem" }}>{b.blurb}</p>
        <p style={{ color: "var(--ink-soft)", borderLeft: "2px solid var(--red)", paddingLeft: "1rem", fontStyle: "italic" }}>
          {b.why}
        </p>
        <p>
          <a href={b.url} target="_blank" rel="noopener noreferrer">Read the full scan free at the Internet Archive</a>
        </p>
        {coverOf(b) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(coverOf(b)!)} alt={`Title page of ${b.title}`} style={{ width: "12rem", maxWidth: "100%", height: "auto", marginTop: "1rem", boxShadow: "0 1px 6px rgba(20,32,61,0.25)" }} />
        )}
      </PageHead>

      <section className="wrap" style={{ paddingTop: "2.5rem" }}>
        {b.pipeline ? (
          <>
            <span className="rubric rubric-red">Published here so far</span>
            {b.status && <p style={{ color: "var(--ink-soft)", maxWidth: "40rem" }}>{b.status}</p>}
            {originals.length === 0 ? (
              <p style={{ fontStyle: "italic" }}>The first chapter is on its way.</p>
            ) : (
              <ol style={{ listStyle: "none", padding: 0, margin: "1.5rem 0 0", maxWidth: "48rem" }}>
                {originals.map((p, i) => {
                  const pe = companion(p.slug);
                  return (
                    <li key={p.slug} style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "1rem", padding: "1rem 0", borderTop: "1px solid var(--rule-soft)" }}>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--red)" }}>{i + 1}</span>
                      <div>
                        <Link href={`/blog/${p.slug}/`} style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", textDecoration: "none" }}>
                          {p.title}
                        </Link>
                        <div style={{ fontSize: "0.9rem", color: "var(--ink-faint)", marginTop: "0.2rem" }}>
                          Original text · {formatDate(p.date)}
                          {pe ? (
                            <> · <Link href={`/blog/${pe.slug}/`}>Plain English</Link></>
                          ) : (
                            " · Plain English version coming"
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </>
        ) : (
          <p style={{ color: "var(--ink-soft)", maxWidth: "40rem" }}>
            This book is in the library as a pointer for now. It is not yet being published here chapter by chapter.
          </p>
        )}
        <p style={{ marginTop: "2.5rem" }}>
          <Link href="/library/">Back to the library</Link>
        </p>
      </section>
    </main>
  );
}
