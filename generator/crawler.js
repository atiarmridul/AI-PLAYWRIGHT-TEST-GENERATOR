const { chromium } = require('playwright');

/**
 * Fetches the full HTML content of a given webpage using Playwright.
 *
 * This function launches a Chromium browser instance, navigates to the
 * specified URL, retrieves the rendered HTML content of the page,
 * and then closes the browser.
 *
 * @async
 * @function getPageHTML
 * @param {string} url - The URL of the webpage to retrieve HTML from.
 * @returns {Promise<string>} A promise that resolves to the full HTML
 * content of the loaded webpage.
 *
 * @example
 * const { getPageHTML } = require('./getPageHTML');
 * const html = await getPageHTML("https://www.saucedemo.com/");
 * console.log(html);
 */

async function getPageHTML(url) {

    const browser = await chromium.launch();

    const page = await browser.newPage();

    await page.goto(url);

    const html = await page.content();

    await browser.close();

    return html;
}

module.exports = { getPageHTML };