# typescript-eslint/prefer-optional-chain

- **Rule:** `@typescript-eslint/prefer-optional-chain`
- **Source:** Judged for [code-violation--no-undefined-pass-through](code-violation--no-undefined-pass-through.md).
- **Decision:** rejected
- **Why:** It reports only `x && x.f` chains. It does not report `x === undefined ? undefined : f(x)`, so `code-violation/no-undefined-pass-through` does this work.
- **Options:** none
