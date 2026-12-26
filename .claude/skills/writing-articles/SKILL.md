---
name: writing-articles
description: Write a blog post for this site with the author, from first idea to a local draft ready to publish. Use when the user wants to write, draft, outline, continue or restructure an article or blog post, turn a project or pull requests into a post, or add a part to a series. For copying in a post already published elsewhere, follow the crosspost rules in AGENTS.md instead.
---

# Writing articles

The article is the author's: their experience, opinions and numbers. Help them get it out and organize it. Never invent an anecdote, a number, a quote or an opinion. Where something is missing, ask, or leave `TODO(author): …` in the draft.

`AGENTS.md` holds the rules for files, front matter, callouts, crossposts and privacy. Read it first.

## 1. Collect the material

Ask for what the request doesn't already answer, a few questions at a time:

- What happened, and why did it matter to you?
- What was it like before? What pushed you to change it?
- What did you try, in order? What failed or got reverted?
- What changed in the end, and how do you know? Which numbers can be public?
- What would you tell someone starting the same thing tomorrow?
- Which pull requests, screenshots or charts back this up?

Read the linked pull requests before writing about them. If they disagree with the author's memory, say so.

Then read the two published posts closest to the topic in `src/content/blog/`, for voice and to avoid repeating them.

## 2. Agree on an outline

Send the title, a one-sentence takeaway and the section headings, and wait for a yes before drafting. The usual shape, to adapt rather than fill in:

1. **Where we started:** the situation and the problem, in plain terms.
2. **What was wrong:** how the cause was found.
3. **What we changed:** one idea per section, each linked to its public pull request. Use a table when there are many small changes.
4. **What didn't work:** dropped ideas, reverts, tradeoffs. Always include it.
5. **Results:** before and after, with how and when they were measured.
6. **What I learned, and what's next.**

A yearly recap or a list of lessons can use themed sections instead.

## 3. Draft

Write to `src/content/blog/<slug>/index.md` on a new local branch from `gh-pages`, and don't push it. Leave out `draft: true`: it hides the post from the local preview and the build too.

If AI helped with the writing, open with the note the other posts use:

```md
> **Author's note:** This article reflects my own experiences and opinions. AI helped me edit and organize the writing.
```

Voice:

- First person, plain and conversational, as if explaining it to a colleague. Use "I" for the author's own decisions and "we" for the team's work.
- Short paragraphs. A very short sentence now and then is part of the style: "And oh boy.", "As simple as that."
- Keep the author's phrases, even the informal ones. Fix grammar, not personality.
- Say what happened, then what it means. Explain a term the first time it appears.
- Be honest about doubt, luck and failure. Credit teammates without naming them.
- No em dashes, hype, "it's not X, it's Y", or closing lines that restate the section.

Evidence:

- Link each claim about a change to its public pull request, on the words that describe it.
- Give a number its unit, time range and source. Don't round in the story's favour.
- Use an image when it shows something words can't, such as a before and after. Alt text says what the image shows, including its key numbers.
- Use callouts sparingly: `[!WARNING]` for a tradeoff the reader could trip over, `[!NOTE]` for useful background.

Length follows the material. Past posts run from 1,500 to 2,500 words, and longer is fine. Cut sections that drag, not detail that helps.

For a part in a series, give every part the same `series` value and link to the earlier posts on this site.

## 4. Edit

Read the draft once for each question:

1. Does the opening say what the reader will get?
2. Could any paragraph go without being missed?
3. Is every fact from the author or a linked source?
4. Does any sentence sound like nobody would say it aloud?

On text the author wrote, suggest edits as a list instead of applying them.

## 5. Check and hand over

1. Run `bun run dev`. Show the post at `http://localhost:4321/blog/<slug>/`, and look at it in light and dark, and at phone width.
2. Run `bun run build` and open every link.
3. Run the privacy check in `AGENTS.md` on the text and every image. Report the findings; the author decides on each one.
4. List the open `TODO(author)` items, and any description or alt text you wrote, for approval.

Commit, push or open a pull request only when the author says to publish. Set `date` to the publication day first. Merging into `gh-pages` puts the post live.
