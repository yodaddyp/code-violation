# functional/prefer-immutable-types

- **Rule:** `functional/prefer-immutable-types`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional), the `noMutations` rules.
- **Decision:** accepted
- **Why:** A function that takes a mutable parameter can change the data of its caller. Put `readonly` on each property of a type from this project, nested arrays included. Use `readonly string[]` for an array.
- **Options:** The options of the plugin `recommended` preset. Parameters of types from this project need `ReadonlyDeep`. A `Readonly<...>` wrapper counts as a library type and gets only the shallow check, so `Readonly<Options>` passes when `Options` has a mutable array. A fixture pins this limit. Parameters of types from a library or package need `ReadonlyShallow`. The eslint config of this repo turns the rule off in `src/rules`, because the ESTree node types are mutable.
