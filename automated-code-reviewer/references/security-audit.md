# Security Audit Reference (OWASP Top 10 + Language Traps)

Use this checklist during **Pass 3** whenever reviewing API handlers, authentication flows, database queries, file I/O, or user-facing rendering.

## 1. Broken Access Control (IDOR / BOLA / Privilege Escalation)
- **Check:** Every `GET / PUT / PATCH / DELETE` on a tenant- or user-owned record MUST scope the query by `tenant_id` / `user_id` derived from the verified session—never trust a `userId` or `role` passed in the JSON body or query string.
- **Red flag:** `db.orders.findUnique({ where: { id: req.params.id } })` without verifying `order.userId === session.user.id`.

## 2. Injection (SQL, Command, XSS, Path Traversal)
- **SQL:** Reject template literals or f-strings inside SQL (`f"SELECT * FROM users WHERE email = '{email}'"`). Require bound parameters or typed ORM builders.
- **Command Injection:** Reject `child_process.exec(cmd)` or Python `subprocess.run(cmd, shell=True)` with interpolated user input. Require `execFile` / `subprocess.run(["cmd", arg], shell=False)`.
- **Path Traversal:** When joining user-supplied filenames, resolve with `path.resolve(baseDir, input)` and verify `resolved.startsWith(path.resolve(baseDir) + path.sep)`.
- **XSS:** Reject `dangerouslySetInnerHTML`, `innerHTML`, or unescaped Jinja/EJS `|safe` unless sanitized via an allowlist sanitizer (e.g., DOMPurify).

## 3. Authentication, Sessions & Cryptography
- Passwords MUST use Argon2id, scrypt, or bcrypt—never MD5/SHA-1/SHA-256.
- Secret comparisons (API keys, HMAC webhook signatures) MUST use constant-time comparison (`crypto.timingSafeEqual` / `hmac.compare_digest`).
- JWT verification MUST pin allowed algorithms (`algorithms: ["HS256"]` or `["RS256"]`) and reject `alg: "none"`.
- Session cookies MUST set `HttpOnly`, `Secure` (in production), and `SameSite=Lax` or `Strict`.

## 4. SSRF & Unvalidated Redirects
- If the server fetches a user-supplied URL, block private/loopback/link-local IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `::1`) after DNS resolution and enforce strict protocol allowlists (`https:` only).
- Open redirects: never redirect to `req.query.next` without verifying it is a relative path starting with `/` (and not `//evil.com`).

## 5. Secrets & Sensitive Data Exposure
- Flag any literal strings matching API key prefixes (`sk-`, `ghp_`, `gho_`, `AKIA`, `xoxb-`, private PEM headers).
- Verify serializers/DTOs strip sensitive columns (`passwordHash`, `resetToken`, `mfaSecret`) before returning responses or writing to logs.
- Check `NEXT_PUBLIC_*` / `VITE_*` variables: ensure no private server secrets are exposed to browser bundles.
