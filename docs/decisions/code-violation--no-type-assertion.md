# code-violation/no-type-assertion

- **Rule:** `code-violation/no-type-assertion`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A cast hides a type error from the compiler. Every `codeViolation()` consumer gets this rule at `error`. Use a type guard, an annotated `const`, `satisfies`, or a parse of the value.
  The rule reports `value as T` and `<T>value`. It allows `as const`, `<const>` and `satisfies`.
- **Options:** none
