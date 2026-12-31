# testing-library/no-dom-import

- **Rule:** `testing-library/no-dom-import`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** The `@testing-library/dom` package does not render React components. A React test must import from `@testing-library/react`. The message names the module to import.
- **Options:** `'react'`. The preset sets this value.
