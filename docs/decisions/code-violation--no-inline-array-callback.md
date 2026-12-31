# code-violation/no-inline-array-callback

- **Rule:** `code-violation/no-inline-array-callback`
- **Source:** A custom rule of this repo. The idea came from a readability study of the `prod-a` and `prod-b` code sets.
- **Decision:** accepted
- **Why:** An inline function hides its name in the array call. A named function gives the step a name that the reader can see and reuse.
- **Options:** none

## What the rule checks

The rule reports an arrow function or a function expression that is the callback of `map`, `filter`, `find`, `findIndex`, `findLast`, `findLastIndex`, `some`, `every`, `flatMap`, `reduce`, `reduceRight`, `forEach`, `toSorted` or `sort`.

A name is allowed, for example `users.filter(isActive)`. A call that returns a function is allowed, for example `users.filter(isNotIn(selectedIds))`.

The rule does not use type information. It reports any method with one of these names, so `Option.map(...)` with an inline arrow is reported too. The rule has no autofix, because only the author can choose the name.

## Before and after

Before:

```ts
const options = users
  .toSorted((left, right) => left.name.localeCompare(right.name))
  .filter((user) => !selectedIds.has(user.id))
  .map((user) => ({ value: user.id, label: user.name }));
```

After:

```ts
const byName = (left: User, right: User): number => left.name.localeCompare(right.name);
const isNotIn = (ids: Set<string>) => (user: User): boolean => !ids.has(user.id);
const toChoice = (user: User): Option => ({ value: user.id, label: user.name });

const options = users.toSorted(byName).filter(isNotIn(selectedIds)).map(toChoice);
```

## The JSX exemption

An arrow whose body is one JSX element or fragment is allowed. For example, `users.map((user) => <UserRow key={user.id} user={user} />)` is allowed.

A named render function moves the `key` and the props away from the markup. Its name repeats the component name, and each prop needs a factory. The reader must leave the markup to see what renders.

A block body, or any logic before the JSX, is still reported. When an item needs logic, the fix is a component, not a render function.

## The pluck exemption

An arrow that reads one property is allowed. Examples are `(user) => user.id` and `({ id }) => id`. A named function for this step only repeats the property name.

A tuple such as `(entry) => [entry.code, entry.label]` is not a pluck. It builds a new value, so the rule reports it.

## Measured reports

- In `prod-a`, the rule reports 578 times. That is 14.9 reports for each 1,000 non-blank lines.
- In `prod-b`, the rule reports 19 times. That is 3.9 reports for each 1,000 non-blank lines.
- In a sample of 10 reports, 8 were real. The real reports were predicates and mappers with real logic.
