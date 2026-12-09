import { expect, Given, Then, When } from './fixtures';

Given('I am on the checkboxes page', async ({ checkboxesPage }) => {
  await checkboxesPage.open();
});

When('I toggle checkbox {int}', async ({ checkboxesPage }, position: number) => {
  await checkboxesPage.toggle(position);
});

Then('checkbox {int} is checked', async ({ checkboxesPage }, position: number) => {
  await expect(checkboxesPage.box(position)).toBeChecked();
});

Then('checkbox {int} is unchecked', async ({ checkboxesPage }, position: number) => {
  await expect(checkboxesPage.box(position)).not.toBeChecked();
});
