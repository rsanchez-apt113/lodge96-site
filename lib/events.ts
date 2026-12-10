import fs from "node:fs";
import path from "node:path";
import { LODGE } from "./site";
import { today } from "./content";

/**
 * The single source of truth for lodge events is content/data/events.json.
 * Monthly meetings fall on the second Thursday. For any month in the next year
 * that has no meeting listed, one is added automatically so the calendar never
 * goes empty. Those carry `regular: true` and say so on the page.
 */

export type LodgeEvent = {
  title: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:MM, 24h
  endTime?: string;
  location?: string;
  description?: string;
  public: boolean; // can a stranger walk in?
  community?: boolean; // run by someone else, and the lodge has not said it will be there
  url?: string; // tickets or details
  regular?: boolean; // generated from the standing schedule
  times?: string; // a one-line schedule when the night differs from the usual, e.g. "Meeting at 6:00, dinner afterwards at 7:00"
};

const FILE = path.join(process.cwd(), "content", "data", "events.json");

/** Squarespace left HTML entities and smart-quote debris in the copy. */
function clean(s?: string): string | undefined {
  if (!s) return undefined;
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function secondThursday(year: number, month: number): string {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 Sun
  const day = 1 + ((4 - first + 7) % 7) + 7;
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function listed(): LodgeEvent[] {
  if (!fs.existsSync(FILE)) return [];
  return (JSON.parse(fs.readFileSync(FILE, "utf8")) as LodgeEvent[]).map((e) => ({
    ...e,
    description: clean(e.description),
    location: clean(e.location),
  }));
}

export function getEvents(): LodgeEvent[] {
  const events = listed();
  const isMeeting = (e: LodgeEvent) => /monthly meeting/i.test(e.title);
  const [y, m] = today().split("-").map(Number);
  for (let i = 0; i < 12; i++) {
    const year = y + Math.floor((m - 1 + i) / 12);
    const month = (m - 1 + i) % 12;
    const ym = `${year}-${String(month + 1).padStart(2, "0")}`;
    if (events.some((e) => isMeeting(e) && e.date.startsWith(ym))) continue;
    const monthName = new Date(Date.UTC(year, month, 15)).toLocaleDateString("en-US", {
      month: "long",
      timeZone: "UTC",
    });
    events.push({
      title: `Knights of Pythias ${monthName} Monthly Meeting`,
      date: secondThursday(year, month),
      startTime: "19:00",
      endTime: "20:00",
      location: `Knights of Pythias Lodge, ${LODGE.address}`,
      public: false,
      regular: true,
    });
  }
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export function getUpcoming(limit?: number): LodgeEvent[] {
  const t = today();
  const upcoming = getEvents().filter((e) => e.date >= t);
  return limit ? upcoming.slice(0, limit) : upcoming;
}

export function formatEventDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: d.getDate(),
    weekday: d.toLocaleDateString("en-US", { weekday: "long" }),
    full: d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

export function formatTime(t?: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")}${period}` : `${hour}${period}`;
}

/** An RFC 5545 feed so members can subscribe once and stop guessing. */
export function toICS(events: LodgeEvent[]): string {
  const stamp = "20260101T000000Z";
  const esc = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

  const vevents = events.map((e) => {
    const start = `${e.date.replace(/-/g, "")}T${(e.startTime ?? "19:00").replace(":", "")}00`;
    const end = `${e.date.replace(/-/g, "")}T${(e.endTime ?? "21:00").replace(":", "")}00`;
    return [
      "BEGIN:VEVENT",
      `UID:ccl96-${e.date}-${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@knightsofpythias-ccl96.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=America/Los_Angeles:${start}`,
      `DTEND;TZID=America/Los_Angeles:${end}`,
      `SUMMARY:${esc(e.title)}`,
      e.location ? `LOCATION:${esc(e.location)}` : "",
      e.description ? `DESCRIPTION:${esc(e.description)}` : "",
      "END:VEVENT",
    ]
      .filter(Boolean)
      .join("\r\n");
  });

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Clark County Lodge No. 96//Knights of Pythias//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Knights of Pythias No. 96",
    ...vevents,
    "END:VCALENDAR",
  ].join("\r\n");
}
