# unicorn/no-array-callback-reference

- **Rule:** `unicorn/no-array-callback-reference`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** rejected
- **Why:** The rule bans a named callback, for example `users.filter(isActive)`. `code-violation/no-inline-array-callback` requires that style. This repo accepts the risk that the rule guards against.
- **Options:** none

## The reason for the rule

An array method passes three values to its callback: the item, the index and the array. An inline arrow receives only the parameters that it names. A named callback can receive all three.

The rule protects against a later change. If someone adds an optional parameter to a named callback, the index can reach that parameter. The code still compiles, and the bug is silent. The classic case is `['1', '2', '3'].map(parseInt)`, which returns `[1, NaN, NaN]`.

The rule has no type information. It bans the whole style, not only the callbacks that take an optional parameter.

## Why the risk is accepted here

The named style is the required style for this repo. `code-violation/no-inline-array-callback` rejects an inline callback. Keeping this rule on would reject the style that the other rule asks for.

Most callbacks in this repo take one parameter, or an object as the second parameter. A number index cannot be assigned to an object parameter, and TypeScript reports that.

## The remaining risk

A second parameter that is an optional `number` or `string` can receive the index without a type error. This repo does not turn on `max-params` today, so no rule limits the number of parameters. The author must check the signature of each named callback.
