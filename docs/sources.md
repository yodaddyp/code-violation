# Sources

Work that this repo builds on, and other projects with the same aim. Read these before you propose a new rule.

## The idea

- [OpenAI: Harness engineering](https://openai.com/index/harness-engineering) (February 2026). The Codex team used custom linters for names and module boundaries. Each lint error message is also the fix instruction for the agent. Summaries: [InfoQ](https://www.infoq.com/news/2026/02/openai-harness-engineering-codex), [ZenML](https://www.zenml.io/llmops-database/harness-engineering-building-software-where-humans-steer-and-agents-execute.md).
- [Martin Fowler: Harness Engineering, first thoughts](https://www.martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html). The failure output is "just-in-time context" that reaches the agent when it must make a different decision.
- [James Phoenix: Custom ESLint rules for AI determinism](https://understandingdata.com/posts/custom-eslint-rules-determinism/). Custom rules that encode architecture decisions, with examples in the error text. Inline `eslint-disable` is off.
- [The best agent prompt is a lint error](https://dev.to/romanonthego/the-best-agent-prompt-is-a-lint-error-3kim). Agents ignore warnings. Only errors act as gates.
- [Evil Martians: Stop writing rules in AGENTS.md](https://evilmartians.com/chronicles/stop-writing-rules-in-agents-md-use-agent-hooks-and-nano-staged-instead). Move rules from prose into agent hooks.
- [Steve Kinney: Lint and types as guardrails](https://stevekinney.com/courses/self-testing-ai-agents/lint-and-types-as-guardrails). Course material on the same subject.

## Rule sources to review

- [`eslint-config-airbnb-extended`](https://github.com/eslint-config/airbnb-extended). A flat-config version of the Airbnb rules. Review only the rules that are not in the base sets and are not formatting rules.
- [`eslint-config-ai-agent`](https://www.pkgstats.com/pkg:eslint-config-ai-agent). Rules for patterns that agents produce: implicit coercion, mutation, imports across layers, promise misuse.
- [`eslint-plugin-llm-core`](https://deepwiki.com/pertrai1/eslint-plugin-llm-core). Rules for patterns that LLMs often get wrong, with structured messages and an MCP server for rule docs.
- [`eslint-plugin-ai-guard`](https://project-awesome.org/r/YashJadhav21-eslint-plugin-ai-guard). Rules for swallowed errors, leaked secrets and packages that do not exist.
- [`eslint-config-setup` AI mode](https://sebastian-software.github.io/eslint-config-setup/guide/ai-mode). A general config with a stricter mode for agent code.

## Models for the package design

- [`@antfu/eslint-config`](https://github.com/antfu/eslint-config). One factory function with an option for each topic, for example `antfu({ typescript: true, react: true })`. Each topic loads its peer dependency only when it is on.
- [XO](https://npmjs.com/package/xo). A strict ESLint wrapper that includes `eslint-plugin-unicorn`.

## Hook tools

- [AgentLint](https://github.com/mauhpr/agentlint). Runs as Claude Code hooks and checks tool calls, not code style.

## Plugin choices

- `eslint-plugin-import-x` for the import rules. It supports flat config and TypeScript, it is maintained, and it supports the ESLint major version of this repo. `eslint-plugin-import` does not support that version.
- `eslint-plugin-functional` for the immutability rules. It supports flat config and the ESLint major version of this repo. `eslint-plugin-immutable` does not load on that version. This repo takes only the `noMutations` rules, and leaves out the rules that ban classes, loops, conditionals and `try`.
