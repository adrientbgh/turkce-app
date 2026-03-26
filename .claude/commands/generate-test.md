Generate a Playwright test file for a user flow.

Flow to test: $ARGUMENTS

Steps:
1. Use playwright MCP to open the app at http://localhost:3000
2. Manually walk through the described flow step by step
3. At each step, note:
   - The URL
   - The elements interacted with (use data-testid attributes when available)
   - The expected outcome / assertion
4. After completing the flow, generate a Playwright TypeScript test file
5. Save it in web-app/tests/e2e/ with a descriptive filename
6. The test should use @playwright/test
7. Include proper assertions for each step
8. Run the test file to verify it passes
9. If it fails, debug and fix until green
10. Add the test to the test suite in playwright.config.ts if not already there
