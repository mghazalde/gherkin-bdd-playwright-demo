import { expect, Given, Then, When } from './fixtures';

Given('I am on the add and remove elements page', async ({ addRemovePage }) => {
  await addRemovePage.open();
});

Given('I have added {int} elements', async ({ addRemovePage }, count: number) => {
  await addRemovePage.add(count);
});

When('I add {int} elements', async ({ addRemovePage }, count: number) => {
  await addRemovePage.add(count);
});

When('I delete {int} element', async ({ addRemovePage }, count: number) => {
  await addRemovePage.remove(count);
});

Then('I see {int} delete button(s)', async ({ addRemovePage }, count: number) => {
  await expect(addRemovePage.deleteButtons).toHaveCount(count);
});
