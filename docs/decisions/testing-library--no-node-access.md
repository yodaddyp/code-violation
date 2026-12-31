# testing-library/no-node-access

- **Rule:** `testing-library/no-node-access`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** Properties such as `parentElement` and `firstChild` tie a test to the DOM shape. Queries by role or by text match what a user sees. The rule does not flag a node access in a `return` statement. The agent must still avoid it there.
- **Options:** none
