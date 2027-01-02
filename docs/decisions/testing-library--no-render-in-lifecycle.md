# testing-library/no-render-in-lifecycle

- **Rule:** `testing-library/no-render-in-lifecycle`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A `render` in `beforeEach` or `beforeAll` makes a test depend on the other tests. The agent moves `render` into the test body.
- **Options:** none
