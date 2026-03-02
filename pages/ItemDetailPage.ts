const { I } = inject();

export = {
  itemName: '.inventory_details_name',
  addToCartButton: '[data-test="add-to-cart"]',
  backButton: '[data-test="back-to-products"]',

  addToCart() {
    I.click(this.addToCartButton);
  },

  seeItemName(name: string) {
    I.see(name, this.itemName);
  },
};
