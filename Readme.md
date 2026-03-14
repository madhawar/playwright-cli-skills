Installation
npm install -g @playwright/cli@latest
playwright-cli --help
Installing skills
Claude Code, GitHub Copilot and others will use the locally installed skills.

playwright-cli install --skills

https://github.com/microsoft/playwright-cli

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    npx playwright test

https://playwright.dev/docs/intro