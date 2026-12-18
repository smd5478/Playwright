# Playwright Test Automation Portfolio

## Project Overview

This project is a test automation portfolio developed using **Playwright** and **JavaScript**.

The goal is to demonstrate practical experience in web application testing, includingig test automation, reusable test helpers, and structured test organization.

Tests are performed against the public demo application [Practice Software Testing](https://practicesoftwaretesting.com/).

## Technologies

- JavaScript
- Playwright Test
- Node.js
- Git and GitHub

## Test Coverage

The project is organized into the following test areas:

| Area | Test Scenarios |
|---|---|
| Authentication | Registration, Login, Forgot Password |
| Products | Product details, Categories, Filters |
| Shopping Cart | Add to Cart, Checkout |
| Favorites | Add and manage favorites |
| Product Comparison | Compare products |
| Contact | Contact form |

## Project Structure

```text
Playwright/
├── tests/
│   ├── authentication/
│   ├── interface/
│   ├── products/
│   ├── cart/
│   ├── favorites/
│   ├── compare/
│   └── contact/
├── helpers/
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/smd5478/Playwright.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/authentication/Login.spec.js
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

## Future Improvements

- Expand test coverage.
- Improve test stability and maintainability.
- Add API testing.
- Integrate automated tests into a CI/CD pipeline.
- Explore Docker for test execution.

---

**Author:** QA Tester | Test Automation Portfolio