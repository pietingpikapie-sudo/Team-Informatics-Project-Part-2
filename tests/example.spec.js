import { test, expect } from '@playwright/test';

test.describe('Team Informatics E2E Tests', () => {

  test('should highlight USERS navigation tab on load', async ({ page }) => {
    // 1. Navigate to your app
    await page.goto('http://localhost:3000');

    // 2. Check that USERS button is active
    const usersBtn = page.locator('button[data-page="users"]');
    await expect(usersBtn).toHaveClass(/active/);

    // 3. Verify user list title renders
    const sidebarHeading = page.locator('.sidebar h2');
    await expect(sidebarHeading).toHaveText('All Users');
  });

  test('should display user profile when clicking a user', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Click the first user row
    const firstUser = page.locator('[data-user="0"]');
    await firstUser.click();

    // Verify detail area updates to Johnny
    const userDetailName = page.locator('.content .user-detail h2');
    await expect(userDetailName).toHaveText('Johnny');
  });

});