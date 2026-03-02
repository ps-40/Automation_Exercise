const assert = require('assert');
const { I, inventoryPage, cartPage, itemDetailPage } = inject();

When('I go to the shopping cart', () => {
  inventoryPage.goToCart();
});

When('I remove the 3rd item from the cart', () => {
  cartPage.removeItem(3);
});

When('I add the item to the cart from the item page', () => {
  itemDetailPage.addToCart();
});

Then('I should see {int} items in the cart', async (count: number) => {
  const actualCount = await cartPage.getCartItemCount();
  assert.strictEqual(actualCount, count, `Expected ${count} items in cart but found ${actualCount}`);
});

Then('I should see {string} in the cart', (itemName: string) => {
  cartPage.seeItemInCart(itemName);
});
