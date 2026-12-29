# functional/no-let

- **Rule:** `functional/no-let`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional). The `noMutations` rules, with the options of its `recommended` preset where noted.
- **Decision:** accepted
- **Why:** A `let` can change after other code reads it. Use `const`, and build a new value instead of changing one. The rule also reports `export let`, so it replaces `import-x/no-mutable-exports`. The message is poor. It says "use const instead", and a variable that must change cannot become a `const`. The agent must build the result with `map`, `filter`, `reduce` or a `for...of` loop, and export a `const` or a function.
- **Options:** `{ allowInForLoopInit: false, allowInFunctions: false }`. A `for (let i = 0; ...)` loop is an error too. Use `for...of`.
