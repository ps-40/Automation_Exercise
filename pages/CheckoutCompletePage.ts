const { I } = inject();

export = {
  completeHeader: '.complete-header',

  seeOrderConfirmation() {
    I.waitForVisible(this.completeHeader);
    I.see('Thank you for your order!', this.completeHeader);
  },
};
