import Link from "next/link";
import { LODGE, LINKS, asset } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))",
            gap: "2.5rem",
            alignItems: "start",
          }}
        >
          <div>
            <p style={{ margin: 0, fontFamily: "var(--font-display)", color: "#fff", fontSize: "1.35rem", lineHeight: 1.2 }}>
              {LODGE.longName}
            </p>
            <p style={{ marginTop: "0.9rem", fontSize: "0.95rem" }}>
              {LODGE.town}. We meet on {LODGE.meets}. {LODGE.meetTime}.
            </p>
            <p style={{ fontSize: "0.95rem" }}>
              <a href={`mailto:${LODGE.email}`}>{LODGE.email}</a>
            </p>
            <p style={{ fontSize: "0.95rem" }}>
              <Link href="/join/">How to Join</Link> · <Link href="/calendar/">Calendar</Link>
            </p>
          </div>

          <div>
            <span className="rubric">The Order</span>
            <p style={{ marginTop: "0.9rem", fontSize: "0.95rem" }}>
              We are a lodge of the <a href={LINKS.supreme}>Supreme Lodge, Knights of Pythias</a>, the
              Order&rsquo;s international body.
            </p>
            <p style={{ fontSize: "0.85rem" }}>
              In Nevada we belong to the <a href={LINKS.nevada}>Grand Lodge of Nevada</a>.
            </p>
          </div>

          <div>
            <span className="rubric">Read and follow</span>
            <ul style={{ listStyle: "none", padding: 0, margin: "0.9rem 0 0", fontSize: "0.95rem", lineHeight: 2 }}>
              <li><Link href="/blog/">The Blog</Link></li>
              <li><Link href="/library/">The Library</Link></li>
              <li><Link href="/photos/">Photos and Video</Link></li>
              <li><Link href="/media/">Pythian Media</Link></li>
              <li><a href={asset("/feed.xml")}>RSS Feed</a></li>
              {LODGE.facebook && <li><a href={LODGE.facebook}>Facebook</a></li>}
            </ul>
          </div>
        </div>

        <p
          style={{
            fontSize: "0.85rem",
            margin: "2.5rem 0 0",
            paddingTop: "1.25rem",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <span>{LODGE.longName} · {LODGE.town}</span>
          <span>Friendship · Charity · Benevolence</span>
        </p>
      </div>
    </footer>
  );
}
