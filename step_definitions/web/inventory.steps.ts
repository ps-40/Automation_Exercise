const { I, inventoryPage } = inject();
const assert = require('assert');

When('I add all items to the cart', () => {
  inventoryPage.addAllItemsToCart();
});

When('I click on the {string} product', (productName: string) => {
  inventoryPage.clickItem(productName);
});

When('I sort products by {string}', (sortOption: string) => {
  inventoryPage.sortBy(sortOption);
});

Then('I should be on the item detail page for {string}', (itemName: string) => {
  I.waitForVisible('.inventory_details_name');
  I.see(itemName, '.inventory_details_name');
});

Then('the products should be sorted alphabetically in ascending order', async () => {
  const names: string[] = await inventoryPage.getAllItemNames();
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  assert.deepStrictEqual(names, sorted, 'Products are not sorted A-Z');
});

Then('the products should be sorted alphabetically in descending order', async () => {
  const names: string[] = await inventoryPage.getAllItemNames();
  const sorted = [...names].sort((a, b) => b.localeCompare(a));
  assert.deepStrictEqual(names, sorted, 'Products are not sorted Z-A');
});
