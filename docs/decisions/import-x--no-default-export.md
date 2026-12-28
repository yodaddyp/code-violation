# import-x/no-default-export

- **Rule:** `import-x/no-default-export`
- **Source:** [eslint-plugin-import-x](https://github.com/un-ts/eslint-plugin-import-x).
- **Decision:** rejected
- **Why:** The rule bans every default export and has no exception. Tools load some files by their default export, for example `*.config.*` files and Storybook stories, so each project would need overrides. It also conflicts with `code-violation/single-export` in the `'default'` style. See [code-violation--single-export.md](code-violation--single-export.md).
- **Options:** none
