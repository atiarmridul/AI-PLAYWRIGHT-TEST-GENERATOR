# Prompting Guide

The prompt is the main control surface for generated test quality. It lives in:

```text
generator/promptBuilder.js
```

## Prompt goals

The current prompt is designed to keep model output:

- valid TypeScript
- compatible with `@playwright/test`
- tied to the requested target URL
- small enough to review
- free from fake login data and placeholder domains
- deterministic enough for a generated smoke test

## Inputs

`buildPrompt(elements, url)` receives:

- `url`: the exact target URL passed to the generator
- `elements`: extracted page metadata from `domParser.js`

The elements are embedded as JSON and treated as the source of truth for selectors and visible UI hints.

## Important rules

The prompt currently requires the model to:

- return code only
- avoid markdown fences and explanations
- use the exact target URL
- define `const BASE_URL = '<url>';`
- generate exactly two tests
- use `page.locator(...)`
- include `toBeVisible()` and `toHaveURL()` assertions
- avoid fake credentials

These rules are paired with validation checks in `runGenerator.js`.

## How to improve generated tests

Better prompts help, but better input data usually helps more.

Useful DOM metadata to add:

- `placeholder`
- `type`
- `href`
- `aria-label`
- `role`
- `data-testid`
- associated label text
- visible text trimmed and length-limited

Useful prompt improvements:

- ask for role-based locators when accessible names are available
- prefer `getByRole`, `getByLabel`, and `getByTestId` before CSS selectors
- tell the model to avoid brittle positional selectors
- include examples of acceptable assertions
- separate smoke-test behavior from login or checkout behavior

## What to avoid

Avoid prompt rules that ask the model to invent:

- usernames
- passwords
- product names not found on the page
- checkout flows without evidence
- hidden application state
- selectors that are not present in the extracted metadata

Generated tests should verify what can be reasonably inferred from the page data.

## Prompt and validator alignment

When changing prompt rules, also update validation in `runGenerator.js`.

For example, if the prompt starts preferring `page.getByRole(...)`, the current validator still requires `page.locator(...)`. That mismatch would cause otherwise good output to fail.

Keep the prompt and validator in sync.
