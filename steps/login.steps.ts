import { expect, Given, Then, When } from './fixtures';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
});

When('I log in as {string} with password {string}', async ({ loginPage }, user: string, pass: string) => {
  await loginPage.login(user, pass);
});

When('I log out', async ({ loginPage }) => {
  await loginPage.logout();
});

Then('I see the message {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.flash).toContainText(message);
});

Then('I am in the secure area', async ({ loginPage }) => {
  await expect(loginPage.securityHeading).toBeVisible();
});

Then('I am back on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login$/);
});

Then('I stay on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login$/);
});
