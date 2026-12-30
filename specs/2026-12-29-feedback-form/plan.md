# Feedback form implementation plan

Implement [requirements.md](requirements.md), guided by
[the mission](../mission.md), [technical constitution](../tech-stack.md), and
[roadmap](../roadmap.md). Groups below keep roadmap phases 1–5 small and
verifiable. Their implementation tasks begin unchecked.

## 1. Establish the contract and baseline — roadmap phase 1

- [ ] Review the agreed message, route, persistence, retention, and state contracts.
  Identify pre-existing work on the branch and preserve it.
- [ ] Read installed Next.js Server Action, forms, layout/link, and testing guides;
  select compatible Prisma/Zod versions without upgrading the framework.
- [ ] Record baseline local checks and existing browser limitations. Define
  isolated test database paths before adding persistence tests.

## 2. Add SQLite persistence — roadmap phase 2

- [ ] Install compatible Prisma dependencies and configure a stable local SQLite
  database location outside build output, with safe example configuration.
- [ ] Define the feedback record and create its versioned migration. Generate the
  Prisma client and document non-destructive initial setup.
- [ ] Add a server-only repository that inserts the normalized message with a
  generated identifier/timestamp. Verify write/read with an isolated real database.
- [ ] Verify an existing record survives a new connection/process and migrations
  that do not explicitly reset data. Keep database artifacts ignored by Git.
- [ ] Document the explicit, confirmation-based developer reset procedure and
  test it only against disposable data; do not reset a developer's demo database.

## 3. Validate and save through a Server Action — roadmap phase 3

- [ ] Add Zod validation for a required string trimmed to 1–2,000 UTF-16 code
  units. Preserve internal whitespace and reject invalid types and boundaries.
- [ ] Add the server-only feedback service and Server Action boundary. Validate
  before repository access and return a small typed form result.
- [ ] Confirm success is returned only after a committed insert. Map validation
  and known storage failures to safe responses without exposing raw data/errors.
- [ ] Add Vitest coverage for boundaries, invalid/no-write cases, normalized
  persistence, and failure results using dependency seams and temporary databases.

## 4. Add the page and cross-page navigation — roadmap phase 4

- [ ] Create `/feedback` using the existing shared layout, one main landmark,
  useful metadata, and a clearly labeled anonymous-message form.
- [ ] Add the header Feedback link. Make existing home-section/brand/footer
  destinations work from both routes while keeping the skip target page-local.
- [ ] Reuse existing style values and ensure navigation, the textarea, guidance,
  and error/status messages wrap at narrow widths and short heights.
- [ ] Update link/composition tests to verify the intentional route changes,
  preserving the home page and unavailable-booking assertions.

## 5. Connect submission and feedback states — roadmap phase 4

- [ ] Connect the form to the Server Action with ready, invalid, pending, saved,
  storage-failure, and unconfirmed-response states.
- [ ] Disable repeat submission while pending; preserve text on errors and clear
  it only after confirmed success. Permit a later new submission.
- [ ] Associate guidance/errors with the textarea, guide focus on validation
  failures, and announce pending/results through accessible text/status semantics.
- [ ] Add component tests for the state transitions, input preservation, focus,
  and repeat-submit behavior without replacing server-side validation tests.

## 6. Verify persistence and the browser journey — roadmap phase 5

- [ ] Extend Playwright with isolated migrated databases and the full navigation,
  invalid/valid submission, pending, confirmation, and retry journeys.
- [ ] Verify saved data through the test harness. Confirm rejected input and
  known pre-commit storage failures do not insert records.
- [ ] Prove a saved message survives an app/server restart against the same test
  database. Keep deliberate later duplicate-text submissions valid.
- [ ] Exercise storage/response failure through test fixtures or controlled
  request failure; provide no public debug/read/reset endpoints.
- [ ] Verify clean installation, client generation, migrations, and documented
  dev/production startup. Run the full local validation and browser suites.

## 7. Record UI acceptance and prepare for merge — roadmap phase 5

- [ ] Verify both routes and form states in actual Chrome, Firefox, Safari, and
  Edge at 320px, 375px, 768px, and 1280px widths and intermediate sizes.
- [ ] Check portrait/landscape, short viewports, 200% browser zoom, keyboard
  navigation, skip/focus behavior, readable contrast, and long input/error wrapping.
- [ ] Update README configuration, setup/migration/reset, and testing instructions.
  Record versions, commands, test counts, database isolation/retention evidence,
  browser matrices, and issue resolutions in [validation.md](validation.md).
- [ ] Review manifest/lockfile consistency, generated/data ignore rules, the
  feature diff, and `git diff --check`; preserve unrelated work.
- [ ] Satisfy the merge gate before marking implementation phases complete.
  Keep reviews/About work deferred and changelog updates manually invoked.

## Specification status — 2026-12-29

The grouped interview is complete and the full feature is specified. Branch
`feature/feedback-form` was created from `mvp`, preserving the working tree.
Implementation and acceptance checks remain pending. These documents do not
establish installed persistence dependencies or passing feedback functionality.
