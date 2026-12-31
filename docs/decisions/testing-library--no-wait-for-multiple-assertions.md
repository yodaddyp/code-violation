# testing-library/no-wait-for-multiple-assertions

- **Rule:** `testing-library/no-wait-for-multiple-assertions`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `waitFor` runs its callback again until the callback passes. Many assertions in one callback make a failure hard to read. The rule reports an assertion that repeats the argument of an earlier assertion. It does not report every second assertion. The message does not say where to move the assertion.
- **Options:** none
