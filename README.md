# tanbinador

Personal portfolio: a Next.js site with content managed in Sanity Studio.

| App           | Package              | What it is                                         |
| ------------- | -------------------- | -------------------------------------------------- |
| `apps/web`    | `@tanbinador/web`    | Public site (Next.js App Router, Cache Components) |
| `apps/studio` | `@tanbinador/studio` | Content editing (Sanity Studio, Presentation tool) |

Agents and contributors: start with [`AGENTS.md`](AGENTS.md).

## Set up

1. **Node:** the latest LTS, read from `.nvmrc`. With [fnm](https://github.com/Schniz/fnm): `brew install fnm`, add `eval "$(fnm env --use-on-cd --shell zsh)"` to `~/.zshrc`, then run `fnm install` in the repo.
2. **pnpm:** `brew install pnpm`. It switches to the version pinned in `package.json` by itself.
3. **Dependencies:** `pnpm install`.
4. **Environment:** copy `apps/web/.env.example` and `apps/studio/.env.example` to `.env.local` in the same folder and fill them in. Each key is explained in its file. Locally, both apps use the `development` dataset.
   - `SANITY_API_READ_TOKEN`: a Viewer token. Create it with `pnpm --filter @tanbinador/studio exec sanity tokens add web-local --role viewer`; it is shown once.
   - `SANITY_REVALIDATE_SECRET`: any random string of at least 32 characters, e.g. `openssl rand -hex 32`.
   - The Resend keys can stay empty locally. The contact form then reports a failure and sends nothing.
5. `pnpm dev` starts the site on <http://localhost:3000> and the Studio on <http://localhost:3333>.

## Commands

| Command        | Does                                                       |
| -------------- | ---------------------------------------------------------- |
| `pnpm dev`     | Site on `:3000`, Studio on `:3333`                         |
| `pnpm check`   | Format check, lint and typecheck (run before every commit) |
| `pnpm build`   | Builds both apps                                           |
| `pnpm format`  | Applies Prettier                                           |
| `pnpm typegen` | Regenerates `apps/web/src/sanity/types.ts`                 |

## Edit content

- **Where:** the Studio. **Profile** (name, role, résumé entries, résumé PDF, contact links) and **Site Settings** (SEO defaults, featured project) exist once each; **Projects** and **Posts** are lists.
- **Preview:** open **Presentation** in the Studio to see drafts on the real pages and click any text to edit it. Visitors never see drafts.
- **Publish:** changes go live without a deploy (a Sanity webhook refreshes the site). A section (Projects, Blog, Resume) appears in the navigation once it has published content.
- **Project order:** drag projects in the Studio list.
- **Slugs** become permanent after the first publish, because they are the page URLs.
- **Videos:** a direct `.mp4`/`.webm` link plays on the page; any other host (YouTube, Vimeo, ...) shows a "Watch on ..." link. Every video needs a title and transcript.
- **Datasets:** `production` holds the real content. `development` is a copy for local work and previews.

After changing a Studio schema or a site query, run `pnpm typegen` and commit the updated types.

## Agent tooling

Installed once per machine at user level, so nothing goes into this repo:

| Tool                                                                  | Install                                                                                                                       |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Next.js devtools MCP (errors, routes, logs of the running dev server) | `npx add-mcp next-devtools-mcp@latest`                                                                                        |
| Sanity plugin for Claude Code (MCP server + best-practice skills)     | In Claude Code: `/plugin install sanity@claude-plugins-official`, choose **User** scope, then sign in with OAuth on first use |
| shadcn/ui MCP (component registry)                                    | `claude mcp add shadcn --scope user -- npx shadcn@latest mcp`                                                                 |

Next.js docs for the installed version are in `apps/web/node_modules/next/dist/docs/`.

## Deployment

Not deployed yet. The site goes to Vercel (root directory `apps/web`) and the Studio to Sanity hosting at launch.
