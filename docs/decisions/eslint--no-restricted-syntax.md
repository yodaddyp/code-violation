# eslint/no-restricted-syntax

- **Rule:** `no-restricted-syntax`
- **Source:** The review of the type cast ban in this repo.
- **Decision:** rejected
- **Why:** ESLint replaces rule options, so a consumer's own `no-restricted-syntax` entry turns the ban off with no warning. Use a custom rule in the `code-violation` plugin.
- **Options:** none
