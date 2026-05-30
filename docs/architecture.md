# Architecture

The project is a small pipeline that turns a live URL into a generated Playwright test.

```text
runGenerator.js
  -> generator/crawler.js
  -> generator/domParser.js
  -> generator/promptBuilder.js
  -> generator/llmClient.js
  -> generator/testWriter.js
  -> tests/generated/ai-generated.spec.ts
```

## Entry point

`runGenerator.js` coordinates the full flow.

Responsibilities:

- read the target URL from the command line
- fall back to the default URL when no argument is provided
- validate that the input is a valid URL
- call each generator module in order
- retry invalid model output up to three times
- stop without writing a file if strict validation still fails

## Crawler

`generator/crawler.js` uses Playwright Chromium to open the target URL and return rendered HTML with `page.content()`.

This matters because many modern pages build their DOM after JavaScript runs. Fetching raw HTML with a normal HTTP client would miss those rendered elements.

## DOM parser

`generator/domParser.js` uses Cheerio to extract basic metadata from:

- `input`
- `button`
- `a`
- `select`

For each element, it currently captures:

- tag name
- `id`
- `name`
- text content

This extracted array becomes the page context sent to the model.

## Prompt builder

`generator/promptBuilder.js` converts the target URL and extracted elements into strict model instructions.

The prompt tells the model to:

- return TypeScript code only
- use the exact target URL
- generate exactly two tests
- avoid fake credentials and placeholder domains
- prefer selectors from extracted page elements
- use Playwright locator APIs
- include practical URL and visibility assertions

## LLM client

`generator/llmClient.js` loads `.env`, creates an OpenAI client, and calls the Responses API.

Environment variables:

- `OPENAI_API_KEY` is required
- `OPENAI_MODEL` is optional and defaults to `gpt-4.1-mini`

If OpenAI returns an empty response, the client throws an error instead of writing a broken test.

## Validation

`runGenerator.js` validates the generated code before saving it.

The validation is intentionally simple string and regex checking. It catches common unsafe or unusable outputs, such as:

- missing Playwright import
- missing exact `BASE_URL`
- wrong test count
- `page.querySelector(...)`
- missing `page.locator(...)`
- missing visibility assertion
- unrelated placeholder domains

## Test writer

`generator/testWriter.js` cleans common markdown artifacts from the model response and writes the final test file.

Output path:

```text
tests/generated/ai-generated.spec.ts
```

The output file is overwritten on each successful generator run.

## Design tradeoffs

This codebase favors a clear learning pipeline over advanced abstractions. Each stage is intentionally small so it is easy to inspect, debug, and replace.

The main tradeoff is that generated test quality depends heavily on the DOM metadata and prompt quality. Improving those two pieces will usually produce better results than adding more post-processing.
