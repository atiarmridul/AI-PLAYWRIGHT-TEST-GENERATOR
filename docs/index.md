# Docs Index

This directory contains supporting documentation for the AI-powered Playwright test generator.

## Start Here

- `getting-started.md` - install dependencies, configure `.env`, generate a test, and run it
- `architecture.md` - understand how the generator pipeline works end to end
- `prompting.md` - learn how prompt rules affect generated Playwright output
- `troubleshooting.md` - debug OpenAI, Playwright, selector, and validation failures
- `roadmap.md` - review practical future improvements
- `security.md` - handle API keys and sensitive project data safely

## Quick Commands

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Generate a test:

```bash
node runGenerator.js https://www.singerbd.com/
```

Run the generated test:

```bash
npx playwright test tests/generated/ai-generated.spec.ts
```

## Key Files

- `runGenerator.js` - CLI input, orchestration, validation, and retry logic
- `generator/crawler.js` - Playwright page loading
- `generator/domParser.js` - Cheerio element extraction
- `generator/promptBuilder.js` - test-generation prompt rules
- `generator/llmClient.js` - OpenAI API integration
- `generator/testWriter.js` - generated spec cleanup and write
- `tests/generated/ai-generated.spec.ts` - generated Playwright test
