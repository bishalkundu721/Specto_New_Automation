import { test, expect } from '../../src/fixtures/pages.fixture';

test.describe('Signup Flow', () => {
  test('should navigate to signup page and display form fields', async ({
    page,
    homePage,
    loginPage,
    signupPage,
  }) => {
    await homePage.goto();

    if (await homePage.signupLink.isVisible()) {
      await homePage.goToSignup();
    } else {
      await homePage.hoverToLogin();
      await loginPage.signupLink.click();
    }

    await expect(page).toHaveURL(/signup|register/i);
    await expect(signupPage.emailInput).toBeVisible();
    await expect(signupPage.passwordInput).toBeVisible();
    await expect(signupPage.submitButton).toBeVisible();
  });
});
