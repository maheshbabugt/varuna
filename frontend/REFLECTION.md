## Reflection on Using AI Agents for the Frontend

Using an AI agent to build this frontend significantly accelerated the setup and iteration cycle. The agent handled repetitive tasks such as configuring TypeScript, Tailwind, Vitest, and scaffolding the hexagonal folder structure, leaving more time to focus on the domain concepts of FuelEU Maritime (routes, CB, banking, pooling).

The main efficiency gain was in quickly generating boilerplate for ports, adapters, and React components: once the domain types and ports were defined, most screens (Routes, Compare, Banking, Pooling) could be produced and refined via short prompts. Manual work was still necessary to keep the boundaries clean (no React in the core, no HTTP in the UI) and to cross‑check that props and types matched the described backend contract.

There were also places where the agent would have hallucinated or over‑complicated things (e.g. inventing extra fields, adding unused hooks, or mixing domain and UI), so I relied on small iterations, linting, and occasional hand simplification instead of accepting large generated chunks at once. Writing a couple of focused tests (for the percent difference formula and the main app shell) helped validate that the key behaviours match the brief.

If I repeated this exercise, I would invest more in property‑based tests around the CB and pooling rules once the backend is in place, and I would use the agent more for test generation and refactoring than for initial UI styling. Overall, the agent was most effective as a fast “pair programmer” for structured boilerplate, with deliberate human review on domain‑heavy or regulation‑sensitive aspects.


