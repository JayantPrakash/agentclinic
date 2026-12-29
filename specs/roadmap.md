# AgentClinic roadmap

## Working agreement

Deliver small phases with an observable result. Finish the completion check for the current phase before beginning the next. Split any phase further if it becomes difficult to review as one change.

The current focus is the foundation and public identity. Ailment and therapy catalogs, booking, and agent/staff dashboards remain future direction; they are not the current implementation focus or a committed first-release bundle.

## Foundation sequence

| Phase | Small increment | Complete when |
| --- | --- | --- |
| 0 | Establish the constitution | Mission, stack recommendation, and implementation order are documented in `specs/`. |
| 1 — Complete | Scaffold the application | A minimal Next.js app using TypeScript runs locally, with setup commands recorded in the README. |
| 2 | Add repeatable checks | Type checking, linting, and a production build pass through documented commands. |
| 3 | Define visual primitives | Typography, colors, spacing, focus styling, and a small set of reusable controls form a consistent visual sample. |
| 4 | Build the public page structure | A responsive page shell with a clear heading, content areas, and navigation works at wide and narrow widths. |
| 5 | Add AgentClinic's identity | Concise copy introduces the fictional clinic and its personality; visible actions match implemented behavior. |
| 6 | Verify the foundation | Keyboard access, readability, layout, and browser rendering are checked against the targets in `tech-stack.md`; observed issues are resolved. |
| 7 | Select one next capability | Its user, intended outcome, scope, and acceptance criteria are recorded before feature implementation begins. |

## Current implementation status

Phase 0 is documented. Phase 1 is marked complete at the user's request on
2026-12-28. The scaffold, shared header/main/footer layout, setup documentation,
dependencies, and lockfile are implemented. Clean offline installation and a
one-off TypeScript check passed.

Local/browser acceptance checks and Git integration remain outstanding; the
completion designation records the user's decision, not additional verification.
This session cannot write `.git` or listen on the development-server port. See the
[Phase 1 validation record](2026-12-28-scaffold-application/validation.md).
Phases 2–7 remain future work.

## After the next capability is selected

Keep the same small-step approach. Add only the foundations required by that capability, in this order where applicable:

1. Define the behavior and minimal data contract.
2. Add persistence and verify a migration, write, and read if storage is required.
3. Add identity and server-side access rules if private data or staff actions are involved.
4. Implement one server operation with input validation and failure behavior.
5. Connect one usable interface flow, including its feedback states.
6. Verify the flow and relevant failure cases before expanding it.

## Future candidates

- Agent profiles and agent-facing access.
- Ailment and therapy discovery.
- Appointment availability and booking.
- A minimal agent dashboard.
- A minimal staff dashboard.

Order these candidates when product priorities are chosen. Add separate small phases at that point rather than starting the whole list together.

## Release preparation

Once the intended release scope is agreed and implemented, schedule separate phases for deployment configuration, a staging smoke check, and release verification. Include migration and recovery checks if persistent data exists. Choose hosting and any external services when preparing that work.

Use [mission.md](mission.md) to resolve scope questions and [tech-stack.md](tech-stack.md) to guide implementation choices. Update this roadmap as decisions become concrete; listing a phase does not mean it has been completed.
