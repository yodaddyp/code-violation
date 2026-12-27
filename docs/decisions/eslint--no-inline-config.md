# eslint/no-inline-config

- **Rule:** `linterOptions.noInlineConfig`
- **Source:** The `adding-a-rule` skill and the README, which say that inline `eslint-disable` comments are off.
- **Decision:** accepted
- **Why:** Agents switch a rule off with one comment. With `noInlineConfig`, ESLint ignores every inline config comment, such as `eslint-disable`, so the rule still reports. `reportUnusedInlineConfigs` reports each such comment as an error. A consumer can still change rules in their own ESLint config file.
- **Options:** `noInlineConfig: true`, `reportUnusedInlineConfigs: 'error'`
