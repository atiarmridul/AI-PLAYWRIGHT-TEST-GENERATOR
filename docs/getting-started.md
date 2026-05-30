# Getting Started

This guide walks through the shortest path from a fresh checkout to a generated Playwright test.

## 1. Install dependencies

```bash
npm install
```

Install the browser binaries Playwright needs:

```bash
npx playwright install
```

## 2. Configure environment variables

Create a local `.env` file from the example template:

```bash
cp .env.example .env
```

Edit `.env` and add your real OpenAI API key:

```env
OPENAI_API_KEY=sk-proj-your_real_key_here
OPENAI_MODEL=gpt-4.1-mini
```

Keep real keys out of `.env.example`. That file should only contain placeholder values.

## 3. Generate a test

Run the generator with the default URL:

```bash
node runGenerator.js
```

Or pass a target URL:

```bash
node runGenerator.js https://www.singerbd.com/
```

On success, the generated test is written to:

```text
tests/generated/ai-generated.spec.ts
```

## 4. Run the generated test

```bash
npx playwright test tests/generated/ai-generated.spec.ts
```

To run with a visible browser:

```bash
npx playwright test tests/generated/ai-generated.spec.ts --headed
```

## 5. Review the output

Treat the generated spec as a first draft. Check that:

- selectors are stable
- assertions are meaningful
- no fake credentials were invented
- the test describes behavior the application should actually guarantee

If the test is too generic, improve the extracted element data in `generator/domParser.js` or the prompt rules in `generator/promptBuilder.js`.
