# Let's Talk Agile

A personal knowledge hub for an agile coach: articles, playbooks, templates and videos, built with [Astro](https://astro.build) and written in Markdown.

## Run it on your computer

You need Node.js (LTS). In a terminal, in this folder:

```
npm install      # first time only
npm run dev      # starts the site at http://localhost:4321
```

Press `Ctrl+C` to stop it. To check the production build:

```
npm run build
```

## Add a new post

1. Create a file in `src/content/posts/`, for example `my-new-post.md`. The file name becomes the web address.
2. Start it with this block, then write in Markdown below it:

```
---
title: 'Your title'
description: One sentence that appears on cards and in search results.
date: 2026-12-10
topic: Scrum
---
```

`topic` must be one of the topics listed in `src/site.ts` (currently: Agile Mindset, Metrics, Product Ownership).
To hide a post while you are still writing it, add `draft: true`.

## Add a YouTube video

Open `src/site.ts` and add a line to the `VIDEOS` list. The ID is the part after `watch?v=` in the video's address. The thumbnail loads from YouTube automatically, and the video only loads when a visitor clicks play.

## Change the site name and topics

Edit `src/site.ts` (name, tagline, author, LinkedIn link, topic list). To add a topic, add its name to the `TOPICS` list there; nothing else needs changing.

## Where things live

| Folder or file | Purpose |
| --- | --- |
| `src/content/posts/` | Your posts (Markdown) |
| `src/pages/` | The pages of the site (home, about, library, topics) |
| `src/layouts/Base.astro` | The shared header and footer |
| `src/styles/global.css` | Colours and fonts |
| `public/` | Images and icons served as they are |

## Publishing

The site deploys to GitHub Pages automatically every time you push to `main`
(see `.github/workflows/deploy.yml`). Live address: https://rr2208.github.io/agile-playbook/

When you write links between pages, use the `url()` helper from `src/site.ts`, for example
`href={url('/about/')}`, so they keep working under `/agile-playbook/`.

## Roadmap

- [x] Sprint 1: site skeleton, home, About, library, topics, first posts
- [ ] Sprint 2: publish to GitHub Pages, write 3 to 5 real posts
- [ ] Sprint 3: search (Pagefind), downloadable templates, newsletter signup
- [ ] Sprint 4: SEO basics, analytics, launch post
