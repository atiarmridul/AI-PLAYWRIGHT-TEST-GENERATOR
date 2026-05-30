function buildPrompt(elements, url) {
  const hostname = new URL(url).hostname;

  return `
You are a senior QA automation engineer.

Generate Playwright test code ONLY.
Return ONLY valid TypeScript code.
Do NOT include explanations.
Do NOT include markdown.
Do NOT include backticks.

TARGET SITE:
- URL: ${url}
- Hostname: ${hostname}

STRICT RULES (MUST FOLLOW):
1. Use this exact URL for navigation: '${url}'.
2. Never use any other site/domain (forbidden examples: example.com, saucedemo.com, localhost).
3. Never output placeholder values like 'your-username', 'your-password', 'example', or '<TODO>'.
4. Use selectors from the provided page elements when possible. Do not invent login credentials.
5. If login details are not explicit in elements, create safe smoke tests instead of fake login tests.
6. Code must compile under @playwright/test.
7. Never use page.querySelector or elementHandle assertions.
8. Use page.locator(...) for element targeting.
9. Visibility assertion must use: await expect(page.locator('...').first()).toBeVisible().

OUTPUT REQUIREMENTS:
1. Include: import { test, expect } from '@playwright/test';
2. Define: const BASE_URL = '${url}';
3. Generate exactly 2 tests.
4. Test 1: verify homepage loads using BASE_URL and URL assertion for ${hostname} with: await expect(page).toHaveURL(...).
5. Test 2: verify at least one visible, stable UI element from provided elements.
6. At least one test must include await expect(page.locator(...).first()).toBeVisible().
7. Keep assertions practical and deterministic.
8. Do NOT use: expect(page.locator(...)).toBe(...). Use toHaveText / toContainText / toBeVisible / toHaveURL instead.

PAGE ELEMENTS (source of truth):
${JSON.stringify(elements, null, 2)}
`;
}

module.exports = { buildPrompt };
