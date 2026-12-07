import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { getScheduled, formatDate, SERIES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Coming up",
  robots: { index: false, follow: false },
};

/** Unlisted. Every post waiting for its date, for a quick read before it goes live on its own. */
export default function ReviewPage() {
  const posts = getScheduled();
  return (
    <main>
      <PageHead eyebrow="Unlisted page" title="Coming up">
        <p>
          These posts are written and scheduled. Each one goes live by itself on its date. To change or hold one, say so
          before then.
        </p>
      </PageHead>
      <section className="wrap" style={{ paddingTop: "2rem" }}>
        {posts.length === 0 && <p style={{ fontStyle: "italic" }}>Nothing is scheduled right now.</p>}
        {posts.map((p) => (
          <div key={p.slug} style={{ padding: "1.1rem 0", borderTop: "1px solid var(--rule-soft)" }}>
            <span className={`series-tag series-${p.series}`}>{SERIES[p.series]?.label ?? p.series}</span>
            <h2 style={{ fontSize: "1.5rem", marginTop: "0.3rem" }}>
              <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
            </h2>
            <p style={{ margin: "0.3rem 0 0", color: "var(--ink-faint)" }}>
              {p.draft ? "Held as a draft" : `Goes live ${formatDate(p.date)}`}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
