# Standard API Contract Convention

Use this contract across Next.js Route Handlers, FastAPI, and Hono backends to keep frontend integration predictable.

## Success Envelope

### Single Resource
```json
{
  "data": {
    "id": "prj_01J8X9K2M3",
    "name": "Production Analytics",
    "createdAt": "2026-12-08T14:00:00Z"
  }
}
```

### Paginated Collection
```json
{
  "data": [],
  "meta": {
    "page": 1,
    "pageSize": 25,
    "total": 142,
    "hasNextPage": true
  }
}
```

## Error Envelope

Never expose stack traces or raw SQL errors in production responses.

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields failed validation.",
    "requestId": "req_8f9a2c1d",
    "details": [
      { "field": "email", "reason": "Must be a valid email address" }
    ]
  }
}
```

## Standard HTTP Status Mapping

| HTTP Status | `error.code` | When to Use |
|---|---|---|
| `400` | `BAD_REQUEST` | Malformed JSON or invalid syntax |
| `401` | `UNAUTHORIZED` | Missing, expired, or invalid credentials |
| `403` | `FORBIDDEN` | Authenticated, but lacks permission for the resource |
| `404` | `NOT_FOUND` | Resource does not exist (or hidden for tenant isolation) |
| `409` | `CONFLICT` | Unique constraint violation or optimistic lock conflict |
| `422` | `VALIDATION_ERROR` | Schema validation failed (Zod / Pydantic) |
| `429` | `RATE_LIMITED` | Client exceeded request quota (include `Retry-After` header) |
| `500` | `INTERNAL_ERROR` | Unexpected server fault |
