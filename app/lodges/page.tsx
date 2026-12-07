import type { Metadata } from "next";
import Directory from "@/components/Directory";
import PageHead from "@/components/PageHead";
import { getLodges, formatLastSeen } from "@/lib/lodges";
import { LODGES, GRAND_DOMAINS, READ_ON } from "@/lib/directory";
import { LODGE, LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find a Pythian lodge",
  description:
    "A searchable directory and map of Knights of Pythias lodges and Grand Lodges in the United States, Canada, Italy and the Philippines, from the Supreme Lodge's own listings.",
};

const KIND: Record<string, string> = {
  "grand-lodge": "Grand Lodge",
  lodge: "Lodge",
  sisters: "Pythian Sisters",
  supreme: "Supreme Lodge",
};

export default function LodgesPage() {
  const checked = getLodges();
  const subject = encodeURIComponent("Lodge directory correction");

  return (
    <main>
      <PageHead eyebrow="Directory" title="Find a Pythian lodge">
        <p style={{ fontSize: "1.1rem" }}>
          {LODGES.length} local lodges in {GRAND_DOMAINS} Grand Domains, from the Supreme Lodge&rsquo;s public listings.
          Tap a state to see its lodges, or search by name, number or city.
        </p>
      </PageHead>

      <section className="wrap" style={{ paddingTop: "2rem" }}>
        <Directory />
        <p style={{ fontSize: "0.85rem", color: "var(--ink-faint)", maxWidth: "46rem", marginTop: "1rem" }}>
          Source: the <a href="https://www.pythias.org/local-websites">Supreme Lodge&rsquo;s Grand Domain and lodge listings</a>,
          read {READ_ON} and refreshed monthly. Many lodges are listed without a city, so lodges are placed by Grand
          Domain. In Nevada, see also the <a href={LINKS.nevada}>Grand Lodge of Nevada</a>.
        </p>
      </section>

      {checked.length > 0 && (
        <section className="wrap" style={{ paddingTop: "3.5rem" }}>
          <span className="rubric rubric-red">Checked by hand</span>
          <h2 style={{ fontSize: "2rem", marginTop: "0.5rem" }}>Lodges we have seen active lately</h2>
          <p style={{ color: "var(--ink-soft)", maxWidth: "40rem" }}>
            These bodies have a working website with recent dated activity on it, which we looked at ourselves.
          </p>
          <ul className="dir-list" style={{ marginTop: "1.25rem" }}>
            {checked.map((l) => (
              <li key={l.url + l.name}>
                <span>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{l.name}</a>{" "}
                  <small style={{ color: "var(--ink-faint)" }}>{KIND[l.kind] ?? l.kind}{l.city ? ` · ${l.city}` : ""}</small>
                </span>
                <span style={{ color: "var(--ink-faint)", fontSize: "0.85rem" }}>
                  {l.lastSeen ? `Seen active ${formatLastSeen(l.lastSeen)}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap" style={{ paddingTop: "3rem" }}>
        <div style={{ border: "1px solid var(--rule)", borderTop: "3px solid var(--blue)", padding: "clamp(1.5rem, 4vw, 2.5rem)", background: "var(--paper-deep)", maxWidth: "46rem" }}>
          <span className="rubric rubric-blue">Sir Knights</span>
          <h2 style={{ fontSize: "1.9rem", marginTop: "0.75rem" }}>Is your lodge missing or listed wrong?</h2>
          <p style={{ color: "var(--ink-soft)" }}>
            Tell us and we will fix it. Send the lodge name and number, where and when it meets, and its website or
            Facebook page if it has one. There is no cost and nothing to join. We just want the Order to be findable.
          </p>
          <a className="btn red" href={`mailto:${LODGE.secretary.email}?subject=${subject}`}>Email a correction</a>
        </div>
      </section>
    </main>
  );
}
