# sayonara-client (Sayonara)

Production Next.js + TypeScript implementation of the Sayonara design system, ported pixel-perfect from the static prototype in `../sayonara-ui`.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- IBM Plex Sans / Mono via `next/font`
- No Tailwind, no UI library — design tokens live in CSS variables in `app/globals.css`

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000

## Routes

| Path | Screen |
| --- | --- |
| `/` | Landing |
| `/components` | Components library (filter / sort / grid+list) |
| `/components/[id]` | Component detail (overview, API, playground, benchmarks, dependencies, examples, observability) |
| `/docs` | Docs (sidebar + content + AI assistant) |
| `/dashboard` | Dashboard (overview, API keys, usage, logs, …) |
| `/workflow` | Workflow builder canvas |
| `/pricing` | Pricing tiers + feature compare + FAQ |
| `/changelog` | Release timeline |
| `/templates` | Template marketplace |
| `/onboarding` | Multi-step sign-in & project setup (TopNav / Footer hidden) |

`⌘K` (or `Ctrl+K`) opens the command palette from any route.

## Design system

CSS variables and utility classes (`.btn`, `.card`, `.tag`, `.topnav`, `.code-block`, `.glow-halo`, `.grid-bg`, …) are defined verbatim in [app/globals.css](app/globals.css). The source of truth is [sayonara-ui/styles.css](../sayonara-ui/styles.css).

To add a new icon, append a new entry to [components/Icon.tsx](components/Icon.tsx) and add the name to the union in [types/icons.ts](types/icons.ts).
