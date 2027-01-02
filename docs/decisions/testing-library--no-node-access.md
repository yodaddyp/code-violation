# testing-library/no-node-access

- **Rule:** `testing-library/no-node-access`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** Properties such as `parentElement` and `firstChild` tie a test to the DOM shape. The agent queries by role or by text.
- **Options:** none
