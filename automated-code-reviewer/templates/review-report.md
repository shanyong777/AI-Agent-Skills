# Code Review Report Template

## Markdown Report Layout

```markdown
## Automated Code Review — <PR Title or Target>

**Verdict:** `APPROVE` | `APPROVE WITH SUGGESTIONS` | `REQUEST CHANGES`
**Scope:** `<N> files changed` (`+X / -Y lines`) · **Risk Tier:** `Tier 1 (High)` | `Tier 2 (Medium)` | `Tier 3 (Low)`

### Executive Summary
- **What changed:** ...
- **Key strengths:** ...
- **Primary risks:** ...

---

### Findings

#### [CRITICAL | HIGH | MEDIUM | LOW] <Short Imperative Title>
- **Location:** `path/to/file.ts:42-58`
- **Category:** `Security` | `Correctness` | `Performance` | `Maintainability`
- **Impact:** Concrete description of how this fails or can be exploited in production.
- **Suggested Fix:**
```diff
- vulnerableOrSlowCode();
+ safeAndFastCode();
```

---

### Verification Steps
- [ ] Run `npm test` / `pytest` covering the fixed edge cases.
- [ ] Confirm `tsc --noEmit` / linter passes with zero new warnings.
```

## Machine-Readable JSON Schema (Optional CI Integration)

```json
{
  "verdict": "REQUEST_CHANGES",
  "risk_tier": "tier_1",
  "summary": "Found 1 critical IDOR vulnerability and 1 N+1 query in the billing export endpoint.",
  "findings": [
    {
      "id": "REV-001",
      "severity": "CRITICAL",
      "category": "security",
      "file": "src/app/api/invoices/[id]/route.ts",
      "start_line": 24,
      "end_line": 31,
      "title": "Missing tenant ownership check allows cross-account invoice access",
      "impact": "Any authenticated user can read another organization's invoice by guessing or enumerating invoice IDs.",
      "recommendation": "Scope the query by both invoice ID and session.orgId."
    }
  ]
}
```
