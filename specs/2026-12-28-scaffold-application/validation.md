# Phase 1 validation and merge criteria

This document defines acceptance for [the scaffold scope](requirements.md), implemented through [the numbered task groups](plan.md). The observable result required by [the roadmap](../roadmap.md) is a minimal TypeScript Next.js app running locally with reproducible README setup commands.

## Acceptance checks

| Check | Procedure | Passing result |
| --- | --- | --- |
| Reproducible installation | In a clean checkout of the implementation branch, use the documented Node.js/npm environment and run `npm ci`. | Installation succeeds using the tracked lockfile without manual dependency or configuration changes. |
| Local startup | Follow the README's development-server command and open its documented URL. | The server starts and the root page loads successfully. |
| Home page content | Open `/` and inspect the document title, heading, and body content. | The title identifies AgentClinic; one primary heading and welcome copy introduce a playful fictional clinic where AI agents get relief from their humans. The copy states that the site is an initial foundation and booking is not yet available. |
| Home page readability | Inspect the page at representative viewport widths of 375px and 1280px, and inspect its markup. | A semantic main content area contains readable text with simple spacing; content is not clipped and does not require horizontal scrolling at either width. |
| Home page behavior | Follow any visible links or actions and inspect browser/server output after the initial page load. | Every visible link or action works and has a clear label; booking/dashboard controls are absent, and there are no blocking runtime errors. If there are no links or actions, record that result. |
| Stack and structure | Inspect the manifest, configuration, root layout, page, and global stylesheet. | Next.js App Router, React, and Tailwind CSS are configured; application code is under `src/`, routes/layouts are under `src/app/`, and TypeScript has `strict: true`. |
| Shared layout structure | Inspect `src/components/layout/` and its use from the root layout. | `MainLayout.tsx` imports Header, Main, and Footer from their own files (`Header.tsx`, `Main.tsx`, and `Footer.tsx`) and renders them in that order. Each owns its semantic element, with a single `main` wrapping page content. Layout styles are imported from `MainLayout.module.css` and linked in the plan. |
| Repository artifacts | Inspect tracked files and ignore rules. | The package manifest and npm lockfile are tracked; dependency folders, generated build output, and local secrets are excluded. |
| README completeness | Follow the README without relying on undocumented local knowledge. | Prerequisites, runtime requirements, install/start commands, URL, and stop instructions are sufficient; stakeholder context remains intact. |
| Scope discipline | Review the implementation against requirements and the mission. | Only the scaffold, minimal home page, and necessary configuration/documentation are added; later product and visual phases remain deferred. |

## Evidence to record during implementation

- Implementation commit or reviewed diff.
- Node.js and npm versions used.
- Installation and development-server commands, their results, and the local URL exercised.
- Browser name/version and observed initial page-load result.
- Home page content and semantic-markup check results, observations at 375px and 1280px, and outcomes for any visible links or actions.
- Confirmation of strict TypeScript, Tailwind configuration, lockfile tracking, and ignore rules.
- Any issues found, their resolutions, and remaining limitations.

## Merge gate

All acceptance checks above must pass, and the evidence must be recorded here before the implementation is considered ready to merge. Resolve blocking installation, startup, runtime, and documentation issues first. Review changes for consistency with the mission and technical constitution.

The user explicitly reserved the repeatable typecheck, ESLint, and production-build workflow for roadmap Phase 2. Those automated checks are not Phase 1 merge gates. Comprehensive cross-browser and responsive foundation verification remains Phase 6; the checks here establish that the scaffold runs and its minimal home page is readable at the two specified widths in the browser exercised.

## Current result — 2026-12-28

Dependency installation and lockfile generation are resolved. The user requested
that Phase 1 be marked complete on 2026-12-28; the roadmap records that decision.
Git setup and local/browser acceptance checks are still pending, so the full
acceptance gate above has not been verified. No additional passing checks are
implied by the roadmap designation. A one-off TypeScript check after the shared
layout change passed with `./node_modules/.bin/tsc --noEmit --incremental false`.

### Installation evidence

- The user ran `npm install` successfully through the corporate registry.
  `package-lock.json` (lockfile version 3) and `node_modules/` are now present.
