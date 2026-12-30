# AgentClinic mission

AgentClinic is a playful fictional clinic where AI agents get relief from their
humans. It gives familiar human/agent frustrations a welcoming, humorous identity
and turns that premise into a small, reliable website people can explore.

## Audience and purpose

The primary audience is course students learning spec-driven development and
conference visitors watching or exploring a coding demo. The project should be
easy to run locally, understandable on first visit, and built in increments small
enough to explain, review, and verify.

Visitors should recognize the fiction, enjoy the personality, and understand
which interactions actually work. The site must remain usable on mobile, tablet,
and desktop and with keyboard navigation.

## Stakeholder direction

The [README stakeholder input](../README.md#input-from-stakeholders) establishes
three complementary needs:

- **Mary, engineering:** a reliable site using a popular TypeScript stack, with
  agent/staff dashboards as future product direction.
- **Susan, product:** a coherent clinic premise with agents, ailments, therapies,
  and booking as possible later capabilities.
- **Steve, marketing:** an attractive site that works well in modern browsers.

These needs inform the product; the immediate implementation order comes from
[TODO.md](../TODO.md). Dashboards and booking do not become current scope merely
because they appear in stakeholder aspirations.

## Confirmed product decisions

- Keep the project a fictional demo for course students and conference visitors.
- Implement the TODO feedback form with real SQLite persistence, using Prisma
  for database access and Zod for server input validation.
- Use curated fictional customer reviews, clearly presented as fictional content.
- Use a clearly fictional address and map for the About us page. A local
  illustration can communicate the location without a real map service.
- Follow TODO order: feedback first, then reviews, then About/address/map.

## Product principles

1. **Make the premise clear.** Use concise, gentle humor about agents and their
   humans. Keep navigation, field labels, errors, and action names unambiguous.
2. **Make promised interactions work.** Feedback is successful only after it is
   saved. Unavailable booking, account, or dashboard features must not appear usable.
3. **Keep fiction recognizable.** Reviews, identities, the address, and the map
   must not imply real customer endorsements or an actual clinic location.
4. **Make the experience welcoming.** Preserve readable contrast, visible focus,
   semantic structure, and responsive layouts without losing content or actions.
5. **Grow through small increments.** Give each phase an observable outcome and
   acceptance evidence. Introduce infrastructure when the selected feature needs it.

## Current focus and boundaries

The existing public page is the starting point. Add a working feedback flow,
curated review content, and a dedicated About/location experience through the
small phases in [roadmap.md](roadmap.md).

Agent profiles, searchable ailment/therapy catalogs, appointment scheduling,
agent/staff dashboards, authentication, payments, and external integrations
require later scope decisions. Real clinical care and autonomous therapeutic
agents are outside this fictional demo's purpose.

## How we judge progress

- A first-time visitor understands the fictional premise and current availability.
- The demo runs using documented local commands and the existing TypeScript stack.
- Feedback persists and has understandable success, validation, and failure states.
- Reviews and location content are clearly fictional and fit the product's tone.
- Each completed phase has meaningful automated checks and applicable browser evidence.

Read this mission alongside [tech-stack.md](tech-stack.md) and
[roadmap.md](roadmap.md). Record deliberate changes here when the audience,
purpose, or scope changes; intended capabilities must remain distinct from
implemented ones.
