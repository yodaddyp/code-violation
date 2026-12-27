# sonarjs/recommended

- **Rule:** The `eslint-plugin-sonarjs` `recommended` preset. It sets many `sonarjs/*` rules.
- **Source:** Base sets in [docs/sources.md](../sources.md). SonarSource maintains the preset.
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It finds bugs that the other presets miss, for example `sonarjs/no-identical-functions`, `sonarjs/no-nested-conditional` and `sonarjs/cognitive-complexity`. It also holds security rules and rules for tests, React, Vue, AWS and Lodash. These rules only report when the code uses that API. The repo turns off the rules that duplicate a core, `typescript-eslint` or `code-violation` rule, so one problem gives one error. Each of these rules has its own record. The repo extends the preset and does not copy it.
- **Options:** none
