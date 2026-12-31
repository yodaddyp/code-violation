# testing-library/no-render-in-lifecycle

- **Rule:** `testing-library/no-render-in-lifecycle`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A `render` in `beforeEach` or `beforeAll` gives all tests one shared setup. A test then depends on the other tests. The message says that `render` is forbidden in setup. It does not say where to move it. The agent must move `render` into the test body.
- **Options:** none
