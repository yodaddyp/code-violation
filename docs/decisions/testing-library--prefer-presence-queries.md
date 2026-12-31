# testing-library/prefer-presence-queries

- **Rule:** `testing-library/prefer-presence-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** A `getBy*` query throws a clear error when the element is missing. A `queryBy*` query returns `null`. The rule makes the agent use the query that fits the assertion. The message names the query to use.
- **Options:** none. The preset does not set options.
