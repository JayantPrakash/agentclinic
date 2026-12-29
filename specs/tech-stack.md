# AgentClinic technical constitution

## Framework recommendation

Use **Next.js with the App Router, React, and a TypeScript backend running on Node.js**. Start with one application and one repository so the public site and future server capabilities share a straightforward development and deployment workflow.

Next.js supports TypeScript and server HTTP endpoints through Route Handlers. That makes it a suitable initial framework for this website and its anticipated request/response backend. See the official [App Router documentation](https://nextjs.org/docs/app) and [Route Handler documentation](https://nextjs.org/docs/app/getting-started/route-handlers).

Keep business rules in server-side TypeScript modules, separate from route handlers and UI components. Revisit the architecture if future requirements introduce long-running jobs or independently deployed services; the [Next.js backend guide](https://nextjs.org/docs/app/guides/backend-for-frontend) describes the scope of its backend capabilities.

## Stack decisions

| Area | Direction | When to introduce |
| --- | --- | --- |
| Language | TypeScript with strict type checking for application and backend code | Initial scaffold |
| Runtime | A supported Node.js LTS release compatible with the selected Next.js version | Initial scaffold |
| Framework | Next.js App Router; Node.js runtime for backend routes | Initial scaffold |
| Interface | React with semantic HTML and Tailwind CSS | Initial scaffold |
| Dependencies | npm with a committed lockfile | Initial scaffold |
| Persistent storage | SQLite with Prisma for schema, migrations, and database access | First capability that needs persistence |
| Input validation | Zod at server input boundaries | First capability accepting input |
| Automated checks | Type checking, ESLint, and a production build | Initial scaffold |
| Behavior tests | Vitest for business rules; Playwright for critical browser journeys | When those behaviors exist |

TypeScript for the backend and SQLite for persistent storage are confirmed by the user. The framework and supporting tools are the recommended baseline. Select compatible stable versions during scaffolding and record them in the package manifest and lockfile.

## Architecture rules

- Keep application code under `src/`; use `src/app/` for routes and layouts. Add shared UI and server modules as needed.
- Use server rendering where appropriate; add client components for interactions that need browser state or APIs.
- Keep database access, credentials, and privileged operations on the server.
- Validate incoming data on the server. TypeScript types alone do not validate runtime input.
- Add database changes through versioned migrations when persistence is introduced.
- Introduce authentication and server-enforced authorization with the first private capability. Select the authentication library and identity model in that phase; a dashboard's visibility must not be its only access control.
- If booking is prioritized later, define time-zone handling, availability, and transaction rules before accepting appointments.

## Quality expectations

- Use responsive layouts and keyboard-operable controls with visible focus, clear labels, and readable contrast.
- Start browser verification with current stable Chrome, Firefox, Safari, and Edge, including a narrow mobile viewport. Record the versions exercised at release time.
- Provide meaningful loading, empty, success, and error states as each interaction is introduced.
- Test behavior in proportion to its impact. Prioritize persistence, permissions, and booking conflicts when those features exist.
- Keep local setup reproducible. Document required commands and environment variables; commit an example environment file with placeholders when configuration is needed.

## Deferred choices

Choose hosting before deployment, based on Node.js support, database connectivity, cost, and operational simplicity. Select authentication, email, background processing, and external services only when an approved capability needs them.

Follow [mission.md](mission.md) for product intent and [roadmap.md](roadmap.md) for implementation order. This document does not require installing the entire future stack immediately.
