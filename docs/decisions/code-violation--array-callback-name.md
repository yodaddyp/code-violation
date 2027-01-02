# code-violation/array-callback-name

- **Rule:** `code-violation/array-callback-name`
- **Source:** A custom rule of this repo.
- **Why custom:** No existing rule checks a callback name by the array method that gets it. `unicorn/no-array-callback-reference` bans a named callback, the opposite of this rule. `unicorn/consistent-boolean-name` checks the name where a boolean is declared, not where it is passed. `@typescript-eslint/naming-convention` selects a name by its declaration kind, modifiers and type, not by the call that uses it. `id-match` applies one pattern to every identifier.
- **Decision:** accepted
- **Why:** A callback name shows its role at the call site. A chain reads like a sentence: `players.filter(whereTeam(teamId)).toSorted(byName).map(toRow)`.
- **Options:** none
- **Level:** `error`. A warning does not stop an agent. This repo exists so that a lint error reaches the agent. Every consumer of `codeViolation()` can get new errors on upgrade.

## What the rule checks

The rule checks the name of a callback that you pass by name to these calls. Each role has a required prefix.

| Role | Calls | Required prefix |
| --- | --- | --- |
| Order or group on a key | `sort`, `toSorted`, `Object.groupBy` (2nd argument), `Map.groupBy` (2nd argument) | `by` |
| Match a condition | `filter`, `find`, `findIndex`, `findLast`, `findLastIndex`, `some`, `every` | a boolean prefix such as `is` or `has`, or `where` for a factory |
| Give a new value for each item | `map`, `flatMap`, `Array.from` (2nd argument) | `to` |
| Build up one value | `reduce`, `reduceRight` | `into` |
| No rule | `forEach` | none |

The prefix must be followed by an upper-case letter. Examples: `byName`, `isActive`, `whereStatus('active')`, `toRow`, `intoTotal`.

The rule checks these forms:

- An identifier. `users.toSorted(byName)` checks `byName`.
- A member. `users.toSorted(comparators.byName)` checks `byName`. A string key is a static name, so `users.toSorted(comparators['byName'])` also checks `byName`. A template literal key with no expressions is a string key, so ``users.toSorted(comparators[`byName`])`` also checks `byName`.
- A factory call. `users.find(whereId(userId))` checks `whereId`.
- A bound function. `users.map(toName.bind(null))` checks `toName`, not `bind`.
- A TypeScript wrapper. The rule removes `as`, `!`, `satisfies`, an angle-bracket type assertion and type arguments before the check. `users.filter(activeUser as Predicate)`, `users.map(<Mapper>userName)` and `users.map(userName<User>)` check `activeUser` and `userName`.
- An optional member. `users.filter(rules?.isActive)` checks `isActive`.
- A choice between functions. `users.filter(showActive ? isActive : isInactive)` checks `isActive` and `isInactive`. `users.filter(isCustomMatch ?? isActive)` and the same form with `||` check both names. The rule reports each branch that has the wrong prefix. `users.filter(filterSettings && isInactive)` checks only `isInactive`. An `&&` expression can give a function only from its right side, because a falsy left side is not a function.

The rule ignores a callback that has no static name:

- An inline function. `code-violation/no-inline-array-callback` covers inline functions.
- A member with a dynamic key. `users.toSorted(comparatorsByField[selectedField])` has no name that the rule can read.

The rule ignores a callback whose root name has no declaration in the file. The author cannot rename a built-in. So `values.filter(Boolean)`, `values.map(Math.abs)`, `urls.map(encodeURIComponent)` and `items.toSorted(descending ? byName : undefined)` pass. The rule finds the declaration through the scope manager, not by a list of names. The root name is the first name in a member chain or a call, for example `Math` in `Math.abs`.

The rule uses type information for the instance methods. It checks `users.map(...)` only when the type checker says the receiver is an array, a readonly array or a tuple. A generic receiver counts when its constraint is one of these. A union counts when every member is one of these. The rule removes `null` and `undefined` before this check, so `maybeUsers?.map(userName)` with `maybeUsers: User[] | undefined` is checked. So `React.Children.map(children, renderChild)`, `_.filter(users, isActive)` and `Option.map(trimmed)` are not checked.

