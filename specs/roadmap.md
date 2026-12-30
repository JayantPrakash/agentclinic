# AgentClinic roadmap

## Source and working agreement

Follow [TODO.md](../TODO.md) for priority: **Now — feedback form; Next — customer
reviews, then an About us page with an address and map**. Follow
[mission.md](mission.md) for the fictional demo audience and
[tech-stack.md](tech-stack.md) for the technical and quality rules.

Deliver very small phases with observable outcomes. Finish and verify the
current phase before expanding it. Split a phase further if it becomes difficult
to explain or review as one change. The phases below are planned work, not
completion claims.

## Existing baseline

The repository already contains the responsive public page, shared layout,
in-page navigation, local illustration, Vitest and Playwright suites, and local
typecheck/lint/test/build commands. Extend that foundation rather than resuming
the old scaffold sequence. Feedback persistence, customer reviews, and a dedicated
About/location page are not implemented.

Outstanding actual-browser/zoom evidence remains a verification obligation;
existing engine tests and source code must not be treated as proof that the
four-browser gate has passed.

## Now: feedback form

| Phase | Small increment | Complete when |
| --- | --- | --- |
| 1 | Specify the feedback contract | The intended visitor, form fields and limits, success meaning, retention, and acceptance cases are documented in a feature spec. |
| 2 | Add local feedback persistence | Prisma and SQLite are configured; a versioned migration creates the agreed schema; an isolated test can write and read a record. Local setup is documented. |
| 3 | Accept validated feedback on the server | A Zod-validated server operation saves valid submissions, rejects invalid input without a write, and returns a truthful failure when storage fails. |
| 4 | Connect an accessible feedback form | A reachable, labeled form submits to that operation and provides pending, saved, validation-error, and failure/retry states without losing user input unnecessarily. |
| 5 | Verify the feedback demo | Vitest covers validation and persistence; a browser journey verifies invalid and saved submissions and failure recovery; local validation and applicable four-browser responsive checks pass with recorded evidence. |

Feedback remains the current feature until its end-to-end acceptance passes.
Successful submission means the feedback is persisted in SQLite. An email
integration, public feedback listing, and a staff dashboard are outside this flow.

The feedback contract is now specified on branch `feature/feedback-form` in
[requirements.md](2026-12-29-feedback-form/requirements.md). Its
[numbered plan](2026-12-29-feedback-form/plan.md) maps phases 1–5, and
[validation.md](2026-12-29-feedback-form/validation.md) defines the merge gate.
The agreed scope is an anonymous message on `/feedback`, retained in SQLite
across restarts until an explicit developer reset. Implementation phases 2–5
and feedback validation remain pending.

## Next: curated fictional customer reviews

| Phase | Small increment | Complete when |
| --- | --- | --- |
| 6 | Define the review content | A small set of original fictional reviews and fictional identities is curated locally; placement, labels, and acceptance criteria are recorded in its feature spec. |
| 7 | Display the reviews | A public reviews section renders the curated content consistently with the site, with readable responsive cards and a clear fictional-content label. |
| 8 | Verify the review experience | Content/semantic tests pass; keyboard and four-browser responsive checks show readable, complete content with no implication of real endorsements or a public review-submission service. |

Use maintained local content for these reviews. Public review submissions,
moderation tools, user accounts, and rating aggregation require separate decisions.

## Next: About us, fictional address, and map

| Phase | Small increment | Complete when |
| --- | --- | --- |
| 9 | Specify the About/location content | The clinic story, page route, fictional address, map concept, navigation, and acceptance criteria are agreed in its feature spec. |
| 10 | Add the About page and navigation | A dedicated page tells the fictional clinic's story and can be reached from the existing site; navigation and document metadata work. |
| 11 | Add the fictional address | The agreed address appears as readable, clearly fictional location content at mobile and desktop widths. |
| 12 | Add the local illustrated map | A responsive local map illustration depicts that fictional location, with accompanying text that explains it without relying on the visual. No map provider or API key is required. |
| 13 | Verify the About/location journey | Tests, links, metadata, keyboard access, and four-browser responsive/zoom checks pass; the final page and README describe the demo accurately. |

## Feature workflow and completion

- Before implementing each TODO feature, interview the user about its remaining
  decisions and create `specs/YYYY-MM-DD-feature-name/` with `requirements.md`,
  `plan.md`, and `validation.md`. Use numbered task groups and explicit acceptance
  evidence. The small phases above can be groups within that feature's plan.
- Keep `npm run validate` passing, including zero ESLint errors/warnings and a
  nonempty Vitest suite. Add meaningful behavior and integration coverage as each
  capability appears; use temporary SQLite databases for automated persistence tests.
- Verify changed browser journeys with Playwright and complete applicable
  responsive, keyboard, and actual named-browser checks from the technical
  constitution. Record commands, versions, outcomes, and issues before merge.
- A blocked or unexecuted check stays pending. Keep implemented, verified, and
  planned work distinct when updating this roadmap.
- Update setup instructions when a phase introduces configuration or storage.
  Invoke the changelog skill manually before merging; no automatic commit, push,
  deployment, or changelog hook is part of these phases.

## Later product direction

Agent profiles, ailment/therapy catalogs, appointment availability and booking,
agent dashboards, and staff dashboards remain stakeholder aspirations beyond the
current TODO sequence. Select one capability and write its feature spec before
introducing its data model, authentication, or interface.

Hosting, staging, deployment, and public release should be separate small phases
when requested. Do not infer them from completion of a local demo.
