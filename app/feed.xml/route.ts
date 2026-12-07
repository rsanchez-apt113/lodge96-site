import { getPosts, SERIES } from "@/lib/content";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .slice(0, 50)
    .map((p) => {
      const url = absolute(`/blog/${p.slug}/`);
      return `<item>
<title>${esc(p.title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${new Date(`${p.date}T15:00:00Z`).toUTCString()}</pubDate>
<category>${esc(SERIES[p.series]?.label ?? p.series)}</category>
${p.excerpt ? `<description>${esc(p.excerpt)}</description>` : ""}
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Knights of Pythias · Clark County Lodge No. 96</title>
<link>${absolute("/")}</link>
<description>Pythian history from Boulder City, Nevada: originals, the Order's old books and plain-English retellings.</description>
<language>en-us</language>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
