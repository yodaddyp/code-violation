# code-violation/array-callback-name

- **Rule:** `code-violation/array-callback-name`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A callback name shows its role at the call site. A chain reads like a sentence: `players.filter(whereTeam(teamId)).toSorted(byName).map(toRow)`.
- **Options:** none

## What the rule checks

The rule checks the name of a callback that you pass by name to these calls. Each role has one required prefix.

| Role | Calls | Required prefix |
| --- | --- | --- |
| Order or group on a key | `sort`, `toSorted`, `Object.groupBy` (2nd argument), `Map.groupBy` (2nd argument) | `by` |
| Match a condition | `filter`, `find`, `findIndex`, `findLast`, `findLastIndex`, `some`, `every` | `where` |
| Give a new value for each item | `map`, `flatMap`, `Array.from` (2nd argument) | `to` |
| Build up one value | `reduce`, `reduceRight` | `into` |
| No rule | `forEach` | none |

The prefix must be followed by an upper-case letter. Examples: `byName`, `whereActive`, `toRow`, `intoTotal`.

The rule checks these forms:

- An identifier. `users.toSorted(byName)` checks `byName`.
- A member. `users.toSorted(comparators.byName)` checks `byName`.
- A factory call. `users.find(whereId(userId))` checks `whereId`.

The rule ignores any other form, for example a conditional. `code-violation/no-inline-array-callback` covers inline functions.

A built-in passes for every role. The allow list holds `Boolean`, `String` and `Number`. For example, `values.filter(Boolean)` and `values.map(Number)` pass.

The rule uses method names only. It does not use type information. It has no autofix, because only the author can choose the name.

## The four prefixes

`by` gives the key to order or group on. Example: `users.toSorted(byName)`.

`where` gives the condition to match. Example: `users.filter(whereActive)`.

`to` gives a new value for each item. Example: `users.map(toName)`.

`into` builds up one value from a seed. Examples: `lineItems.reduce(intoTotal, 0)` and `users.reduce(intoLookupById, {})`.

## Why where and not by for predicates

The word `where` reads well with `some` and `every`. Example: `users.some(whereRole('admin'))`. A predicate named `byRole` reads badly in the same place.

One prefix works for every predicate method. A predicate with the `where` prefix passes the rule in `filter`, `find`, `some` and `every`.

A module can have both a comparator and a predicate for one field. Example: `byName` compares two users, and `whereName(name)` tests one user. The two names do not collide.

## Why into and not to for reducers

A mapper takes one argument, the item. A reducer takes two arguments, the accumulator and the item. Each prefix shows the shape at the definition. `toName(user)` maps a user. `intoTotal(total, item)` builds a total.

## Why forEach has no rule

The callback of `forEach` does an action. The actions vary, for example log, save and send. No one prefix fits every verb, so the rule does not check `forEach`.

## Name the value in a condition

A condition without a value reads badly. Example: `filter(whereActive)` does not show what is active.

Name the field and the value instead. Example: `users.filter(whereStatus('active'))`.

## Known limit

The rule checks the name at the call. It does not check where the function is defined. A function that has a `by` name can still do something else. The author must keep each name true.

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
