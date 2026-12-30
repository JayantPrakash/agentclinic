# AgentClinic technical constitution

## Technical direction

Keep one Next.js App Router application with React, strict TypeScript, and a
Node.js server runtime. Use the existing repository and tooling for the local
demo described in [mission.md](mission.md). Preserve the current public site
while adding only the infrastructure required by [the roadmap](roadmap.md).

Read the relevant installed guides in `node_modules/next/dist/docs/` before
writing Next.js code. Use the package manifest and lockfile as the source of
truth for installed versions and runtime compatibility.

## Stack decisions

| Area | Decision | Current status / introduction |
| --- | --- | --- |
| Framework | Next.js App Router and React | Installed and used by the public site. |
| Language and server runtime | Strict TypeScript; Node.js for backend work | Installed. Preserve manifest Node.js/npm requirements and `.nvmrc`. |
| Interface | Semantic HTML, Tailwind CSS, and CSS Modules; shared layout components | Installed. Extend the existing responsive visual language. |
| Dependencies | npm with a tracked lockfile and the existing registry configuration | In use; document registry access needed for installation. |
| Persistence | SQLite | Confirmed for feedback; introduce with the feedback persistence phase. |
| Database access and migrations | Prisma | Confirmed; not installed yet. Select a compatible version when implementing persistence. |
| Runtime input validation | Zod | Confirmed; not installed yet. Introduce at the feedback server boundary. |
| Unit and integration tests | Vitest with React Testing Library and jsdom | Installed; use temporary databases for persistence tests when introduced. |
| Browser journey tests | Playwright, separate from the ordinary validation pipeline | Installed; engine results supplement named-browser checks. |
| Local quality gate | Type checking, zero-warning ESLint, Vitest, and production build | Available through `npm run validate`. |
| Review and location content | Curated fictional content and a local illustrated map | Planned; no review-submission service or external map provider is needed. |

The current framework is Next.js 16.5.3. ESLint 9.39.5 and
`eslint-config-next` 16.5.3 are pinned for the current plugin peer dependencies;
npm reports that this ESLint release is unsupported upstream. Track a compatible
lint-toolchain migration separately rather than forcing peer resolution or
weakening lint rules during unrelated feature work.

## Architecture and data rules

- Keep application code under `src/`, routes/layouts under `src/app/`, and
  server business rules separate from UI components and HTTP boundaries.
- Keep SQLite/Prisma access on the server. Implement feedback through a small
  server-only service, with its Route Handler or Server Action boundary chosen
  in the feature specification.
- Validate feedback with Zod on the server, including agreed field lengths and
  required values. Client validation supports usability; TypeScript types and
  client checks do not replace runtime server validation.
- Report submission success only after the database write succeeds. Define
  pending, validation-error, storage-failure, and retry behavior in the feature spec.
- Add schema changes through versioned Prisma migrations. Document local database
  creation, configuration, and test setup when persistence is introduced.
- Keep development database files, secrets, and generated artifacts out of Git.
  Add placeholder configuration to an example environment file when needed.
- Store only the fields agreed for the feedback feature. Keep submitted feedback
  server-side; do not add a public feedback-listing endpoint. Private staff access
  requires a separately scoped authentication and server-enforced authorization design.
- Keep curated reviews in maintained local content unless a later requirement
  justifies persistence. Present the About address/map as fiction and keep the
  map understandable through accompanying text as well as its visual.

## Automated validation

| Command | Contract |
| --- | --- |
| `npm run typecheck` | Generate Next.js route types, then run strict `tsc --noEmit`; work without a prior dev session or build. |
| `npm run lint` | Run ESLint over maintained application, test, and configuration code with zero allowed warnings. |
| `npm test` | Run the non-watch Vitest suite; failing tests and an empty suite must fail. |
| `npm run build` | Create a production build with build-time checks enabled. |
| `npm run validate` | Run typecheck → lint → Vitest → build sequentially, stopping at the first failure. |
| `npm run test:browser` | Run Playwright against a locally served production build; document browser installation and run `npm run build` first. |

Use Vitest for business rules, Zod validation, component behavior, and database
integration. Isolate database tests from demo/user data. Use Playwright for real
rendered journeys and server/UI integration; jsdom does not establish CSS layout
or browser navigation behavior. Keep the local gate passing as features grow.

## Responsive UI requirements

- Require responsive design for every page, shared component, and feature from
  its first UI increment. Include responsive tasks and acceptance checks in each
  feature specification.
- Design for narrow screens first, supporting widths from 320 CSS pixels upward.
  Use flexible containers, bounded reading widths, wrapping text/navigation,
  responsive spacing, and media that fits its container.
- Check 320px, 375px, 768px, and 1280px widths and resize between them. Check
  portrait and landscape, short viewports, and actual 200% browser zoom from a
  1280px-wide viewport. Keep native zoom enabled.
- Preserve content, implemented actions, logical focus order, and vertical access
  to the whole page. No page-level horizontal scrolling, clipping, overlap, or
  inaccessible controls is acceptable. Document any genuinely necessary local
  scrolling for two-dimensional content in the relevant feature spec.
- Use semantic HTML, keyboard-operable controls, visible focus, readable contrast,
  clear field labels/errors, and meaningful pending/success/failure states.
  Essential content and actions must work without hover.
- Require actual Chrome, Firefox, Safari, and Edge evidence before merging UI
  work. Record browser/version, operating system, viewport dimensions, zoom,
  keyboard results, and observations. Chromium/WebKit engine results alone do
  not establish Chrome/Edge/Safari acceptance, and a narrow viewport does not
  establish native browser zoom behavior.
- Keep unavailable browser checks pending. For work without rendering changes,
  record that applicability explicitly and carry forward outstanding UI evidence.

## Decisions to make when needed

Select Prisma/Zod versions, feedback fields, local database configuration, and
data retention in the feedback feature specification. Define fictional review
and location content in their respective feature specs. Do not install the whole
future stack merely because this constitution names it.

Hosting, public deployment, email, external map services, CI, authentication, and
background jobs are separate scope decisions. The current goal is a reproducible
local demo. Keep the changelog workflow manually invoked before merging.
