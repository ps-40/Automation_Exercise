const { I } = inject();

export = {
  cartItems: '.cart_item',
  cartItemName: '.inventory_item_name',
  checkoutButton: '[data-test="checkout"]',

  removeButtons: '.cart_item button.cart_button',

  async getCartItemCount(): Promise<number> {
    return await I.grabNumberOfVisibleElements(this.cartItems);
  },

  async getCartItemNames(): Promise<string[]> {
    return await I.grabTextFromAll(this.cartItemName);
  },

  async removeItem(index: number) {
    await I.usePlaywrightTo('remove cart item', async ({ page }) => {
      const buttons = page.locator('.cart_item button.cart_button');
      await buttons.nth(index - 1).click();
    });
  },

  checkout() {
    I.click(this.checkoutButton);
  },

  seeItemInCart(itemName: string) {
    I.see(itemName, this.cartItems);
  },
};
