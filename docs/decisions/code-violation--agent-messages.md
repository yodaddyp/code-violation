# code-violation/agent-messages

- **Rule:** The helpers `withAgentMessages` and `withPluginAgentMessages` in `src/agent-messages/`. They are not a rule. They replace the message of a rule.
- **Source:** The owner's decision that a message must tell the agent what to do instead. The agent sees the lint message, not the decision record.
- **Decision:** accepted
- **Why:** A copy of a rule module gets the new text in `meta.messages`, keyed by `messageId`. `create()` does not change. A `messageId` that the rule does not have makes the config throw, so a plugin upgrade that renames a message fails the tests. A plugin rule keeps its rule ID, because `withPluginAgentMessages` returns a copy of the plugin, and `replacePlugin` puts it in the preset. ESLint does not let a plugin replace a core rule under its own ID. So the package runs a copy as `code-violation/<core-rule-name>` with the same severity and options, and sets the core rule to `off`. The package reads core rules from `builtinRules` in `eslint/use-at-your-own-risk`. ESLint exports it so that plugins can reach core rules. The ESLint types mark it as deprecated, so `core-rules.ts` reads it through a typed view. The resolved rules snapshot shows when a core rule or its options change.
- **Options:** none
