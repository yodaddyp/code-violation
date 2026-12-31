# testing-library/prefer-query-by-disappearance

- **Rule:** `testing-library/prefer-query-by-disappearance`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A `queryBy*` query returns `null` when the element is gone. A `getBy*` query throws instead. The message names `queryBy*`.
- **Options:** none
