# Security Guide

## Secret handling

- Do not commit secrets to git-tracked files.
- Store local secrets in `.env` (already gitignored).
- Keep `.env.example` as a placeholder-only template.
- Store CI secrets in GitHub Actions Secrets.

Examples of sensitive values:

- `OPENAI_API_KEY`
- any access token, password, API key, or private endpoint

## Logging and reporting

- Avoid printing sensitive tokens in logs.
- API/UI failure attachments should mask `Authorization` headers.
- Screenshots may contain sensitive data; use private artifacts for internal pipelines.

## Dependency and runtime hygiene

- Keep dependencies updated (`npm audit`, Dependabot recommended).
- Pin CI Node version consistently.
- Restrict permissions for CI tokens and deployment credentials.

## Vulnerability process

1. Do not disclose high-risk issues publicly.
2. Share issue details privately with repository owners.
3. Patch, validate, and then publish sanitized incident notes if needed.
