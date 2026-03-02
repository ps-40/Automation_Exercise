const assert = require('assert');
const { I, cartPage, checkoutStepOnePage, checkoutStepTwoPage, checkoutCompletePage } = inject();

When('I proceed to checkout', () => {
  cartPage.checkout();
});

When(
  'I fill in checkout information with first name {string} last name {string} and postal code {string}',
  (firstName: string, lastName: string, postalCode: string) => {
    checkoutStepOnePage.fillForm(firstName, lastName, postalCode);
  },
);

When('I continue to the checkout overview', () => {
  checkoutStepOnePage.continue();
});

Then('I should see {int} items in the checkout overview', async (count: number) => {
  const actualCount = await checkoutStepTwoPage.getItemCount();
  assert.strictEqual(actualCount, count, `Expected ${count} items in overview but found ${actualCount}`);
});

When('I finish the purchase', () => {
  checkoutStepTwoPage.finish();
});

Then('I should see the order confirmation message', () => {
  checkoutCompletePage.seeOrderConfirmation();
});
