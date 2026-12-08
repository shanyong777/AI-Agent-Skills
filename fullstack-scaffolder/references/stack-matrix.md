# Stack Selection Matrix

Use this matrix during **Gate 1** to select the right default preset instead of over-engineering.

## Preset Comparison

| Dimension | Preset A: Unified TS Full-Stack | Preset B: AI & Data Hybrid | Preset C: Lightweight Edge / SPA |
|---|---|---|---|
| **Best For** | SaaS apps, dashboards, B2B tools, marketplaces | AI agents, RAG pipelines, ML inference, heavy Python processing | Internal tools, static-first apps, fast MVPs, widgets |
| **Frontend** | Next.js (App Router) + Tailwind CSS | Next.js (App Router) + Tailwind CSS | Vite + React 19 + Tailwind CSS |
| **Backend / API** | Next.js Route Handlers / Server Actions | FastAPI (Python 3.12+) + Pydantic v2 | Hono (Node / Cloudflare Workers) |
| **Database & ORM** | PostgreSQL + Drizzle ORM (or Prisma) | PostgreSQL + `pgvector` + SQLAlchemy 2.0 + Alembic | SQLite / Turso + Drizzle ORM |
| **Auth** | Auth.js v5 / Clerk / Better Auth | JWT + OAuth2 (shared session or BFF proxy) | Clerk / Supabase Auth |
| **Testing** | Vitest + Playwright | Vitest (FE) + Pytest + httpx (BE) | Vitest + Testing Library |
| **Primary Deploy** | Vercel / Docker + Fly.io | Vercel (FE) + Cloud Run / Railway / Docker (BE) | Cloudflare Pages / Netlify |

## Selection Heuristics

- **Choose Preset A** unless the user specifically needs Python libraries (PyTorch, LangGraph, Pandas, PDF/CV processing) or long-running background workers.
- **Choose Preset B** when Python is a first-class requirement (ML/AI orchestration, scientific data, complex ETL). Keep frontend and backend in a single monorepo (`apps/web` + `apps/api`) with a shared OpenAPI schema.
- **Choose Preset C** when SSR/SEO is unnecessary, cold start latency matters most, or deployment targets edge runtimes.

## Anti-Patterns to Reject

- Do **not** add Kubernetes, Terraform, or microservices for a greenfield MVP.
- Do **not** split into separate Git repositories for frontend and backend unless separate teams with independent release cadences already exist.
- Do **not** install both Redux and Zustand, or mix CSS Modules with Tailwind unless migrating legacy code.
