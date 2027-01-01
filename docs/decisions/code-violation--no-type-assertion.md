# code-violation/no-type-assertion

- **Rule:** `code-violation/no-type-assertion`
- **Source:** A custom rule of this repo. It replaces `@typescript-eslint/consistent-type-assertions` with `assertionStyle: 'never'`, because that message gives no alternative.
- **Decision:** accepted
- **Why:** A cast hides a type error from the compiler. Every `codeViolation()` consumer gets this rule at `error`. Use a type guard, an annotated `const`, `satisfies`, or a parse of the value.
  The rule reports `value as T` and `<T>value`. It allows `as const`, `<const>` and `satisfies`. Core `no-restricted-syntax` can match these nodes, but a consumer's own `no-restricted-syntax` entry replaces its options and turns the ban off.
- **Options:** none
