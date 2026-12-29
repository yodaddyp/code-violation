# functional/prefer-immutable-types

- **Rule:** `functional/prefer-immutable-types`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional). The `noMutations` rules, with the options of its `recommended` preset where noted.
- **Decision:** accepted
- **Why:** A function that takes a mutable parameter can change the data of its caller. Mark a parameter `readonly`, for example `readonly string[]` or `Readonly<Options>`. The message is poor. It names the required level and the actual level, and it does not show the fix. The agent must add `readonly` to the parameter type.
- **Options:** The options of the `recommended` preset. Parameters of types from this project need `ReadonlyDeep`. Parameters of types from a library or package need `ReadonlyShallow`. Other checks are off. The eslint config of this repo turns the rule off in `src/rules`, because the ESTree node types are mutable.
