# testing-library/no-dom-import

- **Rule:** `testing-library/no-dom-import`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** The `@testing-library/dom` package does not render React components. The agent imports from `@testing-library/react`.
- **Options:** `'react'`. The preset sets this value.
