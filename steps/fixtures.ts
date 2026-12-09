import { test as base, createBdd } from 'playwright-bdd';
import { AddRemovePage, CheckboxesPage, DropdownPage, DynamicLoadingPage, LoginPage } from '../pages';

// Page objects as fixtures: every step gets the ones it needs, nothing is created by hand.
export const test = base.extend<{
  loginPage: LoginPage;
  addRemovePage: AddRemovePage;
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  dynamicLoadingPage: DynamicLoadingPage;
}>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  addRemovePage: async ({ page }, use) => { await use(new AddRemovePage(page)); },
  dropdownPage: async ({ page }, use) => { await use(new DropdownPage(page)); },
  checkboxesPage: async ({ page }, use) => { await use(new CheckboxesPage(page)); },
  dynamicLoadingPage: async ({ page }, use) => { await use(new DynamicLoadingPage(page)); },
});

export const { Given, When, Then } = createBdd(test);
export { expect } from '@playwright/test';
