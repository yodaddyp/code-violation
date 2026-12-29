# unicorn/no-useless-recursion

- **Rule:** `unicorn/no-useless-recursion`
- **Source:** [`eslint-plugin-unicorn`](https://github.com/sindresorhus/eslint-plugin-unicorn) `recommended` preset.
- **Decision:** rejected
- **Why:** The rule says "use a loop", but `functional/no-let` and `no-await-in-loop` ban the loops that need `let` or `await`, so the rules give opposite advice. Use `map` or `reduce` to build a value, and `for...of` only for side effects. The cost is a lost warning about stack depth on a very long list.
- **Options:** none
