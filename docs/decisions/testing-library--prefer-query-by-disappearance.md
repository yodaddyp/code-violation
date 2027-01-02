# testing-library/prefer-query-by-disappearance

- **Rule:** `testing-library/prefer-query-by-disappearance`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A `getBy*` query throws when the element is gone, and a `queryBy*` query returns `null`. The agent uses `queryBy*` to wait for an element to disappear.
- **Options:** none
