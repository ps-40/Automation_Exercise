const { I } = inject();

export = {
  inventoryContainer: '#inventory_container',
  inventoryItems: '.inventory_item',
  itemName: '.inventory_item_name',
  addToCartButtons: 'button.btn_inventory',
  sortDropdown: '[data-test="product-sort-container"]',
  shoppingCartLink: '[data-test="shopping-cart-link"]',

  async addAllItemsToCart() {
    await I.usePlaywrightTo('add all items to cart', async ({ page }) => {
      const buttons = page.locator('button.btn_inventory');
      const count = await buttons.count();
      for (let i = 0; i < count; i++) {
        await buttons.nth(i).click();
      }
    });
  },

  async getAllItemNames(): Promise<string[]> {
    return await I.grabTextFromAll(this.itemName);
  },

  sortBy(option: string) {
    I.selectOption(this.sortDropdown, option);
  },

  clickItem(itemName: string) {
    I.click(itemName);
  },

  goToCart() {
    I.click(this.shoppingCartLink);
  },
};