- `.npmrc` selects
  `https://centraluhg.jfrog.io/artifactory/api/npm/glb-npm-remote-rem/`.
  It contains no credentials. Corporate access and any npm authentication must
  be available when dependencies are downloaded.
- Validation runtime: Node.js `v24.24.0`, npm `11.21.3`, both within the allowed
  manifest ranges. `.nvmrc` selects Node.js 24.19.0; the README records npm 11.17.0
  as the selected baseline. That exact baseline has not been re-exercised.
- Clean installation passed in an empty temporary directory containing only
  `package.json`, `package-lock.json`, and `.npmrc`. A copy of the user's npm cache
  was placed under the project's ignored `.npm/` directory; the existing working
  dependency directory was preserved.
- Command: `npm ci --prefix <temporary-directory> --cache="$PWD/.npm" --offline
  --no-audit --no-fund`. Exit 0: **49 packages installed in 6 seconds**.
  This establishes a clean dependency install from the real lockfile using cached
  packages. A network install from a clean Git checkout is still unverified.
- Node assertions confirmed manifest dependency declarations match the lockfile
  root, and all installed direct versions match their locked versions.
- Installed: Next.js 16.5.3, React/React DOM 19.3.1, Tailwind CSS and its PostCSS
  plugin 4.3.5, TypeScript 5.9.3, React/React DOM types 19.3.0, Node types 24.19.5.
- npm reports a pre-existing user configuration warning for `always-auth`.
  User authentication and user configuration were not modified.

### Source and documentation evidence

- App Router source lives in `src/app/`: root layout, home page, and stylesheet.
  Strict TypeScript is enabled; PostCSS registers `@tailwindcss/postcss` and
  `globals.css` imports `tailwindcss`.
- Source inspection confirms AgentClinic metadata, English document language,
  one `h1`, semantic `main`, agreed fictional premise and availability statement,
  and fluid spacing. There are no visible links, buttons, booking controls, or
  dashboard controls. These are source observations; browser checks remain open.
- Ignore patterns cover dependencies, Next.js output, local environment secrets,
  generated TypeScript files, logs, and local cache. The manifest and lockfile
  exist but are not tracked yet because repository initialization is blocked.
- README documents prerequisites, corporate registry access, `npm ci`,
  `npm run dev`, local URL, port fallback, stop instructions, scope links, and
  the original stakeholder input. The stale missing-lockfile notice was removed.
- The earlier static manifest/configuration/content assertions passed. No
  repeatable Phase 2 typecheck/lint/build workflow has been introduced.

### Remaining acceptance blockers

| Check | Latest observed result |
| --- | --- |
| Git initialization | `git init -b main` was denied with `.git: Operation not permitted`; `git status --short` still reports no repository. Branch and tracking remain pending. |
| Development startup | `npm run dev` reaches Next.js but exits 1 with `listen EPERM: operation not permitted 0.0.0.0:3000`. This session cannot open the listening port. |
| Browser verification | Pending a running server; no page-load, browser/version, console-error, or viewport evidence is claimed. |
| Clean-checkout installation | Clean offline dependency installation passed, but Git setup is needed to verify a tracked clean checkout. |

Earlier registry DNS failures and the missing-lockfile error preceded the user's
successful local installation and no longer describe dependency availability.
No unsupported workaround for Git or listening-port restrictions was attempted.

### Steps required to finish

1. In a permitted local terminal, run `git init -b main` and
   `git switch -c feature/scaffold-application`. Review and track the application,
   configuration, docs, manifest, and lockfile; confirm ignore rules.
2. Start `npm run dev` in that terminal and leave it running at
   `http://localhost:3000` so browser checks can proceed.
3. Record browser name/version, initial load, title, heading, copy, semantic markup,
   console/server output, and readability at 375px and 1280px. Resolve issues found.
4. Verify installation from the tracked clean checkout and record the reviewed
   diff or implementation commit. Update the remaining acceptance evidence;
   the roadmap completion designation was already applied at the user's request.

Version/setup references previously consulted:
[Next.js installation](https://nextjs.org/docs/app/getting-started/installation),
[Next.js 16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3),
[React 19.3.1](https://github.com/react/react/releases/tag/v19.3.1),
[Tailwind releases](https://github.com/tailwindlabs/tailwindcss/releases), and
[Node.js release support](https://github.com/nodejs/Release).
