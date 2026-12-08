# Code Review Prompt Templates

## 1. Full Pull Request Review

```markdown
Use the `automated-code-reviewer` skill to review the changes between `<BASE_REF>` and `<HEAD_REF>`.

Context:
- PR Goal: [1-2 sentence summary]
- Risk Areas: [e.g. Auth, Billing, Database Migration, AI Inference]

Instructions:
1. Run all 5 passes (Scope, Correctness, Security, Performance, Tests).
2. Cite exact `file:line` for every finding and provide a concrete code fix.
3. Classify findings strictly with the severity rubric and output using `templates/review-report.md`.
```

## 2. Security-Only Audit

```markdown
Use the `automated-code-reviewer` skill in **Security Audit Mode** on `<TARGET_DIR_OR_DIFF>`.

Focus exclusively on:
- Authentication, session integrity, and tenant/object-level authorization (IDOR/BOLA)
- Injection vectors (SQL, OS command, XSS, SSTI, path traversal)
- SSRF, open redirects, unsafe deserialization, and secret exposure

Return only verified, evidence-backed findings with exploit preconditions and patched code snippets.
```

## 3. Performance & Scalability Audit

```markdown
Use the `automated-code-reviewer` skill in **Performance Mode** on `<TARGET_DIR_OR_FILES>`.

Focus exclusively on:
- Database query patterns (N+1, missing indexes, unbounded scans, lock contention)
- Event-loop blocking, unbounded memory growth, and missing HTTP timeouts
- Frontend waterfalls, unnecessary re-renders, and client bundle bloat

Rank findings by estimated production latency/cost impact and provide concrete optimizations.
```
