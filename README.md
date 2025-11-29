# Deep Blue PMVS Frontend

A production-ready React application for the Personnel Management & Verification System.

## Features
- **Role-Based Access Control**: Admin, HR, Operations, Finance views.
- **Security**: JWT Authentication, MFA flow, HttpOnly cookie readiness.
- **Offline Capabilities**: Queue-based check-in system for field operations.
- **Visualization**: Interactive maps (Leaflet) and charts (Recharts).
- **Responsive**: Mobile-first design for field agents, desktop-optimized for command center.

## Tech Stack
- React 18 + TypeScript
- Tailwind CSS (Deep Blue Theme)
- Axios (API Client)
- React Router DOM (Routing)
- React Query / Context (State)

## Development
1. `yarn install`
2. `yarn run dev`
3. Visit `http://localhost:5173`

## Deployment (IIS)
1. Run `yarn build`.
2. Copy the contents of `dist/` to your IIS website root.
3. Ensure `web.config` is present in the root to handle SPA routing (Rewrite rules).
4. Configure IIS to serve `.json` and `.webmanifest` mime types if missing.

## Project Structure
- `/src/components`: Reusable UI atoms and molecules.
- `/src/pages`: Route views.
- `/src/context`: Global state (Auth).
- `/src/lib`: Utilities and API client.
- `/src/hooks`: Custom hooks (e.g., `useOfflineQueue`).
