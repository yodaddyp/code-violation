---
name: adding-a-rule
description: Use when the user asks to add a rule, enable an ESLint rule (for example "enable no-restricted-syntax" or "enable <rule>"), write a lint rule, write a custom rule, or ban a pattern ("ban <pattern>", "stop agents from doing X"). Covers third-party rules and custom rules. Also use before you reject or revisit a rule.
---

# Adding a rule

Follow this skill each time you enable an ESLint rule or write a custom rule in this repo.

## Principles

- A lint error reaches an agent when the agent breaks a rule. The message must tell the agent what to do instead.
- Set every rule to `error`. Never use `warn`. Agents ignore warnings.
- Do not allow inline `eslint-disable` comments.
- Record every decision, including rejections. Then nobody reviews the same rule twice, and no agent adds a rejected rule back.

## Package status

No package exists yet. The first rule PR creates the package scaffold.

- If the scaffold does not exist, create it in the same PR as the first rule. Keep it minimal.
- If the scaffold exists, follow its layout. Find where each of these goes: rule source, rule tests, fixtures, configs.
- Do not copy file paths from this skill. This skill names roles only.

## Steps

### 1. Read the decision record

1. Look for `docs/decisions/<plugin>--<rule-name>.md`. Core rules use `eslint` as the plugin.
2. Read the format in `docs/decisions/README.md`.
3. If the record says `rejected`, stop. Do not add the rule. Tell the user the reason from the record.
4. If the user wants to overrule a rejection, tell them to open a PR that changes the record. Do not add the rule yourself.
5. If no record exists, continue. You will create one in step 6.

### 2. Enable the rule or write it

Check `docs/sources.md` for rule sources before you write a custom rule.

- **Third-party rule:** Enable it in the config at `error`. Set the options that the decision needs.
- **Custom rule:** Write the rule source in the place that the scaffold gives for rules. Register it in the plugin. Enable it in the config at `error`.

Write a custom rule only when no existing rule does the job. State the reason in the decision record.

### 3. Write the error message

The message is an instruction. Use this shape: say what is wrong, then say what to do instead.

- Bad: `Do not use enums.`
- Good: `Do not use enums. Use a union of string literals, for example type Status = 'open' | 'closed'.`

Rules for the message:

- Name the replacement. Do not say only "avoid".
- Give a short example when the fix is not obvious.
- Use short sentences and the active voice.
- Never end with a question or a hint. Give a direct instruction.

For a third-party rule with a poor message:

1. Replace the message with a custom one when the rule has a message option. For `no-restricted-syntax` and `no-restricted-imports`, set the `message` field.
2. If the rule has no message option, write in the decision record that the message is poor. State what the agent sees and what it should do.

### 4. Test a custom rule with RuleTester

Add `RuleTester` tests next to the rule. Follow the test layout that the scaffold gives.

- Add `valid` cases. Include cases that look close to the bad pattern but are fine.
- Add `invalid` cases. Assert the `messageId` or the message text.
- Test the message text for at least one invalid case. The message is part of the rule.

### 5. Add a fixture that must fail

Do this for every rule, third-party or custom.

1. Add a fixture file that breaks the rule. Put it where the scaffold keeps fixtures.
2. Add a test that runs ESLint on the fixture with the package's exported config.
3. Assert that ESLint reports the rule ID on the fixture.

Do not test with a hand-made config. Use the exported config. This catches a rule that a later config block replaces without notice. For example, several blocks can set `no-restricted-syntax`. The last block wins and removes the earlier options.

### 6. Add or update the decision record

1. Create or update `docs/decisions/<plugin>--<rule-name>.md`.
2. Fill each field that `docs/decisions/README.md` lists.
3. For a third-party rule with a poor message, note it in the record.
4. For a rejection, write the reason clearly. Do not add the rule.

## Before you finish

- The rule runs at `error`.
- The message says what to do instead.
- The fixture test fails if the rule is removed from the exported config.
- The decision record exists and has a date.
- If the repo has a `CHANGELOG.md`, add one short line that says what a consumer gets.
