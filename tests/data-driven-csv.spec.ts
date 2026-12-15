import fs from 'node:fs'; 
import path from 'node:path'; 
import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync'; 


test.use({ storageState: { cookies: [], origins: [] } });

interface LoginCsvRow {
  scenario: string;
  username: string;
  password: string;
  shouldSucceed: string;
  expectedText: string;
}

const csvFilePath = path.join(__dirname, '../test-data/users.csv');
const csvContent = fs.readFileSync(csvFilePath, 'utf-8');

const records = parse(csvContent, {
  columns: true,
  skip_empty_lines: true,
}) as LoginCsvRow[];

test.describe('Data-Driven Login Tests (CSV)', () => {
  for (const row of records) {
    test(`CSV [${row.scenario}] as "${row.username || 'blank'}"`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');

      await page.getByPlaceholder('Username').fill(row.username);
      await page.getByPlaceholder('Password').fill(row.password);
      await page.getByRole('button', { name: 'Login' }).click();

      if (row.shouldSucceed === 'true') {
        await expect(page).toHaveURL(/.*inventory\.html/);
        await expect(page.getByText(row.expectedText)).toBeVisible();
      } else {
        await expect(page.locator('[data-test="error"]')).toContainText(row.expectedText);
      }
    });
  }
});