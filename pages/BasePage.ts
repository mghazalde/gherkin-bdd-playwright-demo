import { Page } from '@playwright/test';

/** Shared by all page objects: holds the page and the navigation helper. */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected abstract readonly path: string;

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  url(): string {
    return this.page.url();
  }
}
