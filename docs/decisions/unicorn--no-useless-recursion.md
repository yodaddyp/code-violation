# unicorn/no-useless-recursion

- **Rule:** `unicorn/no-useless-recursion`
- **Source:** [`eslint-plugin-unicorn`](https://github.com/sindresorhus/eslint-plugin-unicorn) `recommended` preset.
- **Decision:** rejected
- **Why:** The rule says "use a loop", but `functional/no-let` bans the loop that needs `let`, and `no-await-in-loop` bans `await` in a loop. Recursion with the state in parameters is the legal shape, so the two rules give opposite advice. The cost is a lost warning about stack depth on a very long list. Use `for...of` or `map` for a list.
- **Options:** none
