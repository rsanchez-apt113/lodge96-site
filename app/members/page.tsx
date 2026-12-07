import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Charities from "@/components/Charities";
import officers from "@/content/data/officers.json";
import { asset, LODGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our lodge and officers",
  description:
    "Clark County Lodge No. 96, Knights of Pythias, in Boulder City, Nevada: our current officers and every Past Chancellor Commander since 1996.",
};

type Officer = { office: string; name: string };
type PCC = { year: number; name: string };

export default function MembersPage() {
  const current = (officers.currentOfficers ?? []) as Officer[];
  const past = ((officers as Record<string, unknown>).pastChancellorCommanders ?? []) as PCC[];

  return (
    <main>
      <PageHead eyebrow="Our lodge" title={<>Clark County <span style={{ color: "var(--ink-faint)" }}>Lodge No. 96</span></>} />

      <section className="wrap" style={{ paddingTop: "2.5rem" }}>
        <div className="stack-sm" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)", gap: "clamp(2rem, 5vw, 4rem)", alignItems: "start" }}>
          <div className="prose">
            <p style={{ fontSize: "1.15rem" }}>
              We meet in Boulder City, Nevada, a town the federal government built in 1931 to house the men who built
              Hoover Dam.
            </p>
            <p>
              The lodge was re-formed in 1996 and is the only Pythian lodge in southern Nevada. We meet on {LODGE.meets}.
              {" "}{LODGE.meetTime}.
            </p>
            <p>
              <Link href="/join/">Ask about joining</Link> · <Link href="/calendar/">See the calendar</Link>
            </p>
          </div>
          <figure style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/img/site/home-lodge-photo-1.jpg")}
              alt="The Clark County Lodge No. 96 sign in Boulder City"
              style={{ width: "100%", height: "auto" }}
            />
          </figure>
        </div>
      </section>

      <section className="wrap" id="charity" style={{ paddingTop: "3rem" }}>
        <Charities />
      </section>

      <section className="wrap" style={{ paddingTop: "3rem" }}>
        <div className="ornament"><span>✦</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))", gap: "clamp(2rem, 5vw, 4rem)", alignItems: "start" }}>
          <div>
            <span className="rubric rubric-red">Current officers</span>
            <h2 style={{ fontSize: "2.1rem", marginTop: "0.5rem" }}>Who sits in the chairs</h2>
            <div style={{ marginTop: "1.5rem" }}>
              {current.map((o, i) => (
                <div key={`${o.office}-${i}`} style={{ display: "flex", justifyContent: "space-between", gap: "1rem", padding: "0.65rem 0", borderTop: "1px solid var(--rule-soft)" }}>
                  <span className="rubric" style={{ display: "inline" }}>{o.office}</span>
                  <span style={{ textAlign: "right" }}>{o.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="rubric rubric-red">Past Chancellor Commanders</span>
            <h2 style={{ fontSize: "2.1rem", marginTop: "0.5rem" }}>Since 1996</h2>
            <div style={{ marginTop: "1.5rem", columns: "2", columnGap: "2rem", fontSize: "0.95rem", lineHeight: 1.9 }}>
              {past.map((p) => (
                <div key={`${p.year}-${p.name}`} style={{ breakInside: "avoid" }}>
                  <span style={{ color: "var(--red)", fontFamily: "var(--font-display)", marginRight: "0.6rem" }}>{p.year}</span>
                  <span style={{ color: "var(--ink-soft)" }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
