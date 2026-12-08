# Performance & Scalability Review Guide

Use this checklist during **Pass 4** to catch bottlenecks before they reach production.

## 1. Database & Query Patterns
- **N+1 Queries:** Look for `await db.query(...)` or ORM lazy-loaded relations inside `for` / `.map()` loops. Recommend batched `IN (...)` queries, `JOIN`s, or `DataLoader`.
- **Unbounded Queries:** Flag `findMany()` or `SELECT *` on growing tables without `LIMIT` / cursor pagination.
- **Missing Indexes:** Any new `WHERE`, `JOIN`, or `ORDER BY` predicate on a non-PK column in a high-row table should have a matching migration index.
- **Transaction Scope:** Never execute external HTTP/LLM calls while holding an open database transaction or row lock.

## 2. Backend Runtime (Node.js / Python / Go)
- **Event Loop Blocking:** Flag synchronous filesystem (`fs.readFileSync`), heavy regexes (ReDoS risk), or CPU-bound crypto/compression on request threads in Node.js or `async def` FastAPI routes.
- **Concurrency & Timeouts:** Every outbound HTTP call (`fetch`, `axios`, `httpx`) MUST declare a timeout. Independent I/O calls should run concurrently (`Promise.all` / `asyncio.gather`) with bounded concurrency for large batches.
- **Memory Leaks:** Watch for module-level `Map`/`dict` caches without max size / TTL eviction, unremoved event listeners, and loading multi-hundred-MB files fully into RAM instead of streaming.

## 3. Frontend (React / Next.js)
- **Waterfalls:** Sequential `await` calls in Server Components or nested `useEffect` fetch chains that can be parallelized.
- **Bundle Bloat:** Importing full icon packs, `lodash`, or server-only libraries into `"use client"` modules.
- **Render Thrashing:** Heavy computations inside render without memoization when operating on large lists, or creating new context value objects on every parent render.
- **Asset Optimization:** Unoptimized large images missing dimensions (`width`/`height`) causing layout shift (CLS).
