# testing-library/prefer-user-event

- **Rule:** `testing-library/prefer-user-event`
- **Source:** `eslint-plugin-testing-library` 7.16.4. The `flat/react` preset does not turn this rule on. The repo adds it, and it is required.
- **Decision:** accepted
- **Why:** `userEvent` runs the full event sequence, such as focus and pointer events. `fireEvent` dispatches one DOM event. The message names the `userEvent` method to use.
- **Options:** none
