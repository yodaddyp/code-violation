# functional/immutable-data

- **Rule:** `functional/immutable-data`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional), the `noMutations` rules.
- **Decision:** accepted
- **Why:** A changed object or array changes under every other reader. Make a new one with a spread, `toSorted`, `toSpliced` or `with`.
- **Options:** `{ ignoreAccessorPattern: ['ref.current', '*Ref.current'] }`. A write to a variable named `ref` or `...Ref` is how React refs work. A `.current` property on any other name, and a deep write under `ref.current`, still report. `@eslint-react/naming-convention-ref-name` already requires these names. `react-hooks/refs` still bans a write during render in `.tsx` files. The eslint config of this repo turns the rule off in `src/rules`, because the ESTree node types are mutable and rule visitors collect state.
