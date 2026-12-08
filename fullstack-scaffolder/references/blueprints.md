# Canonical Directory Blueprints

## Preset A — Unified TypeScript Full-Stack (Next.js App Router)

```text
<project-name>/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── app/
│   │   ├── (marketing)/          # Public landing, pricing, docs routes
│   │   ├── (dashboard)/          # Authenticated app layout & pages
│   │   ├── api/
│   │   │   └── health/route.ts   # Readiness & liveness probe
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                   # Primitive stateless UI components
│   │   └── layout/               # Sidebar, Topbar, ThemeProvider
│   ├── features/
│   │   └── <domain>/             # Feature-scoped components, hooks, actions, schemas
│   ├── lib/
│   │   ├── env.ts                # Zod-validated environment variables
│   │   ├── db/
│   │   │   ├── index.ts          # Connection pool singleton
│   │   │   └── schema.ts         # Drizzle/Prisma schema definitions
│   │   ├── auth.ts               # Auth helper & session guard
│   │   └── logger.ts             # Structured JSON logger
│   └── types/
│       └── index.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Preset B — AI & Data Hybrid Monorepo (Next.js + FastAPI)

```text
<project-name>/
├── .github/workflows/ci.yml
├── apps/
│   ├── web/                      # Next.js App Router frontend
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── api/                      # FastAPI Python backend
│       ├── app/
│       │   ├── main.py           # App factory, CORS, lifespan hooks
│       │   ├── core/
│       │   │   ├── config.py     # pydantic-settings BaseSettings
│       │   │   └── logging.py
│       │   ├── api/v1/
│       │   │   ├── router.py
│       │   │   └── endpoints/
│       │   ├── domain/           # Pure business logic & schemas
│       │   └── infra/            # DB repositories, LLM clients, queues
│       ├── tests/
│       ├── pyproject.toml
│       └── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Module Boundary Rules

1. `components/ui/` must NEVER import from `features/` or `lib/db/`.
2. Database queries belong exclusively in server-side service/repository modules, never inside React client components.
3. External API clients (Stripe, OpenAI, Resend) must be wrapped behind thin adapters in `lib/` or `infra/` so they can be mocked cleanly in unit tests.
