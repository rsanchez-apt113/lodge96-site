import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Markdown from "@/components/Markdown";
import { SERIES, getAllPosts, getPost, getPosts, isLive, formatDate, readingTime } from "@/lib/content";
import { LIBRARY } from "@/lib/library";
import { absolute, asset } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: absolute(`/blog/${slug}/`) },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
    robots: isLive(post) ? undefined : { index: false, follow: false },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const book = post.book ? LIBRARY.find((b) => b.slug === post.book) : undefined;
  const pair = post.pair ? getPost(post.pair) : null;
  const live = isLive(post);

  // The next and previous chapter of the same book, for readers going through in order.
  const siblings = post.book
    ? getPosts()
        .filter((p) => p.book === post.book && p.series === post.series)
        .sort((a, b) => (a.part ?? 0) - (b.part ?? 0))
    : [];
  const at = siblings.findIndex((p) => p.slug === post.slug);
  const prev = at > 0 ? siblings[at - 1] : null;
  const next = at >= 0 && at < siblings.length - 1 ? siblings[at + 1] : null;

  const isBook = post.series !== "originals" && post.series !== "plain-english";

  return (
    <main>
      <article className="wrap-narrow" style={{ paddingTop: "clamp(2.5rem, 6vw, 4.5rem)" }}>
        {!live && (
          <p className="notice" style={{ marginBottom: "2rem" }}>
            Scheduled. This post goes live on {formatDate(post.date)}{post.draft ? " once it is approved" : ""}. Only
            people with this link can see it until then.
          </p>
        )}

        <header style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className={`series-tag series-${post.series}`}>
            {SERIES[post.series]?.label ?? post.series}
            {post.topic ? ` · ${post.topic}` : ""}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5.5vw, 3.4rem)", marginTop: "1rem", lineHeight: 1.08 }}>{post.title}</h1>
          <p style={{ marginTop: "1rem", color: "var(--ink-faint)", fontSize: "0.95rem" }}>
            {formatDate(post.date)} · {readingTime(post.body)}
            {post.author ? ` · ${post.author}` : ""}
          </p>
        </header>

        {post.image && (
          <figure style={{ margin: "0 auto 2.5rem", textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(post.image)} alt="" style={{ maxWidth: "min(100%, 34rem)", height: "auto", display: "inline-block" }} />
          </figure>
        )}

        {isBook && book && (
          <p className="notice" style={{ marginBottom: "2rem" }}>
            A historical text from <Link href={`/library/${book.slug}/`}>{book.author}, <em>{book.title}</em> ({book.year})</Link>,
            reprinted in its original words with scanning errors corrected. The views in it belong to its author and his
            era.
            {pair && isLive(pair) && (
              <> Prefer a modern version? <Link href={`/blog/${pair.slug}/`}>Read it in plain English</Link>.</>
            )}
          </p>
        )}

        {post.series === "plain-english" && pair && (
          <p className="notice" style={{ marginBottom: "2rem" }}>
            A plain-English retelling of <Link href={`/blog/${pair.slug}/`}>{pair.title}</Link>
            {book ? <>, from {book.author}&rsquo;s {book.year} history</> : null}. Where historians have since revised
            the old view, we say so.
          </p>
        )}

        <div className={`prose ${isBook ? "prose-book" : ""}`} style={{ maxWidth: "none" }}>
          <Markdown>{post.body}</Markdown>
        </div>

        {(prev || next) && (
          <nav
            aria-label="Chapters"
            style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginTop: "3rem", flexWrap: "wrap" }}
          >
            {prev ? <Link href={`/blog/${prev.slug}/`}>← {prev.title}</Link> : <span />}
            {next ? <Link href={`/blog/${next.slug}/`}>{next.title} →</Link> : <span />}
          </nav>
        )}

        <div className="ornament"><span>✦ ✦ ✦</span></div>

        <div style={{ textAlign: "center", paddingBottom: "1rem" }}>
          <p style={{ color: "var(--ink-soft)", maxWidth: "30rem", margin: "0 auto" }}>
            New posts go up every Monday, Wednesday and Friday.
          </p>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/blog/">All posts</Link> · <Link href="/join/">Ask about joining</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
