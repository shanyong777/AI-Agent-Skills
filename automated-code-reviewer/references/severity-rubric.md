# Severity Classification Rubric

Assign every finding exactly one severity level. Never inflate style preferences to `HIGH` or downplay auth bypasses to `MEDIUM`.

| Severity | Merge Policy | Criteria & Examples |
|---|---|---|
| **CRITICAL** | **Block Merge (Immediate Fix)** | Exploitable security vulnerability (SQLi, RCE, auth bypass, IDOR, leaked secret), silent data loss/corruption, production crash on common path. |
| **HIGH** | **Block Merge** | Correctness bug affecting core user flows, race condition, unhandled error crashing workers, severe N+1 / O(n²) bottleneck on user-facing endpoint, missing authorization check on sensitive mutation, breaking API contract. |
| **MEDIUM** | **Fix Before Merge (or Tracked Follow-up)** | Edge-case bug (empty state, timezone, retry duplication), suboptimal query or missing index, missing input bounds, inadequate test coverage on risky logic, resource leak under load. |
| **LOW** | **Non-Blocking Suggestion** | Code clarity improvement, minor duplication, defensive typing improvement, better error message or log metadata. |
| **NIT** | **Optional** | Naming preference or minor readability tweak. Limit to at most 3 per review. |

## Verdict Decision Rules

- **`REQUEST CHANGES`**: Any `CRITICAL` or `HIGH` finding exists, OR 3+ `MEDIUM` findings indicate systemic design flaws.
- **`APPROVE WITH SUGGESTIONS`**: Zero `CRITICAL`/`HIGH` findings; only `MEDIUM` (trackable), `LOW`, or `NIT` items remain.
- **`APPROVE`**: Zero blocking findings; implementation is sound, secure, performant, and well-tested.
