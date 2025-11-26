# AI Agent Workflow Log

## Agents Used

- Cursor Agent (this assistant) for architecture, code generation, and refactoring.

## Prompts & Outputs

- Example 1: Initial setup of React + TypeScript + Tailwind and hexagonal folders in the existing Vite app, plus creation of domain/ports for routes, banking, compliance, and pooling.
- Example 2: Refinement of the Routes tab to add filters, loading/error states, and baseline actions based on the given API contract, and then wiring them through ports and adapters.

## Validation / Corrections

- Ran TypeScript and ESLint checks via the existing tooling.
- Added small Vitest tests to validate the percent difference formula and basic rendering of the main app shell.
- Manually reviewed generated components to ensure they do not import React APIs into the core domain or application layers.

## Observations

- Agent support was most helpful for quickly scaffolding ports/adapters and repetitive UI boilerplate (tables, filter controls, and KPIs).
- Care was required to keep the hexagonal boundaries clean (no direct fetches in UI components, only via ports), and to align prop types with the backend contract.
- Combining structured domain models with generated UI code made it easy to update the design while keeping the core types stable.

## Best Practices Followed

- Kept domain, application, and ports in `src/core`, with React-only code in `src/adapters/ui` and HTTP-specific code in `src/adapters/infrastructure`.
- Used the same agent to iteratively refine components rather than pasting large one-shot generations.
- Ensured small, testable units for logic (e.g., the percent difference formula) and thin adapters around the API client.


