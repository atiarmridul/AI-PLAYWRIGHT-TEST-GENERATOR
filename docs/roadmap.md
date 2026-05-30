# Roadmap

This roadmap captures practical improvements that would make the generator more useful and safer to operate.

## High impact

### Add a real test script

Current state:

```bash
npm test
```

does not run Playwright.

Target:

```json
"scripts": {
  "test": "playwright test",
  "test:generated": "playwright test tests/generated/ai-generated.spec.ts"
}
```

### Improve DOM extraction

Add richer metadata in `generator/domParser.js`:

- `placeholder`
- `type`
- `href`
- `aria-label`
- `role`
- `data-testid`
- associated label text

Better input should improve generated selectors and assertions.

### Prefer accessible Playwright locators

When metadata supports it, prompt the model to prefer:

- `page.getByRole(...)`
- `page.getByLabel(...)`
- `page.getByPlaceholder(...)`
- `page.getByTestId(...)`

These are usually more resilient than raw CSS selectors.

## Medium impact

### Add CLI options

Potential flags:

```bash
node runGenerator.js --url https://example.com --output tests/generated/example.spec.ts --model gpt-4.1-mini
```

Useful options:

- target URL
- output path
- model
- headed crawl mode
- dry-run mode
- retry count

### Avoid overwriting generated tests

Current behavior overwrites:

```text
tests/generated/ai-generated.spec.ts
```

Potential improvement:

```text
tests/generated/singerbd-2026-05-30.spec.ts
```

This would make it easier to compare generated versions.

### Add dry-run output

A dry-run mode could print:

- normalized target URL
- extracted elements
- prompt preview
- selected model

This would help debug prompt quality without spending API calls.

## Longer term

### Generate multiple scenarios

Instead of exactly two smoke tests, generate scenario groups:

- homepage smoke
- navigation checks
- form checks
- search checks
- authentication checks only when credentials are provided

### Support multiple providers

Abstract `generator/llmClient.js` so the project can support other model providers while keeping the same generator pipeline.

### Add CI

Run Playwright tests in GitHub Actions:

- install Node dependencies
- install Playwright browsers
- run `npx playwright test`

Generation should usually remain manual unless CI has access to a safe API key and quota.

### Store generation metadata

Save metadata next to generated specs:

- target URL
- model
- timestamp
- extracted element count
- validation attempts

This would improve auditability and debugging.
