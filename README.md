<div align="center">
  <a href="https://mounirdhahri.github.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="src/assets/logo-white.png">
      <img src="src/assets/logo-black.png" alt="Mounir Dhahri" height="72">
    </picture>
  </a>
  <br><br>
  <p>I'm from Tunisia, living in Berlin, and I'm a Staff Engineer at <a href="https://www.artsy.net">Artsy</a>.<br>
  This is my personal site and blog, where I write about software engineering and building with AI agents.</p>
  <p>
    <a href="https://mounirdhahri.github.io"><b>Visit the site</b></a> ·
    <a href="https://mounirdhahri.github.io/blog">Blog</a> ·
    <a href="https://mounirdhahri.github.io/projects">Projects</a> ·
    <a href="https://mounirdhahri.github.io/uses">Uses</a> ·
    <a href="https://mounirdhahri.github.io/rss.xml">RSS</a>
  </p>
</div>

---

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), starting from the [Astro Micro](https://github.com/trevortylerlee/astro-micro) theme. Hosted on GitHub Pages.

## Run it locally

You need [Bun](https://bun.sh) and Node 24.

```sh
bun install
bun run dev
```

Then open http://localhost:4321.

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the site and reloads as you edit |
| `bun run build` | Checks types, then builds to `dist/` |
| `bun run preview` | Serves the finished build |

## Write a post

Create `src/content/blog/my-post/index.md`. The folder name becomes the address, here `/blog/my-post/`. Put images in the same folder and link them as `./image.png`.

```md
---
title: "Post title"
description: "One sentence for listings, RSS and search results."
date: 2026-10-25
tags: ["astro"]
---
```

These fields are optional:

| Field | What it does |
| --- | --- |
| `draft: true` | Leaves the post out of the site |
| `series: "Name"` | Links posts that share the same series name |
| `crosspost` | Shows where the post was first published, and points search engines there |

A crosspost needs a name and a link:

```md
crosspost:
  name: "Artsy Engineering"
  url: "https://artsy.github.io/blog/2026/01/09/artsy-mobile-2025-wrapped/"
```

For a callout, start a quote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`, the same as on GitHub:

```md
> [!NOTE]
> Useful background for the reader.
```

Before publishing, follow the privacy check in [AGENTS.md](AGENTS.md#privacy-check-before-publishing).

## Deploy

Every push to `gh-pages` builds the site and publishes it through [deploy.yml](.github/workflows/deploy.yml). In the repo settings, set Pages → Source to "GitHub Actions".
