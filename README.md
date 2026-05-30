# AI-Powered Playwright Test Generator

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18-green.svg)](https://nodejs.org)
[![Playwright](https://img.shields.io/badge/playwright-%3E%3D1.58.2-blue.svg)](https://playwright.dev/)
[![OpenAI](https://img.shields.io/badge/OpenAI-SDK-orange.svg)](https://openai.com/)

![AI-Powered Playwright Test Generator infographic](assets/project-infographic.png)

This repository is a small proof-of-concept for generating Playwright UI tests from a real webpage. It combines browser automation, DOM extraction, and an OpenAI model to create a starter test file that can be reviewed, edited, and run with Playwright.

The goal is not to replace QA engineers or hand-written tests. The goal is to speed up the first draft: crawl a page, identify useful UI elements, ask the model for a safe Playwright spec, and give a developer or tester something concrete to improve.

## Why This Exists

Writing UI tests often starts with repetitive setup:

- Open the target page.
- Inspect available buttons, links, inputs, and selectors.
- Decide what a basic smoke test should verify.
- Write the same Playwright structure again.

This project automates that early scaffolding. It is useful for demos, experiments, QA tooling prototypes, and learning how LLMs can fit into test-generation workflows.

## How It Works

```text
URL input
  -> crawler opens the page in Chromium
  -> DOM parser extracts interactive elements
  -> prompt builder creates strict generation rules
  -> OpenAI model returns Playwright TypeScript
  -> validator checks the generated code shape
  -> test writer saves the generated spec
  -> Playwright runs the spec
```

The generated test is saved here:

```text
tests/generated/ai-generated.spec.ts
```

That file is overwritten whenever `node runGenerator.js` completes successfully.

## Current Capabilities

- Crawls a live URL using Playwright.
- Reads rendered HTML, not just static source HTML.
- Extracts basic UI elements with Cheerio.
- Generates TypeScript Playwright tests through the OpenAI Responses API.
- Forces a predictable generated-test shape:
  - exactly two tests
  - `BASE_URL` constant
  - `@playwright/test` import
  - `page.locator(...)` selectors
  - URL and visibility assertions
- Rejects generated output that violates important rules, such as placeholder domains or `page.querySelector(...)`.

## Current Limitations

This is intentionally simple, so there are practical limits:

- It only extracts `input`, `button`, `a`, and `select` elements.
- It does not understand full user journeys such as checkout or account creation.
- It should not invent login credentials.
- Selector quality depends on the DOM metadata given to the model.
- The generated test is a starting point and still needs human review.
- OpenAI API quota and billing must be configured for generation to work.

## Tech Stack

- Node.js
- Playwright
- `@playwright/test`
- OpenAI Node SDK
- Cheerio
- dotenv

## Project Structure

```text
.
├── assets/
│   └── project-infographic.png
├── generator/
│   ├── crawler.js        # Opens a URL with Playwright and returns rendered HTML
│   ├── domParser.js      # Extracts basic element metadata from the HTML
│   ├── promptBuilder.js  # Builds the strict prompt sent to the model
│   ├── llmClient.js      # Calls the OpenAI Responses API
│   └── testWriter.js     # Writes the generated Playwright spec
├── tests/
│   └── generated/
│       └── ai-generated.spec.ts
├── docs/
│   ├── architecture.md
│   ├── getting-started.md
│   ├── index.md
│   ├── prompting.md
│   ├── roadmap.md
│   ├── security.md
│   └── troubleshooting.md
├── runGenerator.js       # Main CLI entry point
├── playwright.config.ts
├── package.json
├── .env.example
└── AGENTS.md             # Agent activity and handoff log
```

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create your local environment file:

```bash
cp .env.example .env
```

Add your OpenAI credentials to `.env`:

```env
OPENAI_API_KEY=sk-proj-your_real_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Keep `.env.example` as a template only:

```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Do not commit `.env`. It contains secrets and is already ignored by git.

## Documentation

- `docs/getting-started.md` - step-by-step setup and first generated test
- `docs/architecture.md` - module-by-module pipeline explanation
- `docs/prompting.md` - prompt rules and how to improve generated output
- `docs/troubleshooting.md` - common generation and Playwright failures
- `docs/roadmap.md` - practical future improvements
- `docs/security.md` - secret handling and repository security guidance

## Usage

Generate a test for the default target:

```bash
node runGenerator.js
```

The current default URL is:

```text
https://www.singerbd.com/
```

Generate a test for a specific URL:

```bash
node runGenerator.js https://www.saucedemo.com/
```

Run the generated Playwright spec:

```bash
npx playwright test tests/generated/ai-generated.spec.ts
```

Run all Playwright tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Example Generated Test

The exact output depends on the target page and model response, but the generated file follows this shape:

```ts
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.singerbd.com/';

test('Verify homepage loads', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page).toHaveURL(BASE_URL);
});

test('Verify UI element is visible', async ({ page }) => {
  await page.goto(BASE_URL);
  await expect(page.locator('html')).toBeVisible();
});
```

## Validation Rules

`runGenerator.js` checks the model output before saving it. The generated code must:

- include `import { test, expect } from '@playwright/test';`
- define `const BASE_URL = '<target-url>';`
- include exactly two Playwright tests
- use `page.locator(...)`
- include at least one `toBeVisible()` assertion
- include a URL assertion with `expect(page).toHaveURL(...)`
- avoid placeholder or unrelated domains
- avoid `page.querySelector(...)`

If validation fails, the generator retries up to three times with feedback. If the output is still invalid, the process exits without writing a new test.

## Troubleshooting

### OpenAI returns `401 invalid_api_key`

Your API key is missing, revoked, malformed, or copied incorrectly. Create a new key in the OpenAI dashboard and update `.env`.

### OpenAI returns `429 insufficient_quota`

The key is recognized, but the account or project has no available quota. Add billing or use a key from a project with available credits.

### The generated test is too generic

Improve the extracted DOM metadata in `generator/domParser.js`. Better inputs usually produce better test code. Useful future metadata includes labels, roles, ARIA attributes, placeholders, and `data-testid` values.

### The generated test fails

Treat the generated spec as a draft. Inspect the selector, replace unstable locators, and add more meaningful assertions for the target page.

### `npm test` fails

`package.json` currently has a placeholder `test` script. Use `npx playwright test` until a real script is added.

## Security

API keys must stay local.

- Put real keys only in `.env`.
- Keep `.env.example` as a placeholder template.
- Do not paste keys into README files, screenshots, issues, commits, or chat.
- If a key is exposed, revoke it and create a new one.
- See `docs/security.md` for more guidance.

## Good Next Improvements

- Add a real `npm test` script.
- Improve DOM extraction with accessible names and ARIA roles.
- Save generated tests with timestamped filenames instead of overwriting one file.
- Add a dry-run mode that prints the prompt and extracted elements.
- Support multiple test scenarios per page.
- Add model/provider configuration from CLI flags.
- Add CI that runs Playwright tests on pull requests.

## License

This project currently uses the `ISC` license listed in `package.json`.
