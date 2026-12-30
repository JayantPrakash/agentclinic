# Feedback form validation and merge criteria

Validate [requirements.md](requirements.md) as implemented through the numbered
groups in [plan.md](plan.md). Follow [the mission](../mission.md) and
[technical constitution](../tech-stack.md). Successful feedback means a committed
anonymous message that persists across restarts until an explicit developer reset.

## Acceptance checks

| Check | Procedure | Passing result |
| --- | --- | --- |
| Reproducible setup | Follow README in a clean checkout or isolated final-source copy; install locked packages, generate the client, and apply migrations. | The configured SQLite file and schema are created without manual manifest repair or destructive resets. Runtime and migration paths resolve consistently. |
| Route and navigation | Open `/feedback` directly and through the header. Follow home-section, brand, footer, and skip links from both routes. | Correct metadata, one main/primary heading, working destinations, and no broken page-local home anchors on `/feedback`. |
| Message boundaries | Submit empty/missing/non-string input, whitespace-only text, 1 and 2,000 trimmed code units, and 2,001 trimmed code units; include non-ASCII examples. | Server validation accepts exactly the agreed bounds, rejects invalid types/lengths without a write, and applies consistent trimming/counting. |
| Normalized persistence | Submit a valid message with leading/trailing whitespace and internal line breaks. Inspect the isolated database. | One record stores the trimmed message with internal content intact, a generated ID, and a server timestamp. No visitor identity fields are stored. |
| Truthful confirmation | Delay and then complete the repository insert in a controlled test. | Pending is announced, repeat submission is disabled, and success appears only after commit; the field clears on confirmed success. |
| Invalid form state | Submit invalid input through the UI and bypass client checks in server-layer tests. | Clear associated field errors and focus guidance appear; text is retained and the server still rejects invalid input without inserting. |
| Storage failure and retry | Cause a known insert failure through an isolated fixture/dependency seam, then restore storage and retry. | A safe failure is shown without raw SQL/paths or false success; the text remains available and retry can save it. No record exists from the known failed insert. |
| Interrupted response | Fail a controlled submission request/response and exercise retry. | The UI retains the text and reports an unconfirmed save rather than asserting an unknown database outcome. It recovers without a page crash. |
| Repeat submission | Hold a request pending and attempt repeat clicks; after completion submit the same text intentionally as a new request. | Pending repeat clicks do not dispatch concurrent submissions. Each later accepted request may create a new record. |
| Durable retention | Save into a temporary database, stop the app/client, start it again against the same file, and inspect the record; repeat non-destructive setup/build steps. | Saved feedback remains intact. No session-start purge, automatic expiry, build cleanup, or validation run deletes demo data. |
| Explicit reset | Follow the documented developer reset against a disposable database containing a known record. | The procedure identifies its target and requires deliberate confirmation. Only that explicitly reset demo database is cleared/reinitialized; no public reset action exists. |
| Data exposure | Inspect page/action responses, client bundles/imports, and available routes. | No public feedback read/list/lookup or admin endpoint exists; Prisma/database configuration stays server-side and responses contain only needed form state. |
| Local automated gate | Run `npm run validate` on final source. | Typecheck, zero-error/zero-warning ESLint, a nonempty Vitest suite, and production compilation pass without resetting demo data. |
| Browser integration | Run the documented Playwright suite using isolated migrated databases. | New feedback journeys and existing public-site journeys pass; records are verified through test-side access, and test failures do not require public debug endpoints. |
| Four-browser responsive acceptance | Complete the named-browser matrix below, including keyboard and form states. | All required browser/viewport/zoom checks pass with versioned evidence. |
| Documentation and diff | Follow setup, migration/reset, dev/production and testing instructions; inspect ignore rules and `git diff --check`. | Commands are reproducible, database/generated files are ignored, and the reviewed diff matches the agreed feature scope. |

## Test isolation and evidence

Vitest should cover normalization/bounds, server results, repository integration,
and form transitions. Use real temporary SQLite files for migration, write/read,
and retention tests. Test storage failures through controlled dependencies or
isolated configuration. Never use or reset the developer demo database in tests.

Playwright must cover reaching the page, labeled controls, invalid input, valid
save, pending/repeat-click behavior, confirmation, retry, cross-page navigation,
and keyboard access. Test-side database inspection must confirm persistence;
browser success text alone is insufficient. Do not expose database inspection or
failure switches as public application routes/actions to facilitate testing.

Record exact isolation and reset procedures. The retention test must close the
previous process/connection and reopen the same database, establishing persistence
beyond an in-memory mock or a single request.

## Required responsive and named-browser matrix

Exercise both `/` and `/feedback` in the current stable release of each named
browser. Include ready, validation-error, pending, saved, and recoverable-error
states on the feedback page. Record actual browser/version, OS, viewport dimensions,
zoom, keyboard observations, and any issue plus its passing rerun.

| Scenario | Procedure | Chrome | Firefox | Safari | Edge |
| --- | --- | --- | --- | --- | --- |
| Small mobile | 320 × 568 viewport | Pending | Pending | Pending | Pending |
| Mobile | 375 × 812 viewport | Pending | Pending | Pending | Pending |
| Tablet | 768 × 1024 viewport | Pending | Pending | Pending | Pending |
| Desktop | 1280 × 800 viewport | Pending | Pending | Pending | Pending |
| Landscape/short heights | 812 × 375 and 1024 × 768 | Pending | Pending | Pending | Pending |
| Intermediate widths | Resize between 320px and 1280px | Pending | Pending | Pending | Pending |
| Native zoom | Start at 1280px wide, apply 200% browser zoom, and record the resulting CSS viewport | Pending | Pending | Pending | Pending |

Check that navigation wraps, labels and long messages/errors remain readable,
and no content or actions are lost through overlap, clipping, or page-level
horizontal scrolling. Verify vertical access in short viewports, visible focus,
logical Tab/Shift+Tab order, skip-link focus into the main content, textarea/error
associations, and announced pending/results. Do not rely on color or hover alone.

Playwright engine runs and jsdom tests supplement this matrix; they do not replace
actual named-browser evidence or native browser zoom. Missing browser access
remains pending and blocks merge rather than reducing the required coverage.

## Evidence to record during implementation

- Reviewed feature diff or implementation commit, distinguishing prior work.
- Node.js/npm, Next.js, Prisma/client, Zod, Vitest, and Playwright versions used.
- Install/configuration/migration/client-generation commands and clean-start outcomes.
- Database location/override rules, record verification, restart retention, and
  explicit reset results, all with test data kept separate from demo data.
- `npm run validate` and browser commands, exit statuses, test/file counts, and
  failure-case results. Identify unexecuted or blocked cases explicitly.
- Named-browser/version/OS matrix, viewport/zoom evidence, keyboard/status/error
  observations, and resolved issues; screenshots where useful.
- Confirmation that README setup works and no public read/reset/debug operation,
  identity collection, or deferred product capability was introduced.

## Merge gate and current status

The feature is ready to merge only when all applicable acceptance checks pass
against the final implementation and evidence is recorded here. Resolve introduced
type errors, lint errors/warnings, failing tests/builds, lost/incorrect feedback,
broken navigation, inaccessible states, or responsive regressions first. Required
named-browser checks cannot be replaced by a passing engine subset.

The user interview and specification are complete on 2026-12-29. Implementation,
dependency installation, database setup, and every feedback acceptance check
remain pending. Existing public-site results do not establish feedback readiness.
Do not mark roadmap phases 2–5 implemented by creating these files. Invoke the
changelog skill manually before merge; this specification does not authorize
commits, pushes, public deployment, or a merge.
