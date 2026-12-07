import { getEvents, toICS } from "@/lib/events";

export const dynamic = "force-static";

export function GET() {
  return new Response(toICS(getEvents()), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
