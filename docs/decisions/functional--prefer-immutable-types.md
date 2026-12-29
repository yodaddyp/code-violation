# functional/prefer-immutable-types

- **Rule:** `functional/prefer-immutable-types`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional), the `noMutations` rules.
- **Decision:** accepted
- **Why:** A function that takes a mutable parameter can change the data of its caller. Mark the parameter `readonly`, for example `readonly string[]` or `Readonly<Options>`.
- **Options:** The options of the plugin `recommended` preset. Parameters of types from this project need `ReadonlyDeep`. Parameters of types from a library or package need `ReadonlyShallow`. The eslint config of this repo turns the rule off in `src/rules`, because the ESTree node types are mutable.
