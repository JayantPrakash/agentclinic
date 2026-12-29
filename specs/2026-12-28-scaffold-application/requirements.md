# Phase 1: Scaffold the application

## Context

The next increment in [the roadmap](../roadmap.md) is Phase 1: a minimal Next.js application using TypeScript that runs locally, with setup commands in the README. Phase 0's constitution documents are present; no application scaffold exists yet.

Follow [the mission](../mission.md) for the playful fictional clinic premise and small, verifiable increments. Follow [the technical constitution](../tech-stack.md) for the application structure and stack.

## Intended user and outcome

A course student or developer preparing a demo can install the project, start it locally, and open a minimal AgentClinic home page using the README alone. Visitors can understand the fictional clinic premise and the site's current availability. This foundation supports later visual and product work.

## Agreed scope

- Create one Next.js App Router application using React and strict TypeScript, including TypeScript for any future backend code.
- Keep application code under `src/`, with routes and layouts under `src/app/`.
- Configure Tailwind CSS for later interface work.
- Use npm and include its lockfile.
- Select compatible stable dependency versions and a supported Node.js LTS release at implementation time; record dependencies in the package manifest and runtime requirements in the README.
- Provide the minimal AgentClinic home page described below.
- Provide a shared main layout composed of Header, Main, and Footer subcomponents, each defined in its own file as specified below.
- Document prerequisites, installation, development startup, local URL, and how to stop the server in the README. Preserve the existing stakeholder context.

## Shared layout components

- Define the shared layout in `src/components/layout/MainLayout.tsx` and use it from `src/app/layout.tsx`.
- Define each subcomponent in its own file: Header in `src/components/layout/Header.tsx`, Main in `src/components/layout/Main.tsx`, and Footer in `src/components/layout/Footer.tsx`.
- Import and compose those three subcomponents in MainLayout in header, main, footer order.
- Each subcomponent owns its corresponding semantic HTML element. Main receives the page content as children and provides the page's single `main` landmark.
- Keep layout styles in `src/components/layout/MainLayout.module.css`, import the stylesheet in the components that use it, and link to it from the implementation plan.

## Minimal home page

- Serve the page at `/` with a document title identifying AgentClinic and one clear primary heading.
- Include concise welcome copy explaining that AgentClinic is a playful fictional clinic where AI agents get relief from their humans.
- Clearly state that the site is an initial foundation and appointment booking is not yet available.
- Use a semantic main content area, readable text, and simple spacing. Content must remain readable without horizontal scrolling at a representative narrow mobile width and a wide desktop width.
- Any visible links or actions must work and have clear labels. Booking and dashboard controls are outside this scope.
- Keep the page minimal; a navigation system, reusable visual primitives, and polished marketing sections belong to later phases.

## Decisions confirmed by the user

- Keep this feature limited to the scaffold described above.
- Include a shared MainLayout with Header, Main, and Footer subcomponents defined in their own files and an imported layout stylesheet.
- Organize implementation into runtime/dependencies, application scaffold, minimal AgentClinic home page, README setup, and verification task groups. The home page has its own task group as requested.
- Initialize Git locally and use branch `feature/scaffold-application`.
- Use `specs/2026-12-28-scaffold-application/` for this specification.
- Apply the Phase 1 validation criteria in [validation.md](validation.md). The repeatable typecheck, lint, and production-build workflow belongs to Phase 2.

## Boundaries

Visual primitives, polished responsive page structure, full public identity copy, and comprehensive foundation browser verification remain later roadmap phases. This increment includes the basic shared header/main/footer layout, home page content, and readability checks defined above. Agent profiles, ailment and therapy catalogs, booking, dashboards, persistence, authentication, server operations, deployment, and integrations are outside this increment. Do not introduce infrastructure for those future capabilities.

## Specification status

This specification records agreed future implementation work; it does not mark Phase 1 complete. Implementation is organized in [plan.md](plan.md), with observable acceptance evidence defined in [validation.md](validation.md).

Git initialization was attempted during specification creation but the environment rejected writing `.git` with `Operation not permitted`. The requested branch has not been created. Initialize Git and create the branch when repository metadata is writable.
