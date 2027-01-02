# testing-library/no-unnecessary-act

- **Rule:** `testing-library/no-unnecessary-act`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** Testing Library already wraps `render`, `fireEvent` and `userEvent` in `act`, so an extra `act` adds nothing. The agent removes the `act` wrapper.
- **Options:** none
