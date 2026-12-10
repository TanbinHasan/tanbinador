Follow ../00-ai-dev-rules/AGENTS.md first.

# tanbinador

Personal portfolio: Next.js site + Sanity Studio. Spec: `../00-ai-dev-rules/tanbinador/plan.md` (living; update it in the same change when a decision changes).

## What this repo is

| Path          | Package              | Purpose                                                      | Deploys to                       |
| ------------- | -------------------- | ------------------------------------------------------------ | -------------------------------- |
| `apps/web`    | `@tanbinador/web`    | Public site (Next.js App Router, Cache Components, Tailwind) | Vercel, root dir `apps/web` (P7) |
| `apps/studio` | `@tanbinador/studio` | Content editing (Sanity Studio)                              | `<name>.sanity.studio` (P7)      |

pnpm workspace. No build orchestrator, no shared packages until two apps need the same code.

## Commands

| Command        | Does                                                           |
| -------------- | -------------------------------------------------------------- |
| `pnpm dev`     | Web on `:3000`, Studio on `:3333`                              |
| `pnpm check`   | Format check + lint + typecheck; must pass before every commit |
| `pnpm build`   | Builds both apps                                               |
| `pnpm format`  | Applies Prettier                                               |
| `pnpm typegen` | Sanity TypeGen → `apps/web/src/sanity/types.ts` (from P2)      |

Setup: copy each `apps/*/.env.example` to `.env.local` and fill it in.

## Clean code

Follow established best practices. On conflict, the generic `AGENTS.md` wins.

- **Clean Code** (Robert C. Martin): intention-revealing names, small functions that do one thing, one level of abstraction per function
- **Design principles:** SOLID, DRY, KISS, YAGNI, separation of concerns, composition over inheritance, Law of Demeter, least astonishment, fail fast
- **Refactoring** (Martin Fowler): none of its code smells (long function, large module, long parameter list, duplicated code, primitive obsession, speculative generality, dead code)
- **Style guides:** Google TypeScript Style Guide; React's "Rules of React" and "You Might Not Need an Effect"; official Next.js and Sanity best practices for the installed versions
- **Self-review:** before reporting, read the full diff against these practices and fix every smell; the owner reviews every change

## Project conventions

- **Env:** only `apps/web/src/shared/lib/env.ts` (client-safe `NEXT_PUBLIC_*`), `apps/web/src/shared/lib/env.server.ts` (`server-only` secrets) and `apps/studio/env.ts` read `process.env`, with literal reads (bundlers inline them). New key → schema + `.env.example` in the same change.
- **TypeScript:** `tsc` is TypeScript 7 (`@typescript/native`); `typescript` is the TypeScript 6 API alias for typescript-eslint and `next build`. Keep both until typescript-eslint supports 7.
- **Next.js:** before writing Next code, read the docs for the installed version in `apps/web/node_modules/next/dist/docs/`. Keep the managed blocks in `apps/web/AGENTS.md`.
- **Tests:** none until the owner asks (owner decision): no unit tests, no Playwright, axe or Lighthouse CI. Verify by hand (build + browser).
- **Sanity** (from P2):
  - Fetch only with `sanityFetch` from `src/sanity/live.ts`, never `client.fetch` in UI. Page (`draftMode()`) → dynamic layer (`params` + preview options) → component calls `sanityFetch` (`live.ts` holds the one `'use cache'` boundary; no extra per-fetch functions)
  - Queries: `src/sanity/queries/<feature>.ts`, wrapped in `defineQuery`, named `<thing>Query`; shared projections only in `queries/fragments.ts`; always project fields, use `$params`, include `_key` in arrays
  - Types only from `src/sanity/types.ts` (TypeGen). Run `pnpm typegen` after any schema or query change
  - Schemas: `defineType` / `defineField` / `defineArrayMember`; icon + `preview` + validation on every type; images with `hotspot` + required `alt`; singletons with a fixed `_id`; slugs read-only after first publish; deprecate fields, never delete them
  - Images only through `src/sanity/image.tsx`
  - Stega: `stega: false` for metadata, sitemap, RSS, OG and `llms.txt`; `stegaClean()` before using a CMS string in logic
  - `<SanityLive />` and `<VisualEditing />` render only in draft mode
- **Constants:** Studio validation limits, formats and labels live in `apps/studio/schema-types/shared/constants.ts`, grouped in blocks with a one-line comment each (exception to generic §4 Comments).
- **Theme:** dark only: `<html class="dark">` is fixed, one dark token set, no light theme or toggle.
- **Caching:** Cache Components defaults only; no opt-out route segment config (`instant = false`, `dynamic`, `revalidate`). Read URL data inside `<Suspense>`.
- **External links:** every link to another site opens in a new tab, only through `NewTabLink` / `ExternalLink` in `apps/web/src/shared/components/content/external-link.tsx`. Internal links, `mailto:` and downloads stay in the same tab.
- **Datasets:** `production` holds real content; `development` holds a copy of it and shows a "Development data" banner. Tests create and delete their own documents and never edit copied content.
- **Location-independent:** paths relative to the repo root; never the folder name or an absolute home path in any file.
- **Commits:** one verified sub-step per commit on `feat/*`; push only when asked.

## Where things live

| What          | Where                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| Spec          | `../00-ai-dev-rules/tanbinador/plan.md`                                 |
| Generic rules | `../00-ai-dev-rules/AGENTS.md`                                          |
| Env           | `apps/web/src/shared/lib/env.ts`, `env.server.ts`; `apps/studio/env.ts` |
| Formatting    | `.prettierrc` (root, whole repo)                                        |

## Guardrails

- **Ask first:** any change on Sanity (tokens, CORS, datasets, deploy), Vercel, DNS or Resend; any write to `production`; importing content into either dataset.
- **Never:** print, log or commit a token; put fictional data in `production`; build plan §2 "Later" items without an approved plan change; remove the TypeScript 6 alias early.