The rule needs type information. When the parser gives no TypeScript program, the rule throws an error that says so, as the type-aware typescript-eslint rules do. A silent skip would let every instance method pass with no report. `codeViolation()` turns on `parserOptions.projectService`, so a consumer of the exported config has type information.

The rule has no autofix, because only the author can choose the name.

## The prefixes

`by` gives the key to order or group on. Example: `users.toSorted(byName)`.

A boolean prefix names a condition that takes the item. Example: `users.filter(isActive)`.

`where` names a factory that takes an argument and returns the condition. Example: `users.filter(whereStatus('active'))`.

`to` gives a new value for each item. Example: `users.map(toName)`.

`into` builds up one value from a seed. Examples: `lineItems.reduce(intoTotal, 0)` and `users.reduce(intoLookupById, {})`.

## One naming scheme for booleans

A condition callback returns a boolean. The repo names boolean functions with the prefixes of `unicorn/consistent-boolean-name`. The rule accepts the same prefixes in the condition roles, so a boolean function has one name wherever you use it. Example: `users.some(isAdmin)`.

The rule accepts these prefixes: `is`, `are`, `has`, `have`, `can`, `should`, `was`, `were`, `does`, `did`, `will` and `requires`. They are the default prefixes of `unicorn/consistent-boolean-name` in `eslint-plugin-unicorn` 81. The unicorn plugin does not export the list, so the rule holds a copy. Update the copy when the unicorn defaults change.

`where` is for a factory that takes an argument. Example: `users.find(whereId(userId))`. A factory returns a function, not a boolean, so `unicorn/consistent-boolean-name` does not check it.

A call as the callback is always a factory, so a call in a condition role must use `where`. `users.filter(isStatus('active'))` is reported. A `.bind(...)` call is not a factory, so `users.filter(isActive.bind(null))` passes.

The rule also accepts a plain `where` name, because a name alone does not show whether it is a factory or a predicate. `unicorn/consistent-boolean-name` then reports a boolean function with a `where` name, for example `whereActive`.

A module can have both a comparator and a factory for one field. Example: `byName` compares two users, and `whereName(name)` tests one user. The two names do not collide.

The rejected option was to require `where` for every condition. It gave a second name scheme for booleans. It also needed an exception in `unicorn/consistent-boolean-name` for `where` names. The owner can reverse this decision.

## Why into and not to for reducers

A mapper takes one argument, the item. A reducer takes two arguments, the accumulator and the item. Each prefix shows the shape at the definition. `toName(user)` maps a user. `intoTotal(total, item)` builds a total.

## Why forEach has no rule

The callback of `forEach` does an action. The actions vary, for example log, save and send. No one prefix fits every verb, so the rule does not check `forEach`.

## Name the value in a condition

When a condition needs an outer value, use a `where` factory. Name the field and pass the value. Example: `users.filter(whereStatus(status))`.

## Known limits

The rule checks the name at the call. It does not check where the function is defined. A function that has a `by` name can still do something else. The author must keep each name true.

The rule does not check a spread argument, for example `users.filter(...callbacks)`. The rule cannot know which element of the spread becomes the callback, so it cannot choose the role to check. This false negative is accepted.

The rule does not check a function that is declared only in another file with `declare`, for example an ambient `declare function userName(user: User): string` in a `.d.ts` file. The scope manager sees no declaration in the current file, so the rule reads the name as a built-in. An imported function has a declaration in the file, so the rule checks it. This false negative is accepted. A list of built-in names would need an update for each new global, and it would still miss globals from other environments.

## Before and after

Before:

```ts
const rows = players
  .filter((player) => player.teamId === teamId)
  .toSorted((left, right) => left.name.localeCompare(right.name))
  .map((player) => toRow(player));
```

After:

```ts
const rows = players.filter(whereTeam(teamId)).toSorted(byName).map(toRow);
```
