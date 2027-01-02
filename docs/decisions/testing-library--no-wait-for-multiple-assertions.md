# testing-library/no-wait-for-multiple-assertions

- **Rule:** `testing-library/no-wait-for-multiple-assertions`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `waitFor` runs its callback until it passes, so many assertions in one callback make a failure hard to read. The agent keeps one assertion in `waitFor` and moves the others after it.
- **Options:** none
