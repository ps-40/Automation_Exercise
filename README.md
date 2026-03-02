# Automation Exercise

Test automation framework built with CodeceptJS, Playwright, Gherkin (BDD), and Allure reporting.

## Tech Stack

- **Language**: TypeScript
- **Web Automation**: Playwright (via CodeceptJS)
- **Test Framework**: CodeceptJS with Gherkin (Cucumber BDD)
- **API Testing**: CodeceptJS REST + JSONResponse helpers
- **Reporting**: Allure

## Prerequisites

- Node.js >= 20
- npm

## Installation

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests
npm test

# Run only web tests
npm run test:web

# Run only API tests
npm run test:api

# Run in headless mode
HEADLESS=true npm test

# Run with debug output
npm run test:verbose
```

## Allure Reporting

```bash
# Generate and open Allure report
npm run allure:report
```

## Project Structure

```
features/           Gherkin feature files (BDD scenarios)
  web/              Web UI test scenarios (saucedemo.com)
  api/              API test scenarios (dummyjson.com)
step_definitions/   Gherkin step implementations
  web/              Web step definitions
  api/              API step definitions
pages/              Page Object Model classes
helpers/            Custom CodeceptJS helpers
data/               Test data (credentials, API payloads)
```

## Test Scenarios

### Web Tests (https://www.saucedemo.com)

| Scenario | Description |
|---|---|
| Complete Purchase | Login, add all items, remove 3rd, checkout, confirm order |
| Problem User | Login as problem_user, navigate to item, add to cart |
| Product Sorting | Verify A-Z and Z-A sort order |
| Locked User | Verify login error for locked_out_user |

### API Tests (https://dummyjson.com)

| Scenario | Description |
|---|---|
| Get All Products | GET /products, print odd-ID titles |
| Create Product | POST /products/add, validate response |
| Update Product | GET then PUT /products/3, validate update |
| Performance Test | Parametrized delay test (0, 5000, 6000ms) |

## Expected Test Results

- **Problem User** test fails by design: saucedemo's `problem_user` account has intentional UI bugs
- **Performance delay=5000** test fails by design: response time exceeds 1000ms threshold, demonstrating performance violation detection
