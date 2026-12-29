# functional/no-let

- **Rule:** `functional/no-let`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional), the `noMutations` rules.
- **Decision:** accepted
- **Why:** A `let` can change after other code reads it, and `export let` changes under the importer. Use `const`. For a value that changes, build a new value with `map`, `filter` or `reduce` (return a new accumulator with a spread), or pass it as a parameter to a recursive helper.
- **Options:** `{ allowInForLoopInit: false, allowInFunctions: false }`. A `for (let i = 0; ...)` loop is an error too. `for...of` is for side effects only. It replaces `import-x/no-mutable-exports`.
