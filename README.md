# AgentClinic

A playful fictional clinic where AI agents get relief from their humans.

## Current scope

The public site uses Next.js App Router, React, strict TypeScript, and Tailwind
CSS. Its Welcome, About, Approach, and Availability sections introduce the
fictional clinic through a responsive page with in-page navigation, a keyboard
skip link, and an illustration rendered locally. Profiles, catalogs, appointment
booking, and dashboards are not available.

The web UI uses responsive design across mobile, tablet, and desktop. The shared
shell uses fluid gutters and spacing, a bounded reading width, wrapping text,
and mobile-first typography. Every UI feature must meet the responsive criteria
in the [technical constitution](specs/tech-stack.md#responsive-ui-requirements).

Project direction lives in the [mission](specs/mission.md),
[technical constitution](specs/tech-stack.md), and [roadmap](specs/roadmap.md).
The [roadmap](specs/roadmap.md) follows [TODO.md](TODO.md): a persisted feedback
form first, then curated fictional reviews, then an About page with a fictional
address and illustrated map. These additions are planned work; the current public
site remains the starting point. Feature specs will record their acceptance evidence.

## Run locally

Prerequisites: Node.js 24 LTS and npm 11. The selected environment is Node.js
24.19.0 with npm 11.17.0. If you use nvm, run `nvm install` and `nvm use` from
this directory to select the version in `.nvmrc`.

From the project root, install the locked dependencies:

```sh
npm ci
```

Dependencies are resolved through the corporate JFrog registry configured in
`.npmrc`. Corporate registry access (including VPN and npm authentication where
required) is needed when packages are not cached. `package-lock.json` is included.

Start the development server:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is occupied,
stop the other process or use `npm run dev -- --port 3001` and open
`http://localhost:3001`. Stop the server with **Ctrl+C** in its terminal.
No environment variables or external services are required.

To present the production demo locally, stop the development server and run:

```sh
npm run build
npm run start
```

Open the same local URL. `npm run start -- --port 3001` selects an alternate port.
Stop the production server with **Ctrl+C**. The page needs no database, credentials,
or remote content after installation; fonts and the illustration are local.

## Validate changes

After installing dependencies with `npm ci`, run all local checks before merging:

```sh
npm run validate
```

Validation runs type checking, ESLint, Vitest, and the production build in that
order. It stops at the first failure and returns a nonzero exit status. ESLint
permits **zero errors and zero warnings**. Resolve the reported issue and rerun
the command before merging. Validation does not automatically fix source files,
start a server, or enter watch mode.

Each check can also run independently:

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Generate Next.js route types, then run strict TypeScript checking without emitting application JavaScript. |
| `npm run lint` | Check maintained application, test, and configuration code with Next.js and TypeScript rules; any ESLint warning or error fails. |
| `npm test` | Run the Vitest suite once. |
| `npm run build` | Create the Next.js production build with build-time checks enabled. |

Type checking works before starting the development server or building:
`next typegen` generates the required route definitions and `next-env.d.ts`.
Generated declarations, `.next/`, coverage output, dependencies, and the local
npm cache are ignored by linting and Git as appropriate. No additional environment
variables or services are needed for these checks. Corporate registry access is
required to install packages that are not cached.

The lint toolchain pins ESLint 9.39.5 and `eslint-config-next` 16.5.3 to satisfy
the current plugins' declared peer dependencies. npm marks this ESLint 9 release
as unsupported upstream; ESLint 10 currently produces peer conflicts with those
plugins. Revisit the pin when the compatible plugin releases are available.

In restricted environments, Turbopack's CSS worker may fail while binding a local
port. Run validation with the required build-worker permissions. A fresh `.next/`
output directory may be needed after a cached sandbox failure; generated output
can be moved aside and regenerated. No persistent development server is required.

For Vitest watch mode during development:

```sh
npm test -- --watch
```

Tests are colocated with application code as `*.test.ts` or `*.test.tsx` files.
The current suite validates the home page content and availability statement,
shared landmark order, labeled public sections, valid navigation destinations,
skip-link target, and page composition inside a single main landmark.
The root layout suite also checks exported metadata, English document language,
and server-rendered composition of route content inside the shared shell.
Vitest uses React Testing Library with jsdom, the project's TypeScript path
aliases, and automatic DOM cleanup between tests. A failing test or an empty
suite makes `npm test` fail. Vitest runs tests under `src/`; the rendered browser
journeys live separately under `e2e/`.

Browser checks still verify document metadata, CSS rendering, viewport readability,
and navigation. Use Playwright for critical browser journeys and async Server
Components as those behaviors are introduced. The
[technical constitution](specs/tech-stack.md#automated-validation) defines the
local-check workflow and testing expectations.

## Browser tests

Install the Playwright engines once after `npm ci` (download access is required):

```sh
npx playwright install chromium firefox webkit
```

Build the application, then run its separate browser suite:

```sh
npm run build
npm run test:browser
```

Playwright starts a temporary production server at `http://127.0.0.1:3100` and
stops it when testing finishes. Keep port 3100 available. The suite checks the
public journey, metadata, keyboard skip link, responsive viewport sizes, and
intermediate resizing in Chromium, Firefox, and WebKit. Screenshots, plus traces
on failure, are written under ignored `test-results/`. These tests are separate
from `npm run validate` and need permission to launch local browser/server processes.

Engine results do not establish the required actual Chrome, Firefox, Safari, and
Edge acceptance evidence. Record named-browser versions and outcomes separately.

For responsive validation, run the app and check viewport widths of 320px, 375px,
768px, and 1280px, resizing between them. Also check portrait and landscape and
200% browser zoom from a 1280px-wide viewport. Content and implemented actions
must remain readable and accessible without page-level horizontal scrolling,
clipping, or overlap. Record the viewport dimensions, zoom, browser/version, and
results in the feature's validation record. Vitest/jsdom does not verify rendered
layout. Complete the [required four-browser checks](specs/tech-stack.md#responsive-ui-requirements)
before merging UI changes, including actual browser zoom and keyboard checks.
A 640px-wide automated viewport does not substitute for 200% browser zoom evidence.

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.
