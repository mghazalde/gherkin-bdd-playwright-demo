import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DynamicLoadingPage extends BasePage {
  protected path = '/dynamic_loading/1';
  readonly startButton: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.result = page.locator('#finish');
  }

  async openExample(example: number): Promise<void> {
    this.path = `/dynamic_loading/${example}`;
    await this.open();
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }
}
