# AGENTS.md

This file tracks AI-agent work for this repository.

## Project Snapshot
- Name: `AI-Powered-Test-Generator-with-Playwright`
- Stack: Node.js, Playwright, OpenAI API, Cheerio
- Main flow:
  1. Crawl URL (`generator/crawler.js`)
  2. Extract elements (`generator/domParser.js`)
  3. Build prompt (`generator/promptBuilder.js`)
  4. Generate test code (`generator/llmClient.js`)
  5. Write test file (`generator/testWriter.js`)
  6. Execute generated test (`tests/generated/ai-generated.spec.ts`)

## Agent Rules
- Do not commit secrets (`OPENAI_API_KEY` must stay in local `.env`, never in git).
- Keep generated output deterministic where possible.
- Prefer small, reviewable changes.
- Always record what changed in the logs below.

## Standard Commands
- Install deps: `npm install`
- Generate test: `node runGenerator.js <url>`
- Run tests: `npx playwright test`
- Run generated spec only: `npx playwright test tests/generated/ai-generated.spec.ts`

## Current Status
- Active branch: `main`
- Last updated: `2026-05-30`
- Current model default: `gpt-4.1-mini` (from `.env.example`)

## Active Tasks
| Task ID | Status | Owner | Summary | Started | Target |
|---|---|---|---|---|---|
| AGENT-001 | Done | AI Agent | Create initial `AGENTS.md` tracker | 2026-03-16 | 2026-03-16 |
| AGENT-002 | Blocked | Codex | Sanitize `.env.example` and validate generator/test run | 2026-05-30 | 2026-05-30 |
| AGENT-003 | Done | Codex | Add inline comments to generated Playwright tests | 2026-05-30 | 2026-05-30 |
| AGENT-004 | Done | Codex | Refresh README documentation | 2026-05-30 | 2026-05-30 |
| AGENT-005 | Done | Codex | Make README more meaningful and project-specific | 2026-05-30 | 2026-05-30 |
| AGENT-006 | Done | Codex | Add supporting documentation pages | 2026-05-30 | 2026-05-30 |
| AGENT-007 | Done | Codex | Expand `.gitignore` local artifact coverage | 2026-05-30 | 2026-05-30 |
| AGENT-008 | Done | Codex | Add project infographic asset | 2026-05-30 | 2026-05-30 |

Status values: `Todo`, `In Progress`, `Blocked`, `Done`.

## Change Log
| Date | Task ID | Agent | Files | Validation | Notes |
|---|---|---|---|---|---|
| 2026-03-16 | AGENT-001 | Codex | `AGENTS.md` | N/A | Added repository-level AI agent tracking file with task log and runbook. |
| 2026-05-30 | AGENT-002 | Codex | `.env`, `.env.example`, `AGENTS.md` | `node runGenerator.js` failed with OpenAI `insufficient_quota` | Updated local API key and removed real key from example env; generation is blocked by account quota/billing. |
| 2026-05-30 | AGENT-003 | Codex | `tests/generated/ai-generated.spec.ts`, `AGENTS.md` | `npx playwright test tests/generated/ai-generated.spec.ts` | Added inline comments explaining the generated test setup, navigation, and assertions. |
| 2026-05-30 | AGENT-004 | Codex | `README.md`, `AGENTS.md` | Manual README readback | Rewrote README with clearer overview, setup, usage, security notes, troubleshooting, and roadmap. |
| 2026-05-30 | AGENT-005 | Codex | `README.md`, `AGENTS.md` | Manual README readback | Expanded README with project motivation, workflow details, capabilities, limitations, validation rules, and practical troubleshooting. |
| 2026-05-30 | AGENT-006 | Codex | `README.md`, `docs/index.md`, `docs/getting-started.md`, `docs/architecture.md`, `docs/prompting.md`, `docs/troubleshooting.md`, `docs/roadmap.md`, `docs/security.md`, `AGENTS.md` | Manual docs readback | Added supporting docs and linked them from README/docs index; aligned security guidance with `.env` usage. |
| 2026-05-30 | AGENT-007 | Codex | `.gitignore`, `AGENTS.md` | `git status --ignored --short` | Added ignores for `.env.local`, logs, npm debug logs, and coverage output. |
| 2026-05-30 | AGENT-008 | Codex | `assets/project-infographic.png`, `README.md`, `AGENTS.md` | Visual inspection with `view_image` | Generated a LinkedIn-ready infographic showing the repository pipeline and tech stack; linked it from README. |

## Decision Log
| Date | Decision | Reason | Impact |
|---|---|---|---|
| 2026-03-16 | Use one shared `AGENTS.md` at repo root for tracking. | Single source of truth for all agent sessions. | Easier handoff and auditability. |

## Open Risks / Follow-ups
- `package.json` script `"test"` is placeholder and does not run Playwright.
- Generated tests may still fail if model output contains unstable selectors.

## Handoff Checklist (for next agent)
- Confirm `.env` is present with `OPENAI_API_KEY`.
- If prompt logic changes, re-run `node runGenerator.js <url>` and validate with `npx playwright test`.
- Update `Active Tasks`, `Change Log`, and `Decision Log` after every meaningful change.
