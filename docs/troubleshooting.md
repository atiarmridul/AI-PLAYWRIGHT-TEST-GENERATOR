# Troubleshooting

Use this guide when generation or Playwright execution fails.

## `401 invalid_api_key`

OpenAI rejected the API key.

Common causes:

- `.env` is missing
- `OPENAI_API_KEY` is empty
- the key was copied incorrectly
- the key was revoked
- a real key was placed in `.env.example` but not in `.env`

Fix:

1. Create or copy a valid key from the OpenAI dashboard.
2. Put it in `.env`.
3. Keep `.env.example` as a placeholder template.
4. Run `node runGenerator.js` again.

## `429 insufficient_quota`

OpenAI recognized the key, but the account or project has no available quota.

Fix:

- add billing or credits to the OpenAI project
- use a key from a project with available quota
- confirm the key belongs to the project you expect

This is not a code issue in the generator.

## Playwright browser is missing

If Playwright cannot launch Chromium, install browser binaries:

```bash
npx playwright install
```

If system dependencies are missing on Linux, run:

```bash
npx playwright install --with-deps
```

## Generated test is too generic

The generated spec may only verify that the page loads or that `html` is visible.

This usually means the model did not receive enough useful DOM metadata.

Improve:

- `generator/domParser.js`
- `generator/promptBuilder.js`

Good metadata includes labels, ARIA attributes, placeholders, links, and test IDs.

## Generated test fails

Generated tests are drafts. If a generated test fails:

- inspect the locator in `tests/generated/ai-generated.spec.ts`
- run with `--headed` to see the browser
- replace brittle selectors with role, label, or test-id locators
- add assertions that match real product behavior

Command:

```bash
npx playwright test tests/generated/ai-generated.spec.ts --headed
```

## Strict validation fails

`runGenerator.js` validates model output before writing the test.

The generator retries up to three times. If it still fails, it exits with a validation message.

Likely causes:

- prompt and validator rules disagree
- model returned markdown or explanation text
- model used a forbidden domain
- model used `page.querySelector(...)`
- model generated the wrong number of tests

Fix the prompt, validator, or both.

## `npm test` fails

`package.json` currently has a placeholder test script:

```text
echo "Error: no test specified" && exit 1
```

Use Playwright directly:

```bash
npx playwright test
```

## Secret accidentally exposed

If an API key appears in chat, git history, screenshots, logs, or `.env.example`, treat it as exposed.

Fix:

1. Revoke the exposed key.
2. Create a new key.
3. Store the new key only in `.env`.
4. Confirm `.env` is listed in `.gitignore`.
