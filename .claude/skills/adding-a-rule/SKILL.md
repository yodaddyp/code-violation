---
name: adding-a-rule
description: Use when the user asks to add a rule, enable an ESLint rule (for example "enable <rule>"), write a lint rule, write a custom rule, or ban a pattern ("ban <pattern>", "stop agents from doing X"). Covers third-party rules and custom rules. Also use before you reject or revisit a rule.
---

# Adding a rule

Follow this skill each time you enable an ESLint rule or write a custom rule in this repo.

## Principles

- A lint error reaches an agent when the agent breaks a rule. The message must tell the agent what to do instead.
- Set every accepted rule to `error`. Set every rejected rule to `off`. Never use `warn`. Agents ignore warnings.
- Do not allow inline `eslint-disable` comments.
- Record every decision, including rejections. Then nobody reviews the same rule twice, and no agent adds a rejected rule back.

## Layout

Follow the layout of the existing code. Create a folder only with the first file that needs it.

- Custom rules go in `src/rules/<rule-name>/`.
- Fixtures go in `tests/fixtures/<plugin>--<rule-name>/`.
- One test file, `tests/code-violation.test.ts`, runs every fixture. It also compares the resolved rules with `tests/rules.snapshot.json`. Never edit the snapshot by hand.

## Steps

### 1. Read the decision record

1. Look for `docs/decisions/<plugin>--<rule-name>.md`. Core rules use `eslint` as the plugin.
2. Read the format in `docs/decisions/README.md`.
3. If the record says `rejected`, tell the user the reason from the record. If the user still wants the rule, add it in the same PR. Update the record with the new decision and the new reason.
4. If the record says `accepted` and the user wants to reject the rule, follow "Reject a rule" below. Update the record with the new decision and the new reason.
5. If no record exists, continue. You will create one in step 5.

The owner reviews every PR, so the owner approves each change of decision.

### 2. Enable the rule or write it

Check `docs/sources.md` for rule sources before you write a custom rule.

- **Third-party rule:** Enable it in the config at `error`. Set the options that the decision needs.
- **Custom rule:** Write the rule source in the place that the scaffold gives for rules. Register it in the plugin. Enable it in the config at `error`.

Make one rule for each ban. A decision record holds one decision, so each ban needs its own rule ID.

Do not use `no-restricted-syntax`, `no-restricted-imports` or `no-restricted-properties` for a new ban. Each of these holds many unrelated bans under one rule ID. One record cannot describe them. Write a named custom rule instead. Write a custom rule only when no existing rule does the job, and say why in the record.

### 3. Write the error message

The message is an instruction. Use this shape: say what is wrong, then say what to do instead.

- Bad: `Do not use pattern X.`
- Good: `Do not use pattern X. Use pattern Y instead, for example `Y(value)`.`

Rules for the message:

- Name the replacement. Do not say only "avoid".
- Give a short example when the fix is not obvious.
- Use short sentences and the active voice.
- Never end with a question or a hint. Give a direct instruction.

For a third-party rule with a poor message, replace it with the helpers in `src/agent-messages/`:

1. Add the new text to the message file of the plugin in `src/agent-messages/messages/` (`core.ts` for core ESLint rules, `typescript-eslint.ts` for `@typescript-eslint`). Key it by rule name, then `messageId`. For a new plugin, add a file there and register it in `message-registry.ts`. Do not call the helpers in a config. `applyAgentMessages` runs last in `codeViolation()` and applies every message file. The rule ID of a plugin rule does not change.
2. A core ESLint rule cannot be replaced under its own ID. The package runs it as `code-violation/<core-rule-name>`, and `applyAgentMessages` renames every config entry of the core rule. Write the rule in configs under its core name. The fixture folder is `code-violation--<core-rule-name>`.
3. A `messageId` that the rule does not have makes the config throw. A plugin upgrade that renames a message fails the tests.

### 4. Add a fixture that must fail

Do this for every rule, third-party or custom.

1. Add a fixture file that breaks the rule. Put it where the scaffold keeps fixtures.
2. Add a test that runs ESLint on the fixture with the package's exported config.
3. Assert that ESLint reports the rule ID on the fixture.

Test a custom rule the same way. Do not use `RuleTester`. A custom rule fixture folder also holds an `expected.json` file: `{ "message": "<exact message>", "lines": [<line of each report, in order>] }`. A rule with many messages uses a list of these objects. The test asserts that the reports of the rule on `must-report.ts` have exactly these lines and messages. Every rule with a replaced message needs this file too.

Do not test with a hand-made config. Use the exported config. This catches a rule that a later config block replaces without notice. For example, two config blocks can set the same rule with different options. The last block wins and removes the earlier options.

### 5. Add or update the decision record

1. Create or update `docs/decisions/<plugin>--<rule-name>.md`.
2. Fill each field that `docs/decisions/README.md` lists.
3. For a replaced message, add the Message field with the exact text that the agent sees.
4. For a rejection, write the reason clearly. Do not add the rule.

### 6. Update the snapshot

Do this after any rule change.

1. Run the tests. The snapshot test fails when a rule is added, removed, or changes severity or options.
2. Read the snapshot diff.
3. Check that each changed rule has a decision record. Add the missing records.
4. Update the snapshot with `npx vitest run -u`.

## Reject a rule

A base set turns many rules on. Examples are `typescript-eslint` `strictTypeChecked` and `eslint-plugin-unicorn` recommended. Leaving a rule out of the config does not reject it.

1. Set the rule to `off` in the config.
2. Add a fixture test. Run ESLint on a fixture with the exported config. Assert that ESLint does not report the rule.
3. Write the record with the decision `rejected`, and give the reason.

A rejected rule that no preset turns on needs only its record. Off and a must-not-report fixture are only for a rule that a preset turns on.

## Before you finish

- The rule runs at `error`, or is `off` when rejected.
- The message says what to do instead.
- The fixture test fails if the config changes the rule outcome.
- The decision record exists.
- The snapshot is up to date, and each change in it has a record.
- If the repo has a `CHANGELOG.md`, add one short line that says what a consumer gets.
