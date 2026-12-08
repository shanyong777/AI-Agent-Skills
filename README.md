# AI Agent Skills Collection

A curated collection of modular, production-ready **Agent Skills** (`SKILL.md` standard) and reference implementations built for **Antigravity**, **Claude Code**, **Gemini CLI**, **Codex**, and **Cursor**.

## Skills & Directory Index

| Directory | Type | Source / Author | Summary |
|---|---|---|---|
| [`fullstack-scaffolder/`](./fullstack-scaffolder/SKILL.md) | Custom Skill | `@shanyong777` | 5-gate architecture & scaffolding workflow for modern full-stack web apps (Next.js, FastAPI, Docker, CI, API contracts, security checklists). |
| [`automated-code-reviewer/`](./automated-code-reviewer/SKILL.md) | Custom Skill | `@shanyong777` | 5-pass automated PR reviewer with OWASP security audit checklist, performance heuristics, severity rubric, and structured report templates. |
| [`stitch-skills/`](./stitch-skills/) | Skill Pack (Submodule) | `google-labs-code/stitch-skills` | Official Google Labs UI design-to-code skills (React, Shadcn UI, Remotion, design systems, static HTML extraction, Stitch MCP workflows). |
| [`superpowers/`](./superpowers/) | Skill Pack (Submodule) | `obra/superpowers` | End-to-end software engineering workflow skills: brainstorming, planning, TDD, systematic debugging, git worktrees, parallel agents, and verification. |
| [`diagram-design/`](./diagram-design/) | Skill Pack (Submodule) | `cathrynlavery/diagram-design` | Editorial HTML + SVG diagram generator (54 diagram types) for clean architecture charts, docs, portfolios, and presentations. |
| [`last30days-skill/`](./last30days-skill/) | Skill Pack (Submodule) | `mvanhorn/last30days-skill` | Social & trend research skill that gathers discussions from the past 30 days across Reddit, X, YouTube, TikTok, Hacker News, and more. |
| [`framehouse-agency/`](./framehouse-agency/) | Demo Project | Local Showcase | Example React 19 + Vite + Tailwind CSS v4 studio landing page built using UI/design agent skills. |

---

## Featured Custom Skills

### 1. `fullstack-scaffolder`
Located at [`fullstack-scaffolder/`](./fullstack-scaffolder/).
- **5-Gate Workflow:** Requirements & Stack Matrix → Architecture Blueprint (ADR) → Config & Typed Env Foundation → Vertical Slice Implementation → DevEx, CI & Verification.
- **Included Assets:** [`stack-matrix.md`](./fullstack-scaffolder/references/stack-matrix.md), [`blueprints.md`](./fullstack-scaffolder/references/blueprints.md), [`production-checklist.md`](./fullstack-scaffolder/references/production-checklist.md), [`scaffold-kickoff.md`](./fullstack-scaffolder/prompts/scaffold-kickoff.md), [`docker-compose.yml`](./fullstack-scaffolder/templates/docker-compose.yml), [`ci-workflow.yml`](./fullstack-scaffolder/templates/ci-workflow.yml), and [`api-contract.md`](./fullstack-scaffolder/templates/api-contract.md).

### 2. `automated-code-reviewer`
Located at [`automated-code-reviewer/`](./automated-code-reviewer/).
- **5-Pass Review Protocol:** Scope & Risk Tiering → Correctness & Edge Cases → OWASP Security Audit → Performance & Scalability → Tests & Maintainability.
- **Included Assets:** [`security-audit.md`](./automated-code-reviewer/references/security-audit.md), [`performance-guide.md`](./automated-code-reviewer/references/performance-guide.md), [`severity-rubric.md`](./automated-code-reviewer/references/severity-rubric.md), [`pr-review-prompt.md`](./automated-code-reviewer/prompts/pr-review-prompt.md), and [`review-report.md`](./automated-code-reviewer/templates/review-report.md).

---

## Quick Start & Installation

### Clone with Submodules
```bash
git clone --recurse-submodules https://github.com/shanyong777/AI-Agent-Skills.git
```

### Use in Antigravity / Claude Code / Gemini CLI / Cursor
- **Per project:** Copy any skill folder containing `SKILL.md` into `<your-project>/.agents/skills/<skill-name>/` (or `.claude/skills/<skill-name>/`).
- **Globally (Antigravity):** Copy any skill folder into `~/.gemini/config/skills/<skill-name>/`.
- **For `superpowers`:** Includes an `.antigravity-plugin` bundle as well as individual skills under `superpowers/skills/`.
