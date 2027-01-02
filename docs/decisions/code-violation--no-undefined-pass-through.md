# code-violation/no-undefined-pass-through

- **Rule:** `code-violation/no-undefined-pass-through`
- **Source:** A custom rule of this repo. No installed rule reports a hand-written check for `undefined` that returns `undefined`.
- **Decision:** accepted
- **Why:** Agents write `x === undefined ? undefined : f(x)` when a shorter form says the same thing. The rule uses the type of `x` and reports only when `x?.f()` or `x && f(x)` keeps the result.
- **Options:** none
