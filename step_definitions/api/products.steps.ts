const assert = require('assert');
const { I } = inject();

let responseData: any;
let productPayload: any;
let responseTime: number;
let storedProductData: any;

// --- GET Steps ---

When('I send a GET request to {string}', async (endpoint: string) => {
  const response = await I.sendGetRequest(endpoint);
  responseData = response.data;
});

Then('the response status code should be {int}', (statusCode: number) => {
  I.seeResponseCodeIs(statusCode);
});

Then('the response should contain a list of products', () => {
  assert.ok(responseData.products, 'Response should have a products array');
  assert.ok(responseData.products.length > 0, 'Products array should not be empty');
});

Then('I print the titles of products with odd IDs', () => {
  const products = responseData.products;
  console.log('\n=== Products with Odd IDs ===');
  products
    .filter((p: any) => p.id % 2 !== 0)
    .forEach((p: any) => {
      console.log(`  ID ${p.id}: ${p.title}`);
    });
  console.log('=============================\n');
});

// --- POST Steps ---

Given(
  'I have a new product payload with title {string} description {string} price {float} and brand {string}',
  (title: string, description: string, price: number, brand: string) => {
    productPayload = { title, description, price, brand };
  },
);

When('I send a POST request to {string} with the product payload', async (endpoint: string) => {
  const response = await I.sendPostRequest(endpoint, productPayload);
  responseData = response.data;
});

Then('the response should contain title {string}', (title: string) => {
  assert.strictEqual(responseData.title, title, `Expected title "${title}" but got "${responseData.title}"`);
});

Then('the response should contain description {string}', (description: string) => {
  assert.strictEqual(
    responseData.description,
    description,
    `Expected description "${description}" but got "${responseData.description}"`,
  );
});

Then('the response should contain price {float}', (price: number) => {
  assert.strictEqual(responseData.price, price, `Expected price ${price} but got ${responseData.price}`);
});

Then('the response should contain brand {string}', (brand: string) => {
  assert.strictEqual(responseData.brand, brand, `Expected brand "${brand}" but got "${responseData.brand}"`);
});

// --- PUT Steps ---

Then('I store the product data', () => {
  storedProductData = { ...responseData };
});

When('I send a PUT request to {string} with title {string}', async (endpoint: string, title: string) => {
  const response = await I.sendPutRequest(endpoint, { title });
  responseData = response.data;
});

Then('the response should retain the original product data', () => {
  assert.strictEqual(
    responseData.price,
    storedProductData.price,
    `Expected price ${storedProductData.price} but got ${responseData.price}`,
  );
  assert.strictEqual(
    responseData.brand,
    storedProductData.brand,
    `Expected brand "${storedProductData.brand}" but got "${responseData.brand}"`,
  );
});

// --- Performance Steps ---

When('I send a GET request to {string} and measure response time', async (endpoint: string) => {
  const startTime = Date.now();
  const response = await I.sendGetRequest(endpoint);
  responseTime = Date.now() - startTime;
  responseData = response.data;
  console.log(`  Response time for ${endpoint}: ${responseTime}ms`);
});

Then('the response time should be less than or equal to {int} milliseconds', (maxTime: number) => {
  assert.ok(
    responseTime <= maxTime,
    `Response time ${responseTime}ms exceeded maximum ${maxTime}ms`,
  );
});
