import { test, expect } from '../../src/fixtures/pages.fixture';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
    await homePage.hoverToLogin();
  });

  test('should navigate to login page via hover', async ({ page, loginPage }) => {
    await expect(page).toHaveURL(/login|signin/i);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('should show error on invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid-user@example.com', 'WrongPassword123!');
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('should login successfully with valid credentials from .env', async ({ page, loginPage }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    test.skip(
      !email || !password || email === 'your-email@example.com',
      'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env to run valid login test'
    );

    if (!process.env.CI) {
      await page.pause();
    }

    await loginPage.login(email!, password!);
    await expect(page).not.toHaveURL(/login|signin/i, { timeout: 15_000 });
  });
});
