import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { getUpcoming, formatEventDate, formatTime } from "@/lib/events";
import { asset, LODGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Calendar",
  description: "Meeting nights and public events for Clark County Lodge No. 96, Knights of Pythias, in Boulder City, Nevada.",
};

export default function CalendarPage() {
  const upcoming = getUpcoming();
  return (
    <main>
      <PageHead eyebrow="Calendar" title="Where to find us">
        <p style={{ fontSize: "1.1rem" }}>
          The lodge meets on {LODGE.meets}. Lodge meetings are for members. Events marked <strong style={{ color: "var(--red)" }}>open</strong>{" "}
          are public, and you do not need an invitation to walk up and talk to us at one. Events marked <strong>community</strong> are run by our neighbors in Boulder City and
          listed here because we think you would enjoy them.
        </p>
        <p>
          <a href={asset("/calendar.ics")}>Add the lodge calendar to your phone</a>
        </p>
      </PageHead>

      <section className="wrap" style={{ paddingTop: "2rem" }}>
        {upcoming.map((e, i) => {
          const d = formatEventDate(e.date);
          return (
            <div
              key={`${e.date}-${i}`}
              style={{ display: "grid", gridTemplateColumns: "4.5rem minmax(0, 1fr) auto", gap: "clamp(1rem, 3vw, 2rem)", padding: "1.4rem 0", borderTop: "1px solid var(--rule-soft)", alignItems: "baseline" }}
            >
              <div style={{ textAlign: "center" }}>
                <div className="rubric" style={{ color: "var(--red)" }}>{d.month}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", lineHeight: 1 }}>{d.day}</div>
              </div>
              <div>
                <h2 style={{ fontSize: "1.35rem" }}>{e.title}</h2>
                <div style={{ fontSize: "0.95rem", color: "var(--ink-faint)", marginTop: "0.3rem" }}>
                  {d.weekday}
                  {e.startTime ? ` · ${formatTime(e.startTime)}` : ""}
                  {e.location ? ` · ${e.location}` : ""}
                </div>
                {e.times && (
                  <div style={{ fontSize: "0.95rem", marginTop: "0.2rem" }}>{e.times}.</div>
                )}
                {e.url && (
                  <div style={{ fontSize: "0.95rem", marginTop: "0.2rem" }}>
                    <a href={e.url} target="_blank" rel="noopener noreferrer">Tickets and details</a>
                  </div>
                )}
                {e.regular && (
                  <div style={{ fontSize: "0.85rem", color: "var(--ink-faint)", fontStyle: "italic" }}>
                    Regular meeting night. Confirm with the Secretary before you travel.
                  </div>
                )}
              </div>
              <span className="rubric" style={{ whiteSpace: "nowrap", color: e.public && !e.community ? "var(--red)" : "var(--ink-faint)" }}>
                {e.community ? "Community" : e.public ? "Open" : "Members"}
              </span>
            </div>
          );
        })}
        <p style={{ marginTop: "2.5rem" }}>
          Visiting Knight or curious about joining? <Link href="/join/">Here is how to reach us.</Link>
        </p>
      </section>
    </main>
  );
}
