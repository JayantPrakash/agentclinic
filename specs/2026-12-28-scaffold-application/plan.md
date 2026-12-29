# Phase 1 implementation plan

Implement the scope in [requirements.md](requirements.md), guided by [the mission](../mission.md), [the technical constitution](../tech-stack.md), and [the roadmap](../roadmap.md). Complete the groups in order. These tasks describe implementation work, not work already completed by writing this specification.

## 1. Establish runtime and dependencies

- [ ] Initialize the local Git repository with `main` as the initial branch and create `feature/scaffold-application` once `.git` is writable. The initial attempt was blocked by the environment.
- [x] Select and document a supported Node.js LTS version compatible with the selected stable Next.js release.
- [x] Set up one npm application with Next.js, React, TypeScript, Tailwind CSS, and the configuration dependencies they require.
- [x] Include the npm lockfile and ignore dependencies, build output, local environment secrets, and generated local files.
- [x] Preserve the existing constitution documents and stakeholder README content while adding the scaffold.

## 2. Create the application scaffold

- [x] Configure the Next.js App Router with application code under `src/` and routes/layouts under `src/app/`.
- [x] Enable strict TypeScript and establish the root layout and global styles, including Tailwind CSS.
- [x] Add a shared [MainLayout component](../../src/components/layout/MainLayout.tsx) to the root layout, composed of separate [Header](../../src/components/layout/Header.tsx), [Main](../../src/components/layout/Main.tsx), and [Footer](../../src/components/layout/Footer.tsx) subcomponents.
- [x] Define each subcomponent in its own file under `src/components/layout/`: `Header.tsx`, `Main.tsx`, and `Footer.tsx`; import them into `MainLayout.tsx`.
- [x] Create and import the dedicated [layout stylesheet](../../src/components/layout/MainLayout.module.css) as a CSS Module. Next.js includes the imported stylesheet in the page automatically.
- [x] Let the Main subcomponent own the page's single semantic `main` landmark; render home page content inside it without a nested `main`.
- [x] Keep product features and the later visual-design phases outside this increment.

## 3. Build a minimal AgentClinic home page

- [x] Serve the home page at `/` with an AgentClinic document title and one clear primary heading.
- [x] Add concise welcome copy explaining that AgentClinic is a playful fictional clinic where AI agents get relief from their humans.
- [x] State that the site is an initial foundation and appointment booking is not yet available.
- [ ] Use a semantic main content area, readable text, and simple spacing that keeps the content usable at wide and narrow widths.
- [x] Keep any links or actions functional and clearly labeled; do not add booking or dashboard controls before those capabilities exist.

## 4. Document local setup

- [x] Add README prerequisites and the selected Node.js/npm runtime requirements.
- [x] Record exact commands to install dependencies and start the development server, the local URL, and how to stop it.
- [x] State the current scaffold scope and link to the constitution and this feature specification.
- [x] Ensure the README preserves the original stakeholder input and does not claim future capabilities are implemented.

## 5. Verify and record completion

- [ ] Follow the README from a clean dependency state and confirm `npm ci` succeeds using the committed lockfile.
- [ ] Start the application through the documented development command and open the local page in a browser.
- [ ] Check the home page title, heading, premise, availability statement, wide/narrow readability, and any visible links or actions against [validation.md](validation.md).
- [ ] Confirm no blocking browser or development-server errors occur for the initial page load.
- [x] Run a one-off TypeScript check after adding the layout components: `./node_modules/.bin/tsc --noEmit --incremental false` passed.
- [ ] Check that header, main, and footer render in order, the imported layout CSS loads, and content remains readable without horizontal scrolling at 375px and 1280px.
- [ ] Inspect strict TypeScript configuration, application paths, dependency declarations, lockfile tracking, and ignore rules.
- [x] Record commands, runtime/browser versions, observed outcomes, and any unresolved issues in [validation.md](validation.md).
- [ ] Mark Phase 1 complete in the roadmap only after its acceptance criteria pass. Leave Phase 2's repeatable typecheck/lint/build workflow for a separate increment.

## Implementation status — 2026-12-28

The user extended the scaffold scope to include a shared header/main/footer
layout and its own imported CSS file. `src/app/layout.tsx` now wraps page content
in `MainLayout`, which composes the three semantic subcomponents. The CSS Module
provides fluid spacing and a full-height layout with the footer below the content.
This is a basic shared shell; later visual-design and navigation work remain
deferred. The stylesheet is linked above for review and included by Next.js
through component imports.

The source, dependencies, lockfile, strict TypeScript and Tailwind configuration,
minimal page, and README are implemented. The user's local `npm install` succeeded.
A clean `npm ci` in an empty temporary directory also passed using the lockfile
and an offline copy of the local package cache (49 packages installed).

Phase 1 is marked complete in the roadmap at the user's request on 2026-12-28.
The remaining unchecked tasks retain their actual verification status: this
session cannot write `.git`, and development startup failed with `listen EPERM`
on port 3000. Browser content, rendering, runtime checks, Git integration, and
clean-checkout validation remain outstanding. See [validation.md](validation.md)
for evidence. Later roadmap phases remain deferred.
