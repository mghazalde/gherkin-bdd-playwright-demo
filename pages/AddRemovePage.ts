import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddRemovePage extends BasePage {
  protected readonly path = '/add_remove_elements/';
  readonly addButton: Locator;
  readonly deleteButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add Element' });
    this.deleteButtons = page.locator('#elements .added-manually');
  }

  async add(times: number): Promise<void> {
    for (let i = 0; i < times; i++) await this.addButton.click();
  }

  async remove(times: number): Promise<void> {
    for (let i = 0; i < times; i++) await this.deleteButtons.first().click();
  }
}
