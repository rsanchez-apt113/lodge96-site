# Content engine: how the weekly run works

This file is the instruction sheet for the scheduled Claude run that keeps the
blog going. A person can follow it too.

## The rhythm

| Day | Series (`series:`) | What |
|---|---|---|
| Monday | `originals` | A new article on Pythian history, famous Knights, buildings, Nevada lodges or lodge news |
| Wednesday | `webb-1910` (later `carnahan-1888` and so on) | The next chapter of the current book, original wording, scan errors fixed |
| Friday | `plain-english` | A modern retelling of the chapter published the Wednesday before |

## One run, start to finish

1. Read `content/posts/` to see what exists and what is already scheduled. Read
   `lib/library.ts` for the book order and `books/<slug>.txt` for the book text.
2. Write the Monday original. Research it, link every source at the bottom in a
   `**Sources:**` line, and put anything that could not be verified on the fact
   checklist in the History Page & Blog Drafts doc instead of in the post.
3. Take the next chapter from the current book file. Fix scan errors from context,
   keep the author's wording, and format headings and paragraphs as markdown.
4. Write the plain-English companion for that chapter: shorter, with headings, and
   a note wherever historians have since revised the 1910 view.
5. Save all three as markdown files in `content/posts/`, dated for the coming
   Monday, Wednesday and Friday, and push to `main`. The site rebuilds in a couple
   of minutes. Each post sits on the unlisted `/review/` page until its date, and
   the daily rebuild puts it live on that morning.
6. Prepare a Facebook caption for each post and queue it in Buffer for its date.
7. Send a short summary listing the three posts and anything that needs a human.

## Post file format

File name is the URL slug: `content/posts/the-mysteries-of-isis.md` becomes
`/blog/the-mysteries-of-isis/`.

```yaml
---
title: "The Mysteries of Isis"
date: 2026-12-16          # goes live this morning, Pacific time
author: "Hugh Goold Webb"  # book chapters: the book's author. Originals: "Clark County Lodge No. 96"
series: "webb-1910"        # originals | webb-1910 | plain-english | <book slug>
book: "webb-1910"          # book chapters and plain-English companions only
part: 7                    # chapter order within the book (book chapters only)
pair: "the-mysteries-of-isis-in-plain-english"  # link a chapter and its companion, both ways
topic: "Legend"            # originals only, optional
excerpt: "One sentence for lists, feeds and share cards."
image: "/img/pd/isis-and-horus-faience.jpg"  # REQUIRED on every post, see below
draft: true                # optional: holds the post back even after its date
---
```

## Every post gets an image

No post is ever published without `image:`. The blog list looks broken without one.

- Use only public-domain or CC0 images: Wikimedia Commons (check the file's license
  says Public domain or CC0), the Met Open Access, the Library of Congress or old
  book scans on archive.org. Never CC BY-SA, never stock photos, never AI images.
- First look for something that fits the subject: a statue, artifact, engraving,
  building or old photo of the people or place in the post. Check `public/img/pd/`
  first in case one is already there.
- If nothing accurate turns up, use a fitting public-domain stand-in rather than
  nothing: classical statues, temples and old architecture, Pythian brethren in old
  photos, mountains or landscapes.
- Save it to `public/img/pd/<short-name>.jpg`, about 1400px on the long side.
- A plain-English companion may reuse its chapter's image.

## Guardrails

- Nothing about Lodge #96 itself, its members or its events is invented. Those posts
  wait for facts from the lodge.
- Every original links its sources.
- Book chapters are labeled as historical texts (the page does this automatically
  from `series` and `book`). Views in them belong to their authors and their era.
- Do not write about the Supreme Lodge's 1869 refusal to charter a Black lodge or the split that followed. The lodge has decided to leave that out for now. If a Webb chapter touches it, publish the chapter as written but do not draw attention to it in the plain-English version or in captions.
- Posts go live automatically on their date. Anything that needs a human decision
  gets `draft: true` and a line in the summary.
- House style: no Oxford commas, almost no em dashes, real sentences rather than
  clipped fragments, and no padded lists.

## Pythian news

Every weekly run also searches the web for Knights of Pythias news from anywhere in
the world: Grand Lodge and lodge websites, local newspapers, the Supreme Lodge,
Pythian Sisters and public Facebook pages. Each new item goes in `news/inbox.md`
under "New" in the format given there. Skip anything already listed, obituaries of
private people and anything older than three months.

On the **first Monday of each month**, the Monday slot is the news roundup instead of
an original: `series: "news"`, title "Pythian News: <Month Year>", one short
paragraph per item in plain sentences with a link to the source, grouped loosely by
place. Summarize in your own words and never copy an article. Then move those items
under "Used" with the post's slug. When an item names a lodge with a Facebook page,
put the page in the run summary so the lodge's post can tag them. If there are fewer
than three items, skip the roundup that month and write an original instead.

The 1869 rule above applies here too.

## Charities

`content/data/charities.json` lists the causes the lodge supports, as
`{ "name", "url", "note", "logo" }` (logo optional, saved in `public/img/charities/`). The site shows them on the Our lodge page and links them
from the home page. Only the lodge adds entries. Never add one from research.
Originals may write about these causes and link to them once they are listed.

## Other regular jobs

- **Calendar:** edit `content/data/events.json`. Events run by others get `"community": true` until the lodge confirms it is taking part. Monthly meetings on the second
  Thursday fill in automatically for any month that has none listed.
- **Directory:** refresh `lib/directory.ts` from the Supreme Lodge listings once a
  month and update `READ_ON`.
- **Officers:** edit `content/data/officers.json` after each election.

## Podcast summaries (Media)

`content/podcast/<show>/<slug>.md` gives each episode of a Pythian show its own page at `/media/<show>/<slug>/`, with the video
embedded, a credit box linking back to the makers, and our summary with time-stamped links. Shows are listed in `lib/podcast.ts`.
Summaries are written on Rob's machine from local WhisperX transcripts (kept in `Desktop\Knights of Pythias\knight-life`, never in
this public repo), following `knight-life\SUMMARY-BRIEF.md`. The weekly task does not write summaries. It only checks
https://www.youtube.com/@TheKnightLifePodcast/videos and, if an episode is newer than the newest file in
`content/podcast/knight-life/`, adds a line to `news/inbox.md`: `NEW KNIGHT LIFE EPISODE: <title> <url>`.

Other shows summarized the same way (Dec 2026): `cardozo-lodge`, `historical-light`, `points-of-light` and
`tacoma-talks`. Their transcripts live in `Desktop\Knights of Pythias\media-transcripts`, never in this repo. Single
items (one video, podcast episode, article, archive or building) are files in `content/media/<slug>.md` and open at
`/media/more/<slug>/` with the video or audio embedded, our summary and a button to the original. Every card on the
Media page opens a page here first, never an outside site. Write the summary from the transcript or the source itself. Leave out AI-narrated videos, conspiracy
shows and ghost hunts.
