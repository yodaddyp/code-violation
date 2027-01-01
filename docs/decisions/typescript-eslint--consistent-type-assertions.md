# typescript-eslint/consistent-type-assertions

- **Rule:** `@typescript-eslint/consistent-type-assertions`
- **Source:** [typescript-eslint rule docs](https://typescript-eslint.io/rules/consistent-type-assertions/). The typescript-eslint team maintains the rule.
- **Decision:** accepted
- **Why:** The repo has no check for type casts. A cast hides a type error from the compiler. This rule bans every cast that uses `as`.
- **Options:** `{ assertionStyle: 'never' }`

## What the rule bans

The rule bans every type assertion. This includes `value as unknown as T`.

The rule also bans the angle-bracket form, `<T>value`.

`as const` is not banned. The rule always allows it.

## Why `never`

The option `assertionStyle` has three values: `as`, `angle-bracket` and `never`.

- `as` allows `as` and bans `<T>`. That is the opposite of what we want.
- `never` bans both forms.

Use `never`. The rule name stays the same.

## What the author does instead

Use one of these, in this order of preference:

- Write a type guard. This is a function that returns `value is T` after a runtime check.
- Give the value a type. Add a type annotation to the `const`.
- Parse the value at runtime. A schema or a parse function checks the shape and returns the typed value.

## Known cost

Some code uses a third-party type that the compiler cannot narrow. Write a helper type guard for that type. Then use the guard instead of a cast.

## Possible follow-up

`@typescript-eslint/no-unsafe-type-assertion` is a possible follow-up. It reports assertions that change a type in an unsafe way. It was not turned on in this decision. A separate decision must turn it on.
