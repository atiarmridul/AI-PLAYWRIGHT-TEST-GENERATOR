const { getPageHTML } = require('./generator/crawler');
const { extractElements } = require('./generator/domParser');
const { buildPrompt } = require('./generator/promptBuilder');
const { generateTests } = require('./generator/llmClient');
const { writeTest } = require('./generator/testWriter');

function getStrictValidationIssues(code, url) {
  const issues = [];
  const testCount = (code.match(/\btest\s*\(/g) || []).length;

  if (code.includes('page.querySelector(')) {
    issues.push('contains page.querySelector');
  }
  if (!code.includes("import { test, expect } from '@playwright/test';")) {
    issues.push('missing Playwright import');
  }
  if (!code.includes(`const BASE_URL = '${url}';`)) {
    issues.push('missing exact BASE_URL constant');
  }
  if (testCount !== 2) {
    issues.push(`expected exactly 2 tests but got ${testCount}`);
  }
  if (!code.includes('page.locator(')) {
    issues.push('missing page.locator usage');
  }
  if (!code.includes('toBeVisible(')) {
    issues.push('missing toBeVisible assertion');
  }
  if (!code.includes('expect(page).toHaveURL(')) {
    issues.push('missing expect(page).toHaveURL assertion');
  }
  if (/expect\(page\.locator\([^)]*\)\)\.toBe\(/.test(code)) {
    issues.push('contains invalid expect(page.locator(...)).toBe(...) assertion');
  }
  if (
    code.includes('example.com') ||
    code.includes('saucedemo.com') ||
    code.includes('localhost')
  ) {
    issues.push('contains forbidden domain');
  }

  return issues;
}

async function run(url) {
  const html = await getPageHTML(url);
  const elements = extractElements(html);
  const basePrompt = buildPrompt(elements, url);

  let testCode = '';
  let issues = [];
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const retryNote =
      attempt === 1
        ? ''
        : `\n\nPrevious output was invalid: ${issues.join(', ')}.\nRegenerate and follow all strict rules exactly.`;
    testCode = await generateTests(basePrompt + retryNote);
    issues = getStrictValidationIssues(testCode, url);
    if (issues.length === 0) {
      break;
    }
  }

  if (issues.length > 0) {
    console.error('Generated output failed strict validation:', issues.join(', '));
    process.exit(1);
  }

  writeTest(testCode);
  console.log("AI test generated successfully!");
}

const defaultUrl = "https://www.singerbd.com/";
const inputUrl = process.argv[2] || defaultUrl;

let targetUrl;
try {
  targetUrl = new URL(inputUrl).toString();
} catch (error) {
  console.error("Invalid URL. Example: node runGenerator.js https://www.singerbd.com/");
  process.exit(1);
}

console.log("Generating AI test for:", targetUrl);
run(targetUrl);
