# testing-library/prefer-screen-queries

- **Rule:** `testing-library/prefer-screen-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** `screen` is one place for all queries. Destructuring queries from `render` ties each query to the render result. The message names `screen`.
- **Options:** none
