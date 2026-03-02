const { I } = inject();

export = {
  cartItems: '.cart_item',
  itemName: '.inventory_item_name',
  totalLabel: '.summary_total_label',
  finishButton: '[data-test="finish"]',

  async getItemCount(): Promise<number> {
    return await I.grabNumberOfVisibleElements(this.cartItems);
  },

  async getItemNames(): Promise<string[]> {
    return await I.grabTextFromAll(this.itemName);
  },

  finish() {
    I.click(this.finishButton);
  },
};
