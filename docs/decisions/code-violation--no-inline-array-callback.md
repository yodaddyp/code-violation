# code-violation/no-inline-array-callback

- **Rule:** `code-violation/no-inline-array-callback`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** An inline function hides its name in the array call. A named function gives the step a name that the reader can see and reuse.
- **Options:** none

## What the rule checks

The rule reports an arrow function or a function expression that is the callback of `map`, `filter`, `find`, `findIndex`, `findLast`, `findLastIndex`, `some`, `every`, `flatMap`, `reduce`, `reduceRight`, `forEach`, `toSorted` or `sort`.

The rule also reports an arrow function or a function expression in the second argument of `Array.from`, `Object.groupBy` and `Map.groupBy`.

The rule removes the wrappers `as`, `!`, `satisfies`, `<Type>`, type arguments and optional chaining before it checks the callback. So `users.map(((user) => user.name.trim()) as Mapper)` is reported, and `users.map(((user) => user.id) as Mapper)` is a pluck and is allowed. The rule `code-violation/array-callback-name` removes the same wrappers.

The rule checks each branch of a choice between functions. `users.map(useTrim ? (user) => user.name.trim() : toName)` and `users.map(custom ?? ((user) => user.name.trim()))` are reported. The same form with `||` is also checked. For `&&`, the rule checks only the right side, because a falsy left side is not a function. So `users.map(formatSettings && ((user) => user.name.trim()))` is reported. `code-violation/array-callback-name` splits the branches with the same helper.

The rule reads a string key as a method name. `users['map']((user) => user.name.trim())` is reported, as `users.map(...)` is. A template literal key with no expressions is also a string key, so ``users[`map`](...)`` is reported.

A name is allowed, for example `users.filter(isActive)`. A call that returns a function is allowed, for example `users.filter(whereNotIn(selectedIds))`.

The rule uses type information for the instance methods. It reports an inline callback only when the type checker says the receiver is an array, a readonly array or a tuple, or a union of only these. The rule removes `null` and `undefined` before this check, so `maybeUsers?.map((user) => user.name.trim())` with `maybeUsers: User[] | undefined` is reported. So `Option.map((value) => value.trim())` and `_.filter(users, (user) => user.active)` are not reported. The rule is about array callbacks, so `forEach` on a `Map` or a `Set` is also not reported, for example `new Map<string, number>().forEach((count, name) => console.log(name, count))`. Before the type check, the rule reported this form. The rule needs type information. When the parser gives no TypeScript program, the rule throws an error that says so, as the type-aware typescript-eslint rules do. `codeViolation()` turns on `parserOptions.projectService`, so a consumer of the exported config has type information. The rule has no autofix, because only the author can choose the name.

For the naming rule of each callback, see `docs/decisions/code-violation--array-callback-name.md`.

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
const whereNotIn = (ids: Set<string>) => (user: User): boolean => !ids.has(user.id);
const toChoice = (user: User): Option => ({ value: user.id, label: user.name });

const options = users.toSorted(byName).filter(whereNotIn(selectedIds)).map(toChoice);
```

## The JSX exemption

An arrow whose body is one JSX element or fragment is allowed. For example, `users.map((user) => <UserRow key={user.id} user={user} />)` is allowed.

A named render function moves the `key` and the props away from the markup. Its name repeats the component name, and each prop needs a factory. The reader must leave the markup to see what renders.

A block body, or any logic before the JSX, is still reported. When an item needs logic, the fix is a component, not a render function.

## The pluck exemption

An arrow that reads one property is allowed. Examples are `(user) => user.id` and `({ id }) => id`. A named function for this step only repeats the property name. The exemption applies only to a mapper, such as `map`, or a key function, such as `Object.groupBy`. A sort comparator such as `users.toSorted((user) => user.score)` is reported, because it reads only its first argument and gives a wrong sort order. A predicate such as `users.filter((user) => user.active)` is reported, because a name such as `isActive` states a condition that `user.active` does not. A wrapper on the property read keeps it a pluck, so `(user) => user.id!` and `(user) => user.id as string` are allowed.

A tuple such as `(entry) => [entry.code, entry.label]` is not a pluck. It builds a new value, so the rule reports it.

## Known limits

The rule does not check a spread argument, for example `users.map(...callbacks)`. The rule cannot know which element of the spread becomes the callback, so it cannot choose the argument to check. This false negative is accepted.
