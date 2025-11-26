## Overview

This frontend implements a FuelEU Maritime compliance dashboard with four main views:

- **Routes**: list of routes with filters and baseline selection.
- **Compare**: baseline vs comparison GHG intensity, including a chart and compliance flags.
- **Banking**: Article 20 banking view with CB KPIs and bank/apply actions.
- **Pooling**: Article 21 pooling view for constructing pools and validating pool sum.

It is written in **React + TypeScript** with **TailwindCSS**, and organised using a **hexagonal architecture**.

## Architecture Summary

`src/` is split into:

- `core/domain`: pure domain models (`routes`, `compliance`, `banking`, `pooling`).
- `core/application`: use-cases and small logic units (e.g. list routes, set baseline, formula tests).
- `core/ports`: interfaces describing outbound dependencies (routes, compliance, banking, pooling).
- `adapters/infrastructure`: HTTP clients and API adapters implementing the ports.
- `adapters/ui`: React components (tabs, layout) that depend only on ports/use-cases, not on HTTP.
- `index.css`: Tailwind + base styling; `main.tsx` mounts `AppRoot`.

## Setup & Run Instructions

From the `frontend` folder:

```bash
npm install
npm run dev
```

By default, the app expects a backend at `http://localhost:4000` and reads `VITE_API_BASE_URL` if set.

## How to Execute Tests

```bash
npm run test
```

The test suite uses **Vitest** and **Testing Library**. It currently covers:

- The percent difference formula used on the Compare tab.
- Basic rendering of the app shell and tab buttons.

## Screens / Interactions

- **Routes tab**:
  - Fetches routes via `/routes` through the `RoutesPort`.
  - Allows filtering by vessel type, fuel type, and year.
  - Allows setting a baseline route via `POST /routes/:id/baseline`.
- **Compare tab**:
  - Fetches comparison data via `/routes/comparison`.
  - Uses target intensity of `89.3368 gCO₂e/MJ`.
  - Shows baseline vs comparison table, % difference, and a Recharts bar chart.
- **Banking tab**:
  - Reads CB snapshot via `/compliance/cb?shipId&year`.
  - Fetches bank records and uses `POST /banking/bank` and `POST /banking/apply`.
  - Disables actions when CB ≤ 0 and displays API errors.
- **Pooling tab**:
  - Constructs payloads for `POST /pools` with member CBs.
  - Shows a pool sum badge (red/green) and disables create when sum < 0.

For concrete backend request/response payloads, see the backend implementation or API documentation.

