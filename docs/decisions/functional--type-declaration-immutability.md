# functional/type-declaration-immutability

- **Rule:** `functional/type-declaration-immutability`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional), the `noMutations` rules.
- **Decision:** accepted
- **Why:** A type name that starts with `Readonly` or `Immutable` is a promise, and the rule checks that the type keeps it. Add `readonly` to each property (and `readonly string[]` for nested arrays), or rename the type. A `Mutable*` type that is too immutable needs a new name.
- **Options:** The options of the plugin `recommended` preset. `Immutable*` needs `Immutable`. `ReadonlyDeep*` needs `ReadonlyDeep`. `Readonly*` needs `ReadonlyShallow`. `Mutable*` needs `Mutable` at most.
