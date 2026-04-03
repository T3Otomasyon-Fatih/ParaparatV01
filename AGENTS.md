# AGENTS.md

## Cursor Cloud specific instructions

This is a **frontend-only** React + TypeScript app (Paraparat — a Turkish-language financial dashboard). There is no backend, database, or external service dependency.

### Services

| Service | Command | Port | Notes |
|---------|---------|------|-------|
| Vite Dev Server | `npm run dev` | 5173 | Add `-- --host 0.0.0.0` to expose outside localhost |

### Key commands

See `package.json` scripts. Summary:

- **Dev server**: `npm run dev`
- **Lint**: `npm run lint` (ESLint, zero config needed)
- **Build**: `npm run build` (runs `tsc -b && vite build`)
- **Preview prod build**: `npm run preview`

### Auth flow (demo)

The login at `/login` accepts any username (≥3 chars) + password (≥4 chars). Auth state is in-memory React context only — no persistence across page reloads.
