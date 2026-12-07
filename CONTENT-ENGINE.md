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
draft: true                # optional: holds the post back even after its date
---
```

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

## Other regular jobs

- **Calendar:** edit `content/data/events.json`. Monthly meetings on the second
  Thursday fill in automatically for any month that has none listed.
- **Directory:** refresh `lib/directory.ts` from the Supreme Lodge listings once a
  month and update `READ_ON`.
- **Officers:** edit `content/data/officers.json` after each election.
