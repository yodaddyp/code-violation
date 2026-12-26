# Code Violation

This repo holds strongly opinionated lint rules for TypeScript and React. The rules are for code that AI agents write.

- Each rule decision lives in `docs/decisions/`. This includes rejections. Read the record before you touch a rule.
- Every rule runs at `error`, or is `off` when rejected. Never use `warn`.
- Every error message is an instruction. It says what to do instead.
- To add a rule, you must use the `adding-a-rule` skill.
