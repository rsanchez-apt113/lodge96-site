import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Plate from "@/components/Plate";
import { LODGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Become a Knight",
  description:
    "How to join Clark County Lodge No. 96, Knights of Pythias, in Boulder City, Nevada: what it takes, what it costs, what happens at a meeting and who to call.",
};

const STEPS = [
  {
    title: "Get in touch.",
    body: `Call or email our Secretary. We meet on ${LODGE.meets} in Boulder City, and a Brother will meet you and answer your questions.`,
  },
  {
    title: "Talk it over.",
    body: "We will tell you plainly what membership involves and what it costs, and give you a petition for membership if you want one.",
  },
  {
    title: "Take the three ranks.",
    body: "New members advance through the ranks of Page, Esquire and Knight alongside the lodge.",
  },
];

const FAQ = [
  {
    q: "Do I have to be religious?",
    a: "You have to believe in a Supreme Being. That is the whole requirement. The Order does not ask about your church, creed or denomination, and we will not ask you again.",
  },
  {
    q: "What does it cost?",
    a: "Dues are modest. This is a small lodge in a small town, not a country club. We will tell you the exact figure the first time we speak, before you have committed to anything.",
  },
  {
    q: "What actually happens at a meeting?",
    a: "Fellowship at half past six, which means standing around talking. Lodge opens at seven with minutes, correspondence, bills, the sick and the distressed, and whatever the lodge is working on that month. The ceremonial work is a separate thing, and it is not what most nights are.",
  },
  {
    q: "Is it a secret society?",
    a: "It has secrets, which is a different thing. Our history, our principles, our charities and our names are all public, and you are reading them. The ceremonial work is kept private because a ceremony you have already read cannot happen to you.",
  },
  {
    q: "I don't live anywhere near Boulder City.",
    a: "Write to us anyway, or look up the nearest lodge in our directory. There are Pythian lodges in dozens of states and several countries.",
  },
];

export default function JoinPage() {
  const s = LODGE.secretary;
  return (
    <main>
      <PageHead eyebrow="Membership" title="Become a Knight">
        <p style={{ fontSize: "1.15rem" }}>
          We are a small lodge, and that is the point: there is room, and you would be known by name from the first
          night. Adults of good character from any background, who believe in a Supreme Being, are welcome to ask.
        </p>
      </PageHead>

      <section className="wrap" style={{ paddingTop: "2.5rem" }}>
        <div className="stack-sm" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "clamp(2rem, 6vw, 4.5rem)", alignItems: "start" }}>
          <div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.25rem" }}>
              {STEPS.map((st, i) => (
                <li key={st.title} style={{ display: "grid", gridTemplateColumns: "3rem 1fr", gap: "0.75rem" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", lineHeight: 1, color: "var(--gold-bright)" }}>{i + 1}</span>
                  <div><b>{st.title}</b> {st.body}</div>
                </li>
              ))}
            </ol>

            <div style={{ background: "var(--night)", color: "#fff", padding: "1.5rem", marginTop: "2rem", display: "grid", gap: "0.35rem" }}>
              <b style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.6rem" }}>{s.name}, Secretary</b>
              <span>Phone: <a style={{ color: "var(--candle)" }} href={`tel:${s.tel}`}>{s.phone}</a></span>
              <span>Email: <a style={{ color: "var(--candle)" }} href={`mailto:${LODGE.email}?subject=${encodeURIComponent("Asking about the Knights of Pythias")}`}>{LODGE.email}</a></span>
              <span>{LODGE.address}</span>
              {LODGE.facebook && (
                <span>Facebook: <a style={{ color: "var(--candle)" }} href={LODGE.facebook}>Clark County Lodge No. 96</a></span>
              )}
            </div>
            <Plate
              src="/img/pd/chart-1886.jpg"
              alt="An ornate 1886 Knights of Pythias certificate with painted scenes and statues"
              caption="A Knights of Pythias certificate from 1886, made to hang in a Knight's home."
              credit="Library of Congress"
              href="https://www.loc.gov/item/2003674452/"
            />
          </div>

          <div>
            <span className="rubric rubric-red">Plain answers</span>
            <h2 style={{ fontSize: "2rem", marginTop: "0.5rem" }}>The questions everyone has</h2>
            <div style={{ marginTop: "1.25rem" }}>
              {FAQ.map((item) => (
                <div key={item.q} style={{ padding: "1.25rem 0", borderTop: "1px solid var(--rule-soft)" }}>
                  <h3 style={{ fontSize: "1.3rem" }}>{item.q}</h3>
                  <p style={{ color: "var(--ink-soft)", margin: "0.5rem 0 0" }}>{item.a}</p>
                </div>
              ))}
              <p style={{ marginTop: "1rem" }}>
                <Link href="/lodges/">Find a lodge near you</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
