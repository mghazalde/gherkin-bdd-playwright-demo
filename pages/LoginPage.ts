import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/login';
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly flash: Locator;
  readonly logoutLink: Locator;
  readonly securityHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.flash = page.locator('#flash');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.securityHeading = page.getByRole('heading', { name: 'Secure Area', exact: true });
  }

  async login(user: string, pass: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.submit.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
