# Tradeling Test Automation Framework

Playwright test automation framework built with TypeScript for E2E testing.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Scripts](#test-scripts)
- [Writing Tests](#writing-tests)
- [Page Object Model](#page-object-model)
- [Test Reports](#test-reports)
- [Configuration](#configuration)
- [Best Practices](#best-practices)

## ✨ Features

- 🎭 **Playwright** - Modern, reliable web testing framework
- 📘 **TypeScript** - Type-safe test automation
- 🏗️ **Page Object Model** - Maintainable test architecture
- 🔧 **Custom Fixtures** - Reusable test setup and teardown
- 📊 **Multiple Reporters** - HTML, JSON, JUnit reports
- 🔍 **ESLint & Prettier** - Code quality and formatting
- 🧪 **UI Testing** - Comprehensive test coverage
- 🔄 **Utility Functions** - Reusable helper functions

## 📁 Project Structure

```
Tradeling/
├── fixtures/
│   └── page-fixtures.ts          # Custom test fixtures
├── pages/
│   ├── base-page.ts               # Base page class
│   ├── categories-page.ts         # Categories page object
│   ├── deals-page.ts              # Deals page object
├── tests/
│   └── ui/
│       ├── categories.ui.spec.ts  # Categories UI tests
│       └── deals.ui.spec.ts       # Deals UI tests
├── utils/
│   └── wait-utils.ts              # Wait helper functions
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Project dependencies
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🔧 Prerequisites

- **Node.js** (v18 or higher)
- **npm**
- **Git**

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hager-yousri/Tradeling.git
   cd Tradeling
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install:browsers
   ```

## 🚀 Running Tests

### Run all tests
```bash
npm run test
```

### Run UI tests only
```bash
npm run test:ui
```

### Run API tests only
```bash
npm run test:api
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test tests/ui/categories.ui.spec.ts
```

### Run tests for specific project
```bash
npm run test:dev-chromium
npm run test:prod-chromium
```

## 📜 Test Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | Run UI tests only |
| `npm run test:api` | Run API tests only |
| `npm run test:headed` | Run tests with browser visible |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:dev-chromium` | Run dev environment tests in Chromium |
| `npm run test:prod-chromium` | Run prod environment tests in Chromium |
| `npm run report` | Open HTML test report |
| `npm run lint` | Check code quality |
| `npm run lint:fix` | Fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npm run report
```

Reports are generated in:
- **HTML Report**: `playwright-report/index.html`
- **JSON Report**: `test-results/test-results.json`
- **JUnit Report**: `test-results/junit-report.xml`

## 👤 Author

**Hager Yousri**

- GitHub: [@hager-yousri](https://github.com/hager-yousri)

