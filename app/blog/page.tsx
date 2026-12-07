import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/content";
import { toCard, SERIES_FILTERS } from "@/lib/cards";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Pythian history from Clark County Lodge No. 96: original articles, chapters from the Order's old books, and the same chapters retold in plain English.",
};

export default function BlogPage() {
  const posts = getPosts().map(toCard);
  return (
    <main>
      <PageHead eyebrow="Lodge blog" title="Pythian stories">
        <p style={{ fontSize: "1.15rem" }}>
          Three kinds of post run side by side. Originals are new writing on the Order&rsquo;s history and people. From
          the books brings the old Pythian histories back one chapter at a time, in their own words. Plain English
          retells each chapter for a modern reader.
        </p>
      </PageHead>
      <section className="wrap" style={{ paddingTop: "2rem" }}>
        <PostList posts={posts} filters={SERIES_FILTERS} />
      </section>
    </main>
  );
}
