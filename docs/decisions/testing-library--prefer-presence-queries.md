# testing-library/prefer-presence-queries

- **Rule:** `testing-library/prefer-presence-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** A `getBy*` query throws a clear error when the element is missing, and a `queryBy*` query returns `null`. The agent uses `getBy*` to assert presence and `queryBy*` to assert absence.
- **Options:** none. The preset does not set options.
