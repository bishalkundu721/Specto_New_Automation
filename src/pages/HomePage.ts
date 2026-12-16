import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly loginTrigger: Locator;
  readonly loginMenuLink: Locator;
  readonly signupLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Adjust selectors if your navbar uses different text or roles
    this.loginTrigger = page.getByRole('button', { name: /login|sign in|account/i }).or(
      page.getByRole('link', { name: /login|sign in/i })
    ).first();
    this.loginMenuLink = page.getByRole('link', { name: /login|sign in/i }).first();
    this.signupLink = page.getByRole('link', { name: /sign up|register|get started/i }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async hoverToLogin(): Promise<void> {
    await this.loginTrigger.hover();
    if (await this.loginMenuLink.isVisible()) {
      await this.loginMenuLink.click();
    } else {
      await this.loginTrigger.click();
    }
  }

  async goToSignup(): Promise<void> {
    await this.signupLink.click();
  }
}
