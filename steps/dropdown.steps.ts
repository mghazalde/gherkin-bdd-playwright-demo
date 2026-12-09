import { expect, Given, Then, When } from './fixtures';

Given('I am on the dropdown page', async ({ dropdownPage }) => {
  await dropdownPage.open();
});

When('I select {string} from the dropdown', async ({ dropdownPage }, option: string) => {
  await dropdownPage.choose(option);
});

Then('the dropdown shows {string}', async ({ dropdownPage }, text: string) => {
  expect(await dropdownPage.selectedText()).toBe(text);
});

Then('the dropdown value is {string}', async ({ dropdownPage }, value: string) => {
  await expect(dropdownPage.select).toHaveValue(value);
});
