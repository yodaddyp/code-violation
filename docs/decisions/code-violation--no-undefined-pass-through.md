# code-violation/no-undefined-pass-through

## Rule

`code-violation/no-undefined-pass-through` reports a hand-written check for `undefined` that returns `undefined`.

It reports these forms when the returned value reads `x`:

- `x === undefined ? undefined : f(x)`
- `x !== undefined ? x.name : undefined`
- `if (x === undefined) return undefined; return f(x);`

The value `x` is a name or a property path, such as `user.profile`. The rule judges only `undefined`. It does not report checks against `null`, `0`, `''` or `false`, and it does not report `==`.

It does not report a branch that does not read `x`. A shorter form would change the result for a falsy `x`.

## Source

A custom rule of this repo.

## Decision

Accepted. The repo adds a custom rule at `error`, because no installed rule reports this pattern.

## Why

The rule reports the long form. Its message gives a shorter form. Each shorter form gives the same result for `undefined` input. The forms differ for other values, so the message states a condition.

- `x?.f()` differs only for `null`. The original code throws for `null`. Optional chaining returns `undefined`. The rule judges only `undefined`, so the message accepts this difference.
- `x && f(x)` differs for `0`, `''`, `false` and `null`. For those values, `&&` returns `x`. The original calls `f(x)`. The message gives this form only when `x` can never be one of those values.

The rule reads syntax only. It does not use type information, so it works in every consumer config. The agent checks the type before it applies the `&&` form.

## Options

Rule options: none.

Candidates judged:

- `unicorn/prefer-logical-operator-over-ternary`. Rejected. It reports only `a ? a : b` shapes. It does not report either required example.
- `typescript-eslint/prefer-optional-chain`. Rejected. It does not report either required example.
- `unicorn/prefer-ternary`. Rejected. It reports the if-return form, but its message asks for a ternary. A ternary is not shorter. The rule stays on through `unicorn` recommended.
- `unicorn/no-useless-undefined`. Rejected. It reports `return undefined;` and trailing `undefined` arguments. It does not report the check.
- `sonarjs` rules. Rejected. No installed `sonarjs` rule reports this pattern.
- `no-undefined` (ESLint core). Rejected. It bans the word `undefined`. This repo needs the opposite.
- A type-aware custom rule. Rejected for now. It could decide the `&&` case from the type of `x`. It adds a type dependency to a rule that needs none. The message states the condition. Revisit this when agents misuse `&&`.
