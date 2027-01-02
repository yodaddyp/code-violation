# testing-library/prefer-user-event

- **Rule:** `testing-library/prefer-user-event`
- **Source:** `eslint-plugin-testing-library` 7.16.4. The `flat/react` preset does not turn this rule on. The repo adds it, and it is required.
- **Decision:** accepted
- **Why:** `fireEvent` dispatches one DOM event, and `userEvent` runs the full sequence, such as focus and pointer events. The agent uses `userEvent`.
- **Options:** none
