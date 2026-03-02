const { I } = inject();

export = {
  firstNameField: '[data-test="firstName"]',
  lastNameField: '[data-test="lastName"]',
  postalCodeField: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',

  fillForm(firstName: string, lastName: string, postalCode: string) {
    I.fillField(this.firstNameField, firstName);
    I.fillField(this.lastNameField, lastName);
    I.fillField(this.postalCodeField, postalCode);
  },

  continue() {
    I.click(this.continueButton);
  },
};
