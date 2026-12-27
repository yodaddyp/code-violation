# sonarjs/no-internal-api-use

- **Rule:** `sonarjs/no-internal-api-use`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `import-x/no-relative-packages` reports the same problem, a relative import into `node_modules`. Its message names the package to import instead: "Use `jiti` instead of `../../../node_modules/jiti/lib/jiti.mjs`". The `sonarjs` message does not. Two rules would give two errors for one fix, so the `sonarjs` rule is off.
- **Options:** none
