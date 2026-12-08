# Full-Stack Scaffold Kickoff Prompt

Copy and fill in the bracketed fields to invoke the `fullstack-scaffolder` skill cleanly.

```markdown
Use the `fullstack-scaffolder` skill to design and generate a production-ready application.

## Project Brief
- **Name:** [e.g. pulse-analytics]
- **Goal:** [1-2 sentences describing what the product does and who uses it]
- **Stack Preset:** [Preset A: Next.js + Drizzle + Postgres | Preset B: Next.js + FastAPI | Preset C: Vite + Hono]
- **Auth Model:** [None | Email + OAuth | Multi-tenant B2B with RBAC]
- **Primary Entities:** [e.g. Workspace, Project, ApiKey, UsageEvent]
- **Key Vertical Slice to Implement:** [e.g. Dashboard overview + CRUD for Projects + AI assistant drawer]
- **Deployment Target:** [Vercel | Docker / Fly.io | Cloud Run]

## Constraints
- Follow Gates 1–5 strictly.
- Present the Gate 2 Architecture Blueprint (directory tree, schema, API routes) before writing files.
- Verify typecheck, tests, and production build locally before reporting completion.
```
