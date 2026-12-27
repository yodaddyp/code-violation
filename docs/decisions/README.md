# Decision records

Each rule has one decision record. The record shows if the rule is on, and why.

Write a record for every rule that someone reviews. Write one for a rejection too. Then nobody reviews the same rule twice, and no agent adds a rejected rule back.

## Presets and their rules

A preset has one record. Name the file after the preset, for example `eslint--recommended.md`.

Each rule that the owner changes or turns off inside a preset has its own record. This record uses the rule ID in its file name.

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
| Message  | Only when the package replaces the message. The exact message that the agent sees. |
| Why      | One or two lines.                                                       |
| Options  | The options that the rule uses. Write `none` if it has no options.      |

When the package replaces the message of a rule, add the Message field. Write the exact text that the agent sees. A rule with many replaced messages lists each one with its `messageId`.

A replaced core rule has its own record under the `code-violation` plugin, for example `code-violation--no-empty.md`. The rule ID is `code-violation/no-empty`. `codeViolation()` moves each config entry of the core rule to the copy, with its severity and options.

To overrule a decision, open a PR that changes the record. Update Decision and Why. Git history holds the date and the author.

## Example

This is a fictional example. It is not a real decision.

File: `docs/decisions/example-plugin--no-example-pattern.md`

```md
# example-plugin/no-example-pattern

- **Rule:** `example-plugin/no-example-pattern`
- **Source:** Example source name or link
- **Decision:** accepted
- **Why:** Example reason in one or two lines. Say what the agent does instead.
- **Options:** none
```
