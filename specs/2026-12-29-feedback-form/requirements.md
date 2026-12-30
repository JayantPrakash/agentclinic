# Feedback form requirements

## Context and outcome

Feedback is the **Now** item in [TODO.md](../../TODO.md) and the first feature in
[the roadmap](../roadmap.md). This specification covers the full feedback feature,
mapping roadmap phases 1–5 into the task groups in [plan.md](plan.md).

Follow [the mission](../mission.md) for the fictional demo audience and
[technical constitution](../tech-stack.md) for architecture, testing, responsive
design, and merge rules. The current application has a public home page and
shared layout but no feedback form, database, Prisma, or Zod installation.

A course student or conference visitor can reach `/feedback`, submit a short
anonymous message, and receive a truthful saved confirmation. The submission
survives application restarts in the same local SQLite database.

## User-confirmed decisions

- Specify the full feature: feedback contract, persistence, server operation,
  accessible form, and verification (roadmap phases 1–5).
- Collect an anonymous message only, trimmed to **1–2,000 characters**.
- Use a dedicated `/feedback` page with a visible navigation link.
- Use SQLite, Prisma, and Zod as already confirmed in the constitution.
- Retain saved feedback across restarts until a developer explicitly resets demo
  data. Automatic expiry and session-start resets are excluded.

## Data contract

| Field | Contract |
| --- | --- |
| `message` | Required string. Apply JavaScript `trim()` before validating and storing. The trimmed length must be 1–2,000 JavaScript UTF-16 code units, consistently on client and server. Preserve internal whitespace and line breaks. |
| `id` | Database-generated record identifier; operational metadata, not a visitor identity. |
| `createdAt` | Server-generated UTC creation timestamp. |

The form requests no name, email, rating, category, attachment, account, or other
visitor identifier. Persist only the validated message and generated record
metadata; ignore unrelated transport metadata. Reject a missing, non-string,
empty/whitespace-only, or over-limit message without inserting a record.

Each accepted request creates a new feedback item. Deliberately submitting the
same text later is allowed; block repeat submit clicks while a request is pending.

## Page and navigation

- Add `/feedback` under the existing App Router and shared Header/Main/Footer
  composition. Keep one main landmark and the local `#main-content` skip target.
- Provide a useful page title such as `Feedback | AgentClinic`, one clear primary
  heading, a visible textarea label, length guidance, and a `Send feedback` action.
- Add a clearly labeled `Feedback` navigation link from the public site. Ensure
  the brand, About, Approach, Availability, and footer top links return to their
  home-page targets from `/feedback`, using root-relative targets such as
  `/#about`. The skip link remains local to the current page.
- Preserve the existing home sections, fictional identity, and booking-unavailable
  statement. Existing tests that assume every link is a local fragment must be
  updated to verify the correct route and fragment rather than discard link checks.
- Reuse the current visual language. Keep form controls and messages readable,
  keyboard operable, and usable on mobile, tablet, and desktop.

## Submission behavior

| State | Required behavior |
| --- | --- |
| Ready | Show the labeled textarea, guidance, and submit action. |
| Invalid | Show a specific message associated with the textarea, set its invalid state, and guide focus to the field. Preserve the user's text and create no record. |
| Pending | Announce saving, expose a busy state, and disable repeat submission until the response is handled. |
| Saved | Confirm that feedback was saved only after the database insert commits. Clear the field after confirmation and allow another submission. |
| Storage failure | Show a safe, understandable failure with retry available; retain the entered text. Return no raw database errors or paths. A known failed insert must not produce success. |
| Response/network interruption | Retain the text and explain that saving could not be confirmed. Do not assert that nothing was stored when the write outcome is unknown. Allow the visitor to retry. |

Success and failure must be conveyed in text and announced accessibly, not only
through color. Field errors must be associated with their control; pending and
success messages must be available to assistive technology.

## Implementation defaults

These are implementation choices for the agreed scope, not additional user
requirements:

- Use a Next.js Server Action for this first-party form, invoking a small
  server-only feedback service. Validate its untrusted input with Zod before
  calling a Prisma-backed repository. Keep database code out of client bundles.
- Use the Node.js runtime. Keep client/form state separate from validation and
  persistence so those behaviors can be tested without a browser.
- Return only the result needed by the form. Do not expose stored feedback
  through a public listing, record lookup, or administrative action.
- Use a stable SQLite file outside `.next`, with `data/agentclinic.db` as the
  planned project-local default. Resolve the configured location consistently
  for migrations, runtime, and local inspection; document overrides.
- Add a versioned migration and compatible Prisma/Zod dependencies during
  implementation. Document client generation and non-destructive setup. Page
  rendering and production compilation must not require reading submitted data.
- Ignore database files and generated artifacts in Git, and provide safe example
  configuration. Preserve data during dev/start/build, migrations that do not
  explicitly reset data, and ordinary validation runs.
- Document an explicit developer-only local reset procedure, identifying the
  target database and requiring deliberate confirmation. No public reset action,
  automatic cleanup, or automatic reseeding of visitor feedback is included.

## Testing, responsive design, and documentation

- Keep `npm run validate` passing: strict typecheck, zero-warning ESLint, a
  nonempty Vitest suite, and production build. Extend Vitest for validation,
  storage, action results, and form states; use temporary SQLite databases.
- Extend Playwright for reaching `/feedback`, submitting invalid/valid input,
  pending behavior, saved confirmation, storage/response failure recovery, and
  navigation back to the home sections. Inspect test database state through the
  test harness, not a public application endpoint.
- Keep browser and database tests isolated from developer demo data. Failure
  injection belongs in test fixtures or dependency seams, not public debug routes.
- Verify both `/` and `/feedback` at 320px, 375px, 768px, and 1280px widths,
  intermediate resizing, portrait/landscape, short viewports, and actual 200%
  browser zoom from 1280px. Long messages and errors must wrap without clipping,
  overlap, lost controls/content, or page-level horizontal scrolling.
- Require actual Chrome, Firefox, Safari, and Edge evidence, including keyboard
  and focus behavior, before UI merge. Engine tests supplement that evidence;
  missing browser access remains pending and blocks merge.
- Update README prerequisites, database configuration/setup, migration and reset
  procedures, dev/production startup, and test commands. Keep the existing local
  demo and validation commands reproducible.

## Boundaries and status

This is specification work on `feature/feedback-form`, created from `mvp` while
preserving existing uncommitted changes and deletions. Implementation is pending;
Prisma/Zod versions and their concrete setup commands are selected and recorded
during implementation, using the installed Next.js guides and compatible package
requirements. No dependencies are installed by creating this specification.

Reviews, the About/location page, email notifications, authentication, dashboards,
feedback moderation/listing, scheduling, hosting, deployment, and automated
changelog updates are outside this feature. See [validation.md](validation.md)
for acceptance and the merge gate. Keep changelog invocation manual.
