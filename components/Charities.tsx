import charities from "@/content/data/charities.json";

type Charity = { name: string; url?: string; note?: string };

/** The causes the lodge supports. Renders nothing until content/data/charities.json has entries. */
export default function Charities({ heading = true }: { heading?: boolean }) {
  const list = charities as Charity[];
  if (!list.length) return null;
  return (
    <div>
      {heading && (
        <>
          <span className="rubric rubric-red">Charity</span>
          <h2 style={{ fontSize: "2.1rem", marginTop: "0.5rem" }}>Causes we support</h2>
        </>
      )}
      <div style={{ marginTop: "1.25rem" }}>
        {list.map((c) => (
          <div key={c.name} style={{ padding: "1rem 0", borderTop: "1px solid var(--rule-soft)" }}>
            <h3 style={{ fontSize: "1.35rem" }}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
              ) : (
                c.name
              )}
            </h3>
            {c.note && <p style={{ margin: "0.35rem 0 0", color: "var(--ink-soft)" }}>{c.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
