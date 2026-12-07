"use client";

import { useMemo, useState } from "react";
import { ABROAD, GD, LODGES, NAMES, POS } from "@/lib/directory";

const count: Record<string, number> = {};
LODGES.forEach((l) => (count[l.st] = (count[l.st] ?? 0) + 1));

export default function Directory() {
  const [sel, setSel] = useState<string | null>("NV");
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return LODGES.filter((l) => {
      if (!query && sel && l.st !== sel) return false;
      if (!query) return true;
      return `${l.name} lodge #${l.no} ${l.city} ${NAMES[l.st]} ${l.st}`.toLowerCase().includes(query);
    });
  }, [sel, q]);

  const pick = (code: string | null) => {
    setQ("");
    setSel(sel === code ? null : code);
  };

  const tile = (code: string, chip: boolean) => {
    const active = Boolean(GD[code] || count[code]);
    const cls = [chip ? "dir-chip" : "tile", GD[code] ? "gd" : "", count[code] ? "has" : "", code === "NV" ? "home" : ""]
      .filter(Boolean)
      .join(" ");
    const style = chip ? undefined : { gridColumn: POS[code][0] + 1, gridRow: POS[code][1] + 1 };
    return (
      <button
        key={code}
        type="button"
        className={cls}
        style={style}
        disabled={!active}
        aria-pressed={active ? sel === code && !q : undefined}
        aria-label={`${NAMES[code]}: ${count[code] ?? 0} lodges listed${GD[code] ? ", Grand Domain" : ""}`}
        onClick={() => pick(code)}
      >
        {chip ? (
          `${NAMES[code]}${count[code] ? ` · ${count[code]}` : ""}`
        ) : (
          <>
            <span>{code}</span>
            {count[code] ? <span className="n">{count[code]}</span> : null}
          </>
        )}
      </button>
    );
  };

  const heading = q.trim()
    ? `${rows.length} lodges matching “${q.trim()}”`
    : sel
      ? `${NAMES[sel]}: ${rows.length} ${rows.length === 1 ? "lodge" : "lodges"}`
      : `All ${rows.length} lodges`;

  const gd = sel && !q.trim() && GD[sel] ? GD[sel].split("|") : null;

  return (
    <div style={{ display: "grid", gap: "1.4rem" }}>
      <section className="dir-map" aria-label="Map of Grand Domains">
        <div className="dir-grid">{Object.keys(POS).map((c) => tile(c, false))}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "var(--ink-faint)", marginRight: 4 }}>Outside the United States</span>
          {ABROAD.map((c) => tile(c, true))}
        </div>
        <div className="dir-key">
          <span><i style={{ background: "var(--blue)" }} />Lodges listed (count shown)</span>
          <span><i style={{ background: "var(--paper-deep)", boxShadow: "inset 0 0 0 2px var(--gold-bright)" }} />Grand Domain, no lodges listed</span>
          <span><i style={{ background: "var(--red)", borderRadius: "50%" }} />Clark County Lodge #96</span>
        </div>
      </section>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <input
          className="field"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search lodge name, number, city or state"
          aria-label="Search lodges"
        />
        <button type="button" className="plain-btn" onClick={() => { setQ(""); setSel(null); }}>
          Show all lodges
        </button>
      </div>

      <div aria-live="polite">
        <h2 style={{ fontSize: "1.6rem" }}>{heading}</h2>
        {gd && (
          <p style={{ margin: "0.3rem 0 0", color: "var(--ink-faint)", fontSize: "0.9rem" }}>
            {gd[0]}{" "}
            {gd[1] ? (
              <a href={gd[1]} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue)" }}>
                Website
              </a>
            ) : (
              "(no website listed)"
            )}
          </p>
        )}
      </div>

      <ul className="dir-list">
        {rows.length === 0 ? (
          <li style={{ color: "var(--ink-faint)" }}>
            {sel && !q.trim()
              ? "The Supreme Lodge listing names no local lodges here. Contact the Grand Lodge for meeting places."
              : "No lodges match. Try a city, a state or a lodge number."}
          </li>
        ) : (
          rows.map((l) => (
            <li key={`${l.st}-${l.name}-${l.no}`} className={l.st === "NV" && l.no === "96" ? "home" : undefined}>
              <span style={{ fontWeight: 600 }}>
                {l.name} Lodge <small style={{ fontWeight: 400, color: "var(--ink-faint)" }}>#{l.no}</small>
              </span>
              <span style={{ color: "var(--ink-faint)", fontSize: "0.9rem" }}>
                {l.city ? `${l.city}, ` : ""}
                {NAMES[l.st]}
                {l.url && (
                  <>
                    {" · "}
                    <a href={l.url} target="_blank" rel="noopener noreferrer">Website</a>
                  </>
                )}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
