# Gherkin BDD Demo (Playwright + playwright-bdd + Allure)

[![BDD tests](https://github.com/mghazalde/gherkin-bdd-playwright-demo/actions/workflows/bdd-tests.yml/badge.svg)](https://github.com/mghazalde/gherkin-bdd-playwright-demo/actions/workflows/bdd-tests.yml)

Author: Mohamed Ghazal, Senior QA / Test Automation Lead.

A portfolio project showing behaviour-driven development (BDD) with **Gherkin**:
plain-language feature files, step definitions in TypeScript, and a full
**Page Object Model**. The scenarios run on Playwright through
[playwright-bdd](https://github.com/vitalets/playwright-bdd) and produce an
**Allure report** on every push.

**Live Allure report:** https://mghazalde.github.io/gherkin-bdd-playwright-demo/

## Application under test

[the-internet.herokuapp.com](https://the-internet.herokuapp.com/), a public practice
site maintained by Sauce Labs ([source](https://github.com/saucelabs/the-internet)).
The demo login it publishes is used: user `tomsmith`, password `SuperSecretPassword!`.

## Feature files

| Feature | Test cases | What it covers |
| --- | --- | --- |
| `login.feature` | 4 (a Scenario Outline with 2 examples, plus 2 scenarios) | Background, successful login, logout, rejected credentials |
| `add_remove_elements.feature` | 2 | Adding and deleting elements |
| `dropdown.feature` | 3 (a Scenario Outline with 2 examples, plus 1 scenario) | Default state and selecting an option |
| `checkboxes.feature` | 2 | Default state and toggling |
| `dynamic_loading.feature` | 2 | Waiting for content that loads late, without fixed sleeps |

13 test cases in total after the Scenario Outlines are expanded. The Gherkin features used:
`Feature`, `Background`, `Scenario`, `Scenario Outline` with `Examples` tables, and tags (`@smoke`, `@login`, ...).

## How it fits together

```
features/*.feature   Gherkin scenarios in plain language (Given / When / Then)
steps/*.steps.ts     Step definitions: each step calls page-object methods and holds the assertion
steps/fixtures.ts    Page objects exposed as fixtures, so steps get what they need
pages/*.ts           Page Object Model: one class per page, over a shared BasePage
playwright.config.ts Connects the features and steps (bddgen) and the Allure reporter
```

Page Object Model: locators and page interactions live in the page classes only.
Steps call page methods and assert; the feature files never mention selectors.

## Tech stack

| Layer | Choice |
| --- | --- |
| Language | TypeScript |
| Gherkin runner | playwright-bdd (generates Playwright specs from the feature files) |
| Test runner | Playwright Test, system Chrome, headless |
| Reporting | Allure (allure-playwright), published to GitHub Pages |
| CI | GitHub Actions on `ubuntu-latest` |

## Run it locally

```bash
npm ci
npx playwright install chrome   # or have Google Chrome installed
npm test                          # bddgen, then playwright test
npm run report                    # builds allure-report/ from allure-results/
```

Run one tag: `npx bddgen && npx playwright test --grep @smoke`.

## Notes

The step definitions are shared across scenarios (a step text can be defined once).
Built with AI assistance.
