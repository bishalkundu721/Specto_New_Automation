import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly sidebar: Locator;
  readonly topBar: Locator;
  readonly agentHealthSection: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /dashboard/i }).first();
    this.sidebar = page.locator('aside, nav').first();
    this.topBar = page.locator('header').first();
    this.agentHealthSection = page.getByText(/agent health/i).first();
    this.userMenu = page.locator('header button').last();
  }

  async goto(): Promise<void> {
    await this.page.goto('/dashboard');
  }

  async navigateTo(linkName: string | RegExp): Promise<void> {
    await this.sidebar.getByRole('link', { name: linkName }).first().click();
  }
}
