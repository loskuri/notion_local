# AI Workspace — CLAUDE.md

AI-native productivity SaaS. Portfolio project. Owner: Gael Garcia.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + TypeScript + TanStack Router v1 (file-based) + TanStack Query + TailwindCSS + shadcn/ui + Framer Motion + Vite |
| Backend | FastAPI + Python 3.12 + SQLAlchemy 2.0 async + Alembic + Pydantic v2 |
| Database | PostgreSQL 16 |
| AI | Ollama (dev) / Groq API (prod) — abstracted via `AIProvider` |
| Monorepo | Turborepo + pnpm workspaces |
| Package mgr (Python) | uv |

## Monorepo structure

```
apps/web/          React + Vite frontend
apps/api/          FastAPI backend
packages/types/    OpenAPI-generated TypeScript types (shared)
packages/config/   Shared ESLint / Prettier / TS configs
infra/docker/      Postgres init, nginx config
specs/             OpenAPI spec (future: contract-first)
```

## Quick start (local dev)

```bash
# 1. Start infra
docker compose -f docker-compose.dev.yml up -d

# 2. Install JS deps
pnpm install

# 3. Start frontend
pnpm --filter @ai-workspace/web dev

# 4. Start backend (new terminal)
cd apps/api
uv sync
uv run uvicorn app.main:app --reload

# 5. Run DB migrations
cd apps/api
uv run alembic upgrade head
```

Frontend → http://localhost:5173  
API → http://localhost:8000  
API docs → http://localhost:8000/docs

## Environment

Copy `.env.example` → `.env` and fill in secrets.

## Key architecture decisions

- **Single FastAPI service** — no separate `ai-service`. AI logic is in `app/services/ai_provider.py` via `AIProvider` ABC. Switch between Ollama and Groq with `AI_PROVIDER=` env var.
- **Type-safe API client** — `packages/types/src/openapi.d.ts` is auto-generated from FastAPI's `/openapi.json`. After backend changes, run `pnpm --filter @ai-workspace/types generate` (requires API running).
- **File-based routing** — TanStack Router generates `src/routeTree.gen.ts` on `vite dev`. Never edit this file manually.
- **Auth** — JWT stored in `localStorage`. `useAuthStore` (Zustand) holds user state. `apiClient` (openapi-fetch) attaches Bearer token automatically.
- **Python packaging** — uses `uv`, not pip/poetry. Always run Python commands with `uv run`.

## Testing

```bash
# Frontend
pnpm --filter @ai-workspace/web test

# Backend
cd apps/api && uv run pytest

# With coverage
cd apps/api && uv run pytest --cov=app
```

## Common tasks

```bash
# Regenerate OpenAPI types (API must be running)
pnpm --filter @ai-workspace/types generate

# Add a shadcn component (run in apps/web)
pnpm dlx shadcn@latest add button

# Create a new Alembic migration
cd apps/api && uv run alembic revision --autogenerate -m "description"

# Apply migrations
cd apps/api && uv run alembic upgrade head

# Lint Python
cd apps/api && uv run ruff check . --fix

# Format Python
cd apps/api && uv run ruff format .
```

## CI

GitHub Actions at `.github/workflows/ci.yml`:
- Frontend: typecheck → lint → test → build
- Backend: ruff lint → ruff format → mypy → pytest
- Docker: build validation on merge to main/staging

## Deployment targets

- Frontend → Vercel
- Backend → Railway or Fly.io
- DB → Neon or Supabase
