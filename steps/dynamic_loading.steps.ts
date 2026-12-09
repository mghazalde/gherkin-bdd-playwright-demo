import { expect, Given, Then, When } from './fixtures';

Given('I am on the dynamic loading example {int} page', async ({ dynamicLoadingPage }, example: number) => {
  await dynamicLoadingPage.openExample(example);
});

When('I start the loading', async ({ dynamicLoadingPage }) => {
  await dynamicLoadingPage.start();
});

Then('I see the text {string}', async ({ dynamicLoadingPage }, text: string) => {
  await expect(dynamicLoadingPage.result).toHaveText(text, { timeout: 15_000 });
});
