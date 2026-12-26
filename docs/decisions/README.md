# Decision records

Each rule has one decision record. The record shows if the rule is on, and why.

Write a record for every rule that someone reviews. Write one for a rejection too. Then nobody reviews the same rule twice, and no agent adds a rejected rule back.

## File name

`docs/decisions/<plugin>--<rule-name>.md`

- Use two hyphens between the plugin and the rule name.
- Core ESLint rules use `eslint` as the plugin.
- For a scoped plugin, drop the `@` and the `/`. Example: `@typescript-eslint/no-explicit-any` becomes `typescript-eslint--no-explicit-any.md`.

## Fields

| Field    | Content                                                                 |
| -------- | ----------------------------------------------------------------------- |
| Rule     | The full rule ID.                                                       |
| Source   | Where the idea came from. Give a link or a name.                        |
| Decision | `accepted` or `rejected`.                                               |
| Why      | One or two lines.                                                       |
| Options  | The options that the rule uses. Write `none` if it has no options.      |
| Date     | The date of the decision, as `YYYY-MM-DD`.                              |

For a third-party rule with a poor error message, add a line to Why. Say that the message is poor, and what the agent should do instead.

To overrule a decision, open a PR that changes the record. Write the new reason in Why.

## Example

File: `docs/decisions/eslint--no-restricted-syntax.md`

```md
# eslint/no-restricted-syntax

- **Rule:** `no-restricted-syntax`
- **Source:** [eslint-config-ai-agent](https://www.pkgstats.com/pkg:eslint-config-ai-agent)
- **Decision:** accepted
- **Why:** Agents add enums. A union of string literals is simpler. The custom message names the replacement.
- **Options:** `TSEnumDeclaration` with a `message` that tells the agent to use a union of string literals.
- **Date:** 2026-01-15
```
