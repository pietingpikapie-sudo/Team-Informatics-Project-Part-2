import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByText('JJohnnyContributor→').click();
  await page.getByText('JjemimaExplorer→').click();
  await page.locator('header').click();
  await page.locator('.avatar.large').click();
  await page.getByRole('heading', { name: 'jemima' }).click();
  await page.getByText('UsersSign inSign up').click();
  await page.getByRole('button', { name: 'Sign up' }).click();
  await page.getByRole('button', { name: 'Users' }).click();
});