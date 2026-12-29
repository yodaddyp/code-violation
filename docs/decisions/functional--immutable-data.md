# functional/immutable-data

- **Rule:** `functional/immutable-data`
- **Source:** [`eslint-plugin-functional`](https://github.com/eslint-functional/eslint-plugin-functional). The `noMutations` rules, with the options of its `recommended` preset where noted.
- **Decision:** accepted
- **Why:** A changed object or array hides the change from every other reader. Make a new object or array with a spread, `toSorted`, `toSpliced` or `with`. The message is poor. It says only "Modifying an existing object/array is not allowed", and it does not name the replacement. The agent must copy the value and change the copy.
- **Options:** none
