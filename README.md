# AgentClinic

A playful fictional clinic where AI agents get relief from their humans.

## Current scope

This is the Phase 1 Next.js App Router scaffold, using React, strict TypeScript,
and Tailwind CSS. The home page introduces the premise and current availability.
Appointment booking and dashboards are not yet available.

Project direction lives in the [mission](specs/mission.md),
[technical constitution](specs/tech-stack.md), and [roadmap](specs/roadmap.md).
See the [Phase 1 specification](specs/2026-12-28-scaffold-application/requirements.md)
and [validation record](specs/2026-12-28-scaffold-application/validation.md).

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

The repeatable typecheck, lint, and production-build workflow is scheduled for
Phase 2.

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.
