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

**Design.** A dark, framed single page inspired by danielsun.space (visual) with a content flow like maxkatz.me: hero (avatar, short about-me, email + socials, and a "Currently" widget) → projects → experience → hackathon wins → connect → footer.

- `src/app/page.tsx` (server) renders every section from `resume`. Each section is a `.cell` inside the 1200px `.frame` column; cells draw the hairline borders and corner ticks. Section ids (`projects`, `work`, `wins`, `contact`) are the nav anchors.
- `src/components/ui.tsx` (client) holds the inline SVG icons, the `CopyEmail` pill and the `EmailCard` connect row (both copy the address to the clipboard; there are no `mailto:`/Gmail links on purpose).
- `resume.about` is the hero text (last sentence renders dimmer with a glow). `resume.currently` drives the hero widget: a now-building item plus rows that mirror the LinkedIn headline.
- `resume.achievements` holds the hackathon wins: each card shows a photo from `public/posts/` and links to its LinkedIn post. Logos live in `public/logos/`, the hero avatar is `public/me.jpg`. Reference them as `/posts/x.jpg` etc. and render through the `asset()` helper in `page.tsx` so a GitHub Pages base path is respected. LinkedIn CDN image URLs expire, so always save a local copy rather than hot-linking.
- `resume.skills` is kept for reference but not rendered. Keep descriptions short: one line per project, job highlight and win.

## Styling conventions

Dark-only. Black background with a faint drafting grid (`.grid-bg`), text as white at various opacities; the only accent is the green "live" dot / equalizer in the Currently widget. Fonts via `next/font`: EB Garamond (`--font-serif`, headlines and italic section labels), Inter Tight (`--font-sans`, body), Geist Mono (`--font-mono`, small uppercase labels). Component classes (`.cell`, `.btn-light`, `.btn-dark`, `.tile`, `.console`, `.connect-row`, `.avatar`, `.reveal`, `.glow-text`, `.pulse-dot`, `.eq`, `.progress`) live in `src/app/globals.css`; motion is disabled under `prefers-reduced-motion`.

## Gotchas

- `README.md` is partly stale. It describes older designs (`computer-scene.tsx`, `hero-visual.tsx`, the star atlas, `hero`/`preview` fields), and none of that exists anymore. Trust the code.
- `three`, `@react-three/fiber` and `@react-three/drei` are still in `package.json` but nothing imports them.
