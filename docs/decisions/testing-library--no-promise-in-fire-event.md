# testing-library/no-promise-in-fire-event

- **Rule:** `testing-library/no-promise-in-fire-event`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `fireEvent` needs a DOM element. A promise passed to it is a bug. The message tells the agent to pass the DOM element.
- **Options:** none
