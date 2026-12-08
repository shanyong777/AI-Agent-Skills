---
name: automated-code-reviewer
description: Perform rigorous, evidence-backed pull request reviews, OWASP security audits, performance & algorithmic complexity analyses, and maintainability assessments across TypeScript, JavaScript, Python, Go, and SQL codebases. Use when reviewing diffs, auditing repositories before release, triaging PR risks, or enforcing production quality gates.
license: MIT
metadata:
  version: "1.0.0"
  author: shanyong777
  category: code-quality-and-security
---

# Automated Code Reviewer

Deliver high-signal, zero-fluff code reviews that catch real security vulnerabilities, correctness bugs, data races, and performance bottlenecks—backed by exact file/line citations and actionable diffs.

## Core Principles

1. **Evidence over speculation.** Every finding MUST cite exact `file:line`, explain the concrete failure or exploit scenario, and provide a minimal, drop-in remediation.
2. **Signal over noise.** Do not spam formatting nits when a linter/formatter handles them. Prioritize bugs, security flaws, data loss risks, and architectural regressions.
3. **Read surrounding context.** Never judge a diff hunk in isolation—inspect callers, types, database migrations, auth middleware, and tests before raising a finding.
4. **Calibrated verdicts.** Classify every issue strictly using [`references/severity-rubric.md`](references/severity-rubric.md) (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `NIT`) so teams know immediately whether to block or ship.

---

## When to Use

- Reviewing a Git pull request (`git diff main...HEAD`), commit range, or staged changes.
- Conducting a targeted OWASP Top 10 security audit on authentication, API routes, SQL queries, or file handling.
- Profiling hot paths for N+1 queries, memory leaks, unnecessary re-renders, or O(n²) bottlenecks.
- Acting as an automated pre-merge quality gate inside CI or multi-agent workflows.

**Do NOT use for:**
- Purely stylistic bikeshedding (delegate to Prettier, ESLint, Ruff, or `gofmt`).
- Rewriting working architecture unprompted when reviewing a narrow bug-fix PR.

---

## 5-Pass Review Protocol

Execute these passes sequentially on the target diff or directory:

### Pass 1 — Scope & Intent Mapping
- Inspect the PR description, commit messages, and changed file list (`git diff --stat`).
- Categorize changed files by risk tier:
  - **Tier 1 (High Risk):** Auth/RBAC, payments, SQL/migrations, crypto, deserialization, shell execution, IaC/CI secrets.
  - **Tier 2 (Medium Risk):** Business logic, external API integrations, state management, concurrency, caching.
  - **Tier 3 (Low Risk):** UI styling, docs, copy, test fixtures.

### Pass 2 — Correctness & Edge Cases
- Check null/undefined handling, empty collections, off-by-one bounds, timezone/DST assumptions, floating-point money math, and partial failure states.
- Verify idempotency on webhooks, retries, and mutating endpoints.
- Check error handling: are errors swallowed silently, leaked with stack traces, or leaving resources/locks unclosed?

### Pass 3 — Security Audit (OWASP & Supply Chain)
Run every changed Tier 1/2 path against [`references/security-audit.md`](references/security-audit.md):
- **Injection:** SQL string interpolation, command injection (`exec`/`subprocess(shell=True)`), SSTI, NoSQL operators, XSS (`dangerouslySetInnerHTML`, unsanitized HTML).
- **Broken Access Control (IDOR / BOLA):** Does the handler verify that `session.userId` / `session.orgId` owns the requested resource ID?
- **Secrets & Data Exposure:** Hardcoded tokens, sensitive fields serialized into API responses or logs (passwords, JWTs, PII).
- **SSRF & Path Traversal:** User-controlled URLs fetched server-side or file paths joined without canonical containment checks.

### Pass 4 — Performance & Scalability
Evaluate changed hot paths using [`references/performance-guide.md`](references/performance-guide.md):
- **Database:** N+1 queries inside loops, missing indexes on `WHERE`/`JOIN`/`ORDER BY` columns, unbounded `SELECT *` without pagination.
- **Compute & Memory:** O(n²) nested loops over unbounded inputs, synchronous blocking I/O on event loops, unbounded in-memory caches, missing stream backpressure.
- **Frontend (React/Next.js):** Derived state duplicated in `useEffect`, unstable object/callback props breaking memoization, oversized client bundles importing server/heavy libs.

### Pass 5 — Test Coverage & Maintainability
- Verify new behavior and bug fixes have corresponding unit/integration tests that actually assert behavior (not just snapshot/mock tautologies).
- Check for breaking API/schema changes lacking backward compatibility or migration rollbacks.
- Synthesize the final report using [`templates/review-report.md`](templates/review-report.md).

---

## Output Requirements

Every review MUST end with:
1. **Verdict:** `APPROVE`, `APPROVE WITH SUGGESTIONS`, or `REQUEST CHANGES`.
2. **Executive Summary:** 2–4 bullet overview of scope, risk level, and key strengths.
3. **Prioritized Findings Table:** Grouped by severity (`CRITICAL` → `HIGH` → `MEDIUM` → `LOW`), each with `file:line`, concrete impact, and suggested fix patch.
4. **Verification Checklist:** Exact commands or test cases the author should run after applying fixes.

---

## Included Resources

| Path | Purpose |
|---|---|
| [`references/security-audit.md`](references/security-audit.md) | OWASP Top 10 & language-specific vulnerability patterns to inspect |
| [`references/performance-guide.md`](references/performance-guide.md) | Database, backend runtime, and React/Next.js performance anti-patterns |
| [`references/severity-rubric.md`](references/severity-rubric.md) | Strict classification rubric for `CRITICAL` through `NIT` and merge policy |
| [`prompts/pr-review-prompt.md`](prompts/pr-review-prompt.md) | Ready-to-use prompt templates for full PR, security-only, and perf-only reviews |
| [`templates/review-report.md`](templates/review-report.md) | Canonical markdown report layout and machine-readable JSON finding schema |
