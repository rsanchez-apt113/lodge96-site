import Link from "next/link";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/content";
import { toCard } from "@/lib/cards";
import { getUpcoming, formatEventDate, formatTime } from "@/lib/events";
import { LODGE, LINKS } from "@/lib/site";
import { LODGES, GRAND_DOMAINS } from "@/lib/directory";
import charities from "@/content/data/charities.json";

export default function Home() {
  const latest = getPosts().slice(0, 4).map(toCard);
  const upcoming = getUpcoming(3);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div className="fcb" aria-label="Friendship, Charity, Benevolence">
            <div className="f"><b>F</b><span>Friendship</span></div>
            <div className="c"><b>C</b><span>Charity</span></div>
            <div className="b"><b>B</b><span>Benevolence</span></div>
          </div>
          <h1>Knights of Pythias in Boulder City, Nevada</h1>
          <p className="lede">
            A brotherhood founded in 1864 on one idea: a friend is someone who will stand in your place when it counts.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link className="btn" href="/join/">Become a Knight</Link>
            <Link className="btn ghost" href="/history/">Read our history</Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="meet">
          <span className="rubric rubric-red">Next meeting</span>
          <b>
            {upcoming.find((e) => /meeting/i.test(e.title))
              ? formatEventDate(upcoming.find((e) => /meeting/i.test(e.title))!.date).full
              : "The second Thursday of every month"}
          </b>
          <span>
            {LODGE.meetTime}. {LODGE.address}. Visiting Knights are always welcome; call ahead and we will look for you.
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
            gap: "2rem",
            marginTop: "3rem",
          }}
        >
          <div>
            <h2 style={{ fontSize: "1.8rem" }}>Who we are</h2>
            <p style={{ marginTop: "0.6rem" }}>
              Clark County Lodge #96 is a local lodge of the Order of Knights of Pythias, founded in Washington in 1864.
              We are the only Pythian lodge in southern Nevada, and we belong to the{" "}
              <a href={LINKS.supreme}>Supreme Lodge</a>.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: "1.8rem" }}>What we do</h2>
            <ul style={{ marginTop: "0.6rem", paddingLeft: "1.1rem" }}>
              <li>Support veterans, children and local causes</li>
              <li>Host community events and fundraisers in Boulder City</li>
              <li>Keep a brotherhood of men who look out for one another</li>
              <li>Keep 160 years of Pythian history alive, in public, on this site</li>
            </ul>
            {(charities as unknown[]).length > 0 && (
              <p><Link href="/members/#charity">The causes we support</Link></p>
            )}
          </div>
          <div>
            <h2 style={{ fontSize: "1.8rem" }}>Traveling?</h2>
            <p style={{ marginTop: "0.6rem" }}>
              The Supreme Lodge lists {LODGES.length} local lodges in {GRAND_DOMAINS} Grand Domains across the United
              States, Canada, Italy and the Philippines.
            </p>
            <p><Link href="/lodges/">Find a lodge near you</Link></p>
          </div>
        </div>
      </div>

      <section className="wrap" style={{ paddingTop: "4rem" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <span className="rubric rubric-red">The lodge blog</span>
            <h2 style={{ fontSize: "2.3rem", marginTop: "0.5rem" }}>New every week</h2>
          </div>
          <Link href="/blog/">All posts</Link>
        </div>
        <p style={{ color: "var(--ink-soft)", maxWidth: "40rem" }}>
          Original articles on Monday. On Wednesday, the next chapter of an old Pythian book in its own words. On
          Friday, the same chapter retold in plain English.
        </p>
        <PostList posts={latest} />
      </section>

      <section className="wrap" style={{ paddingTop: "4rem" }}>
        <div className="ornament"><span>✦</span></div>
        <div
          className="stack-sm"
          style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "clamp(2rem, 5vw, 4rem)" }}
        >
          <div>
            <span className="rubric rubric-red">The calendar</span>
            <h2 style={{ fontSize: "2.3rem", marginTop: "0.5rem" }}>We meet on the second Thursday.</h2>
            <p style={{ color: "var(--ink-soft)", marginTop: "1rem" }}>
              Lodge meetings are for members. We are out in Boulder City through the year at the Wine Walk, the Spring
              Jamboree and our barbecue, and anyone is welcome to find us there and ask what this is.
            </p>
            <Link href="/calendar/">The full calendar</Link>
          </div>
          <div>
            {upcoming.map((e) => {
              const d = formatEventDate(e.date);
              return (
                <div
                  key={`${e.date}-${e.title}`}
                  style={{ display: "grid", gridTemplateColumns: "3.5rem 1fr", gap: "1.25rem", padding: "1.1rem 0", borderTop: "1px solid var(--rule-soft)" }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div className="rubric" style={{ color: "var(--red)", letterSpacing: "0.18em" }}>{d.month}</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.9rem", lineHeight: 1 }}>{d.day}</div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{e.title}</div>
                    <div style={{ fontSize: "0.92rem", color: "var(--ink-faint)" }}>
                      {formatTime(e.startTime)}
                      {e.public ? <span style={{ color: "var(--red)" }}> · Open to all</span> : " · Members"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
