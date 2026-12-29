# functional/type-declaration-immutability

- **Rule:** `functional/type-declaration-immutability`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional). The `noMutations` rules, with the options of its `recommended` preset where noted.
- **Decision:** accepted
- **Why:** A type name that starts with `Readonly` or `Immutable` is a promise. The rule checks that the type keeps it. Add `readonly` to each property, or rename the type. The message is poor. It says that the type "is declare to have an immutability of at least" a level, and it does not show the fix.
- **Options:** The options of the `recommended` preset. `Immutable*` needs `Immutable`. `ReadonlyDeep*` needs `ReadonlyDeep`. `Readonly*` needs `ReadonlyShallow`. `Mutable*` needs `Mutable` at most.
