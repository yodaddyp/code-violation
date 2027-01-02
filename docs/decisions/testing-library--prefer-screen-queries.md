# testing-library/prefer-screen-queries

- **Rule:** `testing-library/prefer-screen-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** Queries destructured from `render` tie each query to the render result. The agent uses the queries on `screen`.
- **Options:** none
