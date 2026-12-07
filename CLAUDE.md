# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build   # type-checks and writes the static site to out/
npm run lint    # eslint (flat config, eslint-config-next)
```

There is no test suite. `npm run build` is the verification step (it runs the TypeScript check).

## Committing and pushing: PR review is compulsory

Whenever you're asked to commit, push, or open a PR, use the `pr-review` skill (`.claude/skills/pr-review/`). It reviews the changes, runs the checks, scans for secrets, links open issues, and opens the PR. `git commit` and `git push` are blocked until it approves the exact staged tree: by git hooks in `.githooks/` (installed by `npm install` via the `prepare` script) and by a Claude Code hook in `.claude/settings.json`. Don't bypass the gate (`--no-verify`, or editing `.git/pr-review-approved` by hand).

## What this is

Single-page résumé site for akashmeruva.in: Next.js 16.3 App Router, React 19, Tailwind v4 (via `@tailwindcss/postcss`, no tailwind config file). Statically exported and deployed to GitHub Pages.

- `next.config.ts` sets `output: "export"`, `trailingSlash: true`, `images.unoptimized`. No server: no API routes, server actions, middleware, or `next/image` optimisation.
- `.github/workflows/deploy.yml` builds and publishes `out/` on every push to `main`. It sets `NEXT_PUBLIC_BASE_PATH` (consumed as `basePath`) to empty because the repo is `akashmeruva9.github.io`; `public/CNAME` points it at the custom domain.

## Architecture

**Content vs. layout.** All résumé data (name, contact, experience, projects, achievements, skills) lives in `src/content/site.ts` as the typed `resume` object. `layout.tsx` builds metadata from it. Content edits should go in `site.ts`, not the page.

**Design.** A minimal single 720px reading column (style reference: the "Minimal Portfolio With AI Imagery" shot on vibrant.design): top bar (city, live local time, theme switch) → hero (full square portrait in colour, name, headline, intro with inline logo links, "Send message") → projects → experience → hackathon wins → contact → footer. On screens 1300px and wider, handwritten notes with arrows sit in the margins.

- `src/app/page.tsx` (server) renders every section from `resume`. Sections are separated by `.divider` hairlines inside `.column`, which draws the dashed side rails. Section ids (`projects`, `work`, `wins`, `contact`) are anchors.
- `src/components/ui.tsx` (client) holds the icons, `Ticks` (corner squares for `.ticked` boxes), `Clock` (live time in `resume.timeZone`), `ThemeToggle` and `CopyEmail` (copies the address; there are no `mailto:`/Gmail links on purpose).
- `resume.headline`, `resume.status`, `resume.intro` (paragraphs of text and `{label, logo, url}` mentions) and `resume.notes` (margin notes per section) drive the hero and margins. `resume.about` and `resume.credentials` are kept but no longer rendered.
- `resume.achievements` holds the hackathon wins: each card shows a photo from `public/posts/` and links to its LinkedIn post. Logos live in `public/logos/`, the hero avatar is `public/me.jpg`. Reference them as `/posts/x.jpg` etc. and render through the `asset()` helper in `page.tsx` so a GitHub Pages base path is respected. LinkedIn CDN image URLs expire, so always save a local copy rather than hot-linking.
- `resume.skills` is kept for reference but not rendered. Keep descriptions short: one line per project, job highlight and win.

## Styling conventions

Light and dark themes. `<html data-theme>` is set before first paint by an inline script in `layout.tsx` (saved choice, else dark: dark is the default); `ThemeToggle` flips it and saves to `localStorage`, and CSS shows the matching icon. Colours are CSS variables in `globals.css` mapped to Tailwind colours with `@theme inline` (`bg-bg`, `text-fg`, `text-fg2`, `text-muted`, `text-faint`, `border-line`, `bg-card`, `text-hand`); use those, not raw white/black. Fonts via `next/font`: Bricolage Grotesque (`font-display`, name and section titles), Inter (`font-sans`, body), Caveat (`font-hand`, margin notes). Component classes (`.column`, `.divider`, `.ticked`, `.mention`, `.portrait`, `.note`, `.rise`) live in `src/app/globals.css`; motion is disabled under `prefers-reduced-motion`.

## Gotchas

- `README.md` is partly stale. It describes older designs (`computer-scene.tsx`, `hero-visual.tsx`, the star atlas, `hero`/`preview` fields), and none of that exists anymore. Trust the code.
- `three`, `@react-three/fiber` and `@react-three/drei` are still in `package.json` but nothing imports them.
