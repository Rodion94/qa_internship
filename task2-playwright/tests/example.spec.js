const { test, expect } = require('@playwright/test');

test('Заголовок страницы Playwright содержит слово Playwright', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const title = await page.title();
  expect(title).toContain('Playwright');
  console.log(`Заголовок страницы: "${title}"`);
});