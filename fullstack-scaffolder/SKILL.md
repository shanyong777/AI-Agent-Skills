---
name: fullstack-scaffolder
description: Architect and scaffold production-ready modern full-stack web applications with opinionated project structure, strict TypeScript/Python typing, authentication, database schemas, Docker, CI/CD, and testing baselines. Use when starting a new web app, SaaS MVP, internal tool, or full-stack API + frontend monorepo from scratch.
license: MIT
metadata:
  version: "1.0.0"
  author: shanyong777
  category: architecture-and-scaffolding
---

# Full-Stack Scaffolder

Design, validate, and generate production-grade full-stack web applications with zero boilerplate bloat, clean architectural boundaries, and ready-to-run local + CI environments.

## Core Philosophy

1. **Architecture before files.** Never emit a directory tree until the data model, auth boundary, deployment target, and stack trade-offs are locked in.
2. **Vertical slices over horizontal soup.** Group domain logic by feature (`features/billing`, `features/auth`) while keeping cross-cutting primitives (`lib/db`, `lib/env`, `components/ui`) thin and explicit.
3. **Fail fast at startup.** Every scaffold MUST validate environment variables with a schema (`zod` or `pydantic-settings`) on boot—never fail silently with `undefined` at runtime.
4. **Runnable on minute one.** Every generated project must include `.env.example`, `.gitignore`, reproducible dependency lock instructions, a working health check endpoint, at least one smoke test, and a `README.md` with exact setup commands.

---

## When to Use

- Bootstrapping a new SaaS web app, dashboard, marketplace, or AI wrapper.
- Standing up a Next.js + Prisma/Drizzle + PostgreSQL full-stack app.
- Standing up a decoupled React/Next.js frontend + FastAPI/Go backend monorepo.
- Standardizing an existing prototype into a maintainable production structure.

**Do NOT use for:**
- Single-file scripts or quick throwaway prototypes (use a minimal script instead).
- Adding a small isolated feature to an established repository with its own conventions.

---

## Execution Workflow

Follow these 5 gates in order. Do not skip directly to code generation.

### Gate 1 — Requirements & Stack Discovery

Before writing any code, clarify or infer (and state assumptions for) these 6 dimensions using [`references/stack-matrix.md`](references/stack-matrix.md):

1. **Product archetype:** SaaS dashboard, AI app, content/marketing site, real-time collaborative app, or internal admin tool.
2. **Stack preset:**
   - **Preset A (Unified TS Full-Stack — Default):** Next.js App Router + TypeScript + Tailwind CSS + Drizzle/Prisma + PostgreSQL + NextAuth/Clerk.
   - **Preset B (AI & Data Hybrid):** Next.js App Router frontend + FastAPI (Python 3.12+, Pydantic v2, SQLAlchemy 2.0) backend + PostgreSQL/pgvector + Redis.
   - **Preset C (Lightweight Edge / Static-First):** Vite + React 19 + Tailwind CSS + Hono API + SQLite/Turso or Supabase.
3. **Auth & tenancy:** Single-user, standard email/OAuth, or multi-tenant B2B organizations with RBAC.
4. **Data & async jobs:** Relational only, vector search (`pgvector`), file uploads (S3/R2), or background queues.
5. **Deployment target:** Vercel, Docker/VPS, Fly.io, Cloud Run, or AWS ECS.
6. **Quality floor:** Typecheck, lint, unit tests, and GitHub Actions CI.

### Gate 2 — Architecture Blueprint

Draft a concise Architecture Decision Record (ADR) before scaffolding. Include:
- **System topology** (services, databases, external APIs, trust boundaries)
- **Directory tree** (exact folders and responsibilities — see [`references/blueprints.md`](references/blueprints.md))
- **Core domain entities** (tables, keys, indexes, and timestamps)
- **API contract** (route map with HTTP methods, request/response shapes, auth requirements)

### Gate 3 — Foundation First (Config & Contracts)

Generate the structural backbone before feature code:
1. Package manifests (`package.json` / `pyproject.toml`), strict compiler configs (`tsconfig.json` with `strict: true`, `noUncheckedIndexedAccess: true`).
2. Typed environment loader (`src/lib/env.ts` or `app/core/config.py`) + `.env.example`.
3. Comprehensive `.gitignore` tailored to the stack.
4. Database client & initial schema with migration commands.
5. Shared error envelope & structured logger.

### Gate 4 — Vertical Slice Implementation

Implement one complete, working end-to-end vertical slice (e.g., Health Check + Auth Session + Primary Resource CRUD + UI Shell):
- Follow [`templates/api-contract.md`](templates/api-contract.md) for consistent REST/RPC responses (`{ data, meta }` / `{ error: { code, message, details } }`).
- Implement responsive dark/light-ready UI layout with accessible semantic landmarks.
- Enforce server-side input validation and authorization on every mutation.

### Gate 5 — DevEx, CI & Verification Gate

Attach production operational scaffolding using [`templates/`](templates/):
- `docker-compose.yml` for local backing services (PostgreSQL, Redis).
- `.github/workflows/ci.yml` running lint, typecheck, tests, and build.
- At least one unit test and one API/component smoke test.
- **Verification command:** Actually run install, typecheck, test, and build locally before declaring the scaffold complete.

---

## Non-Negotiable Security & Quality Checklist

Before completing any scaffold, verify every item in [`references/production-checklist.md`](references/production-checklist.md):

- [ ] Zero hardcoded secrets, API keys, or default production passwords.
- [ ] Environment validation runs at boot and fails with actionable error messages.
- [ ] Parameterized queries / ORM used everywhere (no raw string SQL interpolation).
- [ ] Security headers configured (`X-Content-Type-Options`, `Referrer-Policy`, `Frame-Options`, CORS allowlist).
- [ ] Rate limiting hook or middleware stubbed on auth and AI/expensive endpoints.
- [ ] `README.md` documents prerequisites, env vars, local run, test, and deployment steps.

---

## Included Resources

| Path | Purpose |
|---|---|
| [`references/stack-matrix.md`](references/stack-matrix.md) | Decision matrix for selecting Presets A, B, or C with trade-offs |
| [`references/blueprints.md`](references/blueprints.md) | Canonical folder trees for Unified TS and Next.js + FastAPI monorepos |
| [`references/production-checklist.md`](references/production-checklist.md) | Pre-launch security, observability, performance, and DX checklist |
| [`prompts/scaffold-kickoff.md`](prompts/scaffold-kickoff.md) | Structured prompt template for launching a new full-stack scaffold |
| [`templates/docker-compose.yml`](templates/docker-compose.yml) | Local PostgreSQL + Redis development backing services template |
| [`templates/ci-workflow.yml`](templates/ci-workflow.yml) | GitHub Actions CI pipeline for lint, typecheck, test, and build |
| [`templates/api-contract.md`](templates/api-contract.md) | Standard JSON API envelope, pagination, and error code convention |
