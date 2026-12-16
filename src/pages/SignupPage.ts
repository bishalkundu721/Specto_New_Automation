import { type Locator, type Page } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly submitButton: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByLabel(/name|full name/i).or(page.getByPlaceholder(/name/i)).first();
    this.emailInput = page.getByLabel(/email/i).or(page.getByPlaceholder(/email/i)).first();
    this.passwordInput = page.getByLabel(/^password/i).or(page.getByPlaceholder(/^password/i)).first();
    this.confirmPasswordInput = page
      .getByLabel(/confirm password/i)
      .or(page.getByPlaceholder(/confirm password/i))
      .first();
    this.submitButton = page.getByRole('button', { name: /sign up|register|create account|submit/i }).first();
    this.loginLink = page.getByRole('link', { name: /login|sign in/i }).first();
  }

  async fillSignupForm(data: { name?: string; email: string; password: string }): Promise<void> {
    if (data.name && (await this.nameInput.isVisible())) {
      await this.nameInput.fill(data.name);
    }
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    if (await this.confirmPasswordInput.isVisible()) {
      await this.confirmPasswordInput.fill(data.password);
    }
  }
}
