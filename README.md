# Code Violation

> The chair umpire for your codebase. <br/> 🎾 No challenges remaining. 🎾

Strongly opinionated lint rules for TypeScript and React, made for code that AI agents write.

```
+---------------------------------------+
|  CODE VIOLATION      1   2   3   PTS  |
|  linter              6   6   5   40   |
|  agent               0   0   0    0   |
+---------------------------------------+
|  Match point: the linter.             |
+---------------------------------------+
```

An agent copies the patterns that it sees in a codebase. A comment or a style guide does not stop it. A lint error does, because the error reaches the agent at the moment it breaks a rule. Each error in this repo tells the agent what to do instead.

These rules check the structure of code, not its meaning. A linter can check that a function is short and has a name. It cannot check that the name is true. Human review still owns intent.

## React

Consumers get the React rules with `codeViolation({ react: true })`. The rules apply to `.tsx` files only.

```ts
import { codeViolation } from 'code-violation';

export default codeViolation({ react: true });
```

`codeViolation()` returns a Promise. ESLint accepts it. The React plugins are optional peer dependencies. Install them only when `react` is `true`.

With `react: true`, install `eslint-plugin-testing-library` (`^7.16.4`). The Testing Library rules apply only to `*.test.tsx` files, `*.spec.tsx` files and `.tsx` files in a `__tests__` folder. `eslint-plugin-testing-library` is a new requirement for `react: true`. Without it, `codeViolation({ react: true })` throws an error.

## Sources

See [docs/sources.md](docs/sources.md) for the work that this repo builds on.

## Rules and decisions

Every rule has a decision record in [docs/decisions](docs/decisions/README.md). This includes rejected rules. Read the record before you touch a rule.

Every rule runs at `error`, or is `off` when rejected. Never use `warn`. Every error message tells the agent what to do instead.

To add or reject a rule, an agent must use the `adding-a-rule` skill in `.claude/skills/adding-a-rule/`.

## Custom rules

The `code-violation` plugin holds the custom rules.

## The umpire's ladder

In tennis, a code violation goes up a ladder. Each step costs the player more.

| Tennis        | Here                                |
| ------------- | ----------------------------------- |
| Warning       | Not used. Agents ignore warnings.   |
| Point penalty | Lint error in the editor and the agent hook |
| Game penalty  | CI fails                            |
| Default       | The PR does not merge               |

## No challenges

Inline `eslint-disable` comments are off. The umpire's call is final.

To challenge a rule, open a PR that changes the rule's decision record. If the challenge wins, the call is overruled, and the record says why.

## The name

A tennis umpire gives a "code violation" when a player breaks the rules. This linter does the same to code.

## License

[MIT](LICENSE)
