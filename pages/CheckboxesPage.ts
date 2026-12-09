import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckboxesPage extends BasePage {
  protected readonly path = '/checkboxes';
  private readonly boxes: Locator;

  constructor(page: Page) {
    super(page);
    this.boxes = page.locator('#checkboxes input[type=checkbox]');
  }

  /** Checkbox by its position on the page, starting at 1. */
  box(position: number): Locator {
    return this.boxes.nth(position - 1);
  }

  async toggle(position: number): Promise<void> {
    await this.box(position).click();
  }
}
