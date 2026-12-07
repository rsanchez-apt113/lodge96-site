import fs from "node:fs";
import path from "node:path";

/**
 * The directory of the living Order.
 *
 * The Supreme Lodge's own list is stale and partly misrouted. Nobody maintains
 * a working one. So we do — which is, quietly, the most useful thing a small
 * lodge can do for the rest of them.
 *
 * Rule: nothing goes in here that hasn't been checked. A dead link discredits
 * the whole page.
 */

export type Lodge = {
  name: string;
  jurisdiction: string;
  kind: "lodge" | "grand-lodge" | "sisters" | "supreme";
  city?: string;
  url: string;
  status: "active" | "listed";
  lastSeen?: string; // YYYY-MM
  note?: string;
};

const FILE = path.join(process.cwd(), "content", "data", "lodges.json");

export function getLodges(): Lodge[] {
  if (!fs.existsSync(FILE)) return [];
  const lodges = JSON.parse(fs.readFileSync(FILE, "utf8")) as Lodge[];
  return lodges.sort(
    (a, b) =>
      a.jurisdiction.localeCompare(b.jurisdiction) ||
      a.name.localeCompare(b.name),
  );
}

/** Group by jurisdiction, preserving sort order. */
export function byJurisdiction(lodges: Lodge[]): [string, Lodge[]][] {
  const map = new Map<string, Lodge[]>();
  for (const l of lodges) {
    const list = map.get(l.jurisdiction) ?? [];
    list.push(l);
    map.set(l.jurisdiction, list);
  }
  return [...map.entries()];
}

export function formatLastSeen(ym?: string): string {
  if (!ym) return "";
  const [y, m] = ym.split("-").map(Number);
  const month = new Date(y, (m ?? 1) - 1, 1).toLocaleDateString("en-US", {
    month: "long",
  });
  return `${month} ${y}`;
}
