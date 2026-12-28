# react-hooks/void-use-memo

- **Rule:** `react-hooks/void-use-memo`
- **Source:** [eslint-plugin-react-hooks](https://react.dev/reference/eslint-plugin-react-hooks/lints/void-use-memo). The `recommended` preset has this rule off.
- **Decision:** accepted
- **Why:** `useMemo` must return a value. A callback that returns nothing is a side effect, and the agent must move it out of `useMemo`. This rule replaces the same check of `@eslint-react/use-memo`, which the repo turns off.
- **Options:** none
