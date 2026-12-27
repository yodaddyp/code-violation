# unicorn/no-nested-ternary

- **Rule:** `unicorn/no-nested-ternary`
- **Source:** Duplicate check for the [unicorn--recommended](unicorn--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-nested-conditional` reports each nested ternary. The `unicorn` rule allows a nested ternary in parentheses, so the two rules give opposite advice for the same code. The `sonarjs` rule stays on, and the `unicorn` rule is off.
- **Options:** none
