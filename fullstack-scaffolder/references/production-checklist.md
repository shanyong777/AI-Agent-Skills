# Production Readiness Checklist

Run through this checklist at **Gate 5** before signing off on any scaffold.

## 1. Configuration & Secrets
- [ ] All secrets are read from environment variables; `.env` is listed in `.gitignore`.
- [ ] `.env.example` contains every required key with safe placeholder values and inline comments.
- [ ] Missing or malformed environment variables fail fast during app startup with clear diagnostics.

## 2. Security Baseline
- [ ] Input validation enforced on every API route / server action (`zod` or `pydantic`).
- [ ] Authentication and ownership/role authorization verified server-side on every protected endpoint.
- [ ] SQL queries strictly parameterized via ORM or prepared statements.
- [ ] Passwords hashed with Argon2id or bcrypt (never SHA-256/MD5); cookies set `HttpOnly`, `Secure`, `SameSite=Lax`.
- [ ] CORS origins explicitly whitelisted in production (never `*` with credentials).
- [ ] File uploads restrict MIME type, byte size, and randomize stored filenames.

## 3. Reliability & Observability
- [ ] `GET /api/health` returns `{ status: "ok", timestamp, version }` and checks DB reachability when applicable.
- [ ] Unhandled errors return sanitized messages to clients while logging full context server-side.
- [ ] Structured JSON logging enabled for production (request ID, latency, status code, user ID if present).
- [ ] External HTTP/LLM calls specify explicit timeouts and retry/backoff limits.

## 4. Developer Experience & CI
- [ ] Single command boots local dependencies (`docker compose up -d`).
- [ ] Strict linting & typechecking (`tsc --noEmit` / `ruff check` + `mypy`) run in CI.
- [ ] Automated test suite passes on a clean checkout with zero manual database tinkering.
- [ ] `README.md` includes architecture overview, quickstart, scripts table, and deployment notes.
