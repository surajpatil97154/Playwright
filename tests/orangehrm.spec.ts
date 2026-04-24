import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.orangehrm.com/');
  await page.locator('#navbarNav').getByRole('button', { name: 'Contact Sales' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill('suraj');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('surajpatil@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('8458544489');
  await page.getByLabel('Country').selectOption('Andorra');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole('textbox', { name: 'Company Name' }).fill('Citi');
  await page.getByRole('textbox', { name: 'Job title' }).click();
  await page.getByRole('textbox', { name: 'Job title' }).fill('AI Engineer');
  await page.getByLabel('No Of Employees').selectOption('200 - 1,000');
});