import { test, expect } from '@playwright/test';

test('attach custom screenshot and diagnostic notes to report', async ({ page }, testInfo) => {
  // Add  annotations visible at the top of the HTML report
  testInfo.annotations.push({
    type: 'Requirement',
    description: 'Verify SauceDemo inventory loads 6 products',
  });

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach('Inventory Full Page Screenshot', {
    body: screenshot,
    contentType: 'image/png',
  });

  await testInfo.attach('Execution Metadata', {
    body: JSON.stringify({ browser: testInfo.project.name, url: page.url() }, null, 2),
    contentType: 'application/json',
  });
});