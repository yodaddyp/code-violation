# code-violation/no-render-hook

- **Rule:** `code-violation/no-render-hook`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A test that calls `renderHook` checks a hook alone. It does not check what the user sees. The rule makes the agent render the component that uses the hook, then check the screen.
- **Options:** (1) Report every `export * from` and `export * as ns from`. Rejected: it reports the standard Testing Library `test-utils` file, which exports a custom `render` beside `export * from '@testing-library/react'`. That is correct code. (2) Report `renderHook` only from the three Testing Library packages and `vitest-browser-react` and from relative paths. Rejected: a helper file reached through a path alias such as `@/test/test-utils`, or through a bare specifier, escapes the ban. The rule checks the importer instead, by name, from any source (see Scope).
- **Framing:** The rule exists to stop agents from copying the `renderHook` pattern. It is not a defence against deliberate evasion. A syntactic rule cannot close every route. So the rule uses the simplest check that covers the routes that code really uses. Known gaps lists the other routes known at the time of writing. The repo does not chase every possible route.

## Why a custom rule

- `eslint-plugin-testing-library` has no rule that bans `renderHook`.
- This repo does not use `no-restricted-imports` or `no-restricted-syntax` for a new ban. Each one holds many unrelated bans under one rule ID.
- So this ban has its own rule, with its own ID and its own record.

## Scope

The rule bans the name `renderHook` when it comes from an import, from any source. The source can be a Testing Library package (`@testing-library/react`, `@testing-library/react-hooks`, `@testing-library/preact`), `vitest-browser-react`, a relative path, a path alias or any other package.

The rule catches these imports and calls:

- A named import, for example `import { renderHook } from '@testing-library/react'` or `import { renderHook } from '@/test/test-utils'`.
- An aliased import, for example `import { renderHook as rh } from '@testing-library/react'`.
- A default import bound to the name `renderHook`, for example `import renderHook from '@/test/render-hook'` or `import { default as renderHook } from '@/test/render-hook'`.
- A `.renderHook` read on any other imported binding: a namespace, default or named import. For example `import * as rtl from '@testing-library/react'`, then `rtl.renderHook(...)` or `rtl['renderHook'](...)`, or `import { rtl } from './test-utils'`, then `rtl.renderHook(...)`.
- A value taken from such a binding, for example `const { renderHook } = rtl`, `const { renderHook: rh = fallback } = rtl` or `const hook = rtl.renderHook`, then a call of that value.
- A named re-export of `renderHook` from any source, for example `export { renderHook } from '@testing-library/react'`, `export { renderHook as rh } from './test-utils'` or `export { 'renderHook' as rh } from '@testing-library/react'`.
- A re-export of a default export under the name `renderHook`, for example `export { default as renderHook } from '@/test/render-hook'`.

Because the import check reads every source, a helper file can use `export * from '@testing-library/react'` or `export * as rtl from '@testing-library/react'`, and each test that takes `renderHook` from it is still reported. The rule does not report the `export *` lines themselves. See Options for the reason.

Trade-off: the rule reports an imported function named `renderHook` from any module, also a local wrapper in the project. That is wanted. A wrapper named `renderHook` is the same pattern: it tests a hook on its own.

The rule ignores a function named `renderHook` that the same file declares, and a parameter of that name. `import { render as renderHook } from '...'` and `export { render as renderHook } from '...'` are not reported, because the package-side name is `render`. Known gaps lists the routes that the rule does not report and that were known at the time of writing.

The rule applies to every file that the consumer's config lints. The base config sets no `files` key for it. ESLint flat config lints `.js`, `.mjs` and `.cjs` files by default, so the rule applies to those files too, and to `.ts` and `.tsx` files when the consumer's config lints them. It applies with or without `react: true`.

## Reporting approach

The rule reports at these places, and every report uses the same message:

1. The import specifier of each `renderHook` import, from any source.
2. The specifier of each named re-export of `renderHook`, and of each default export re-exported as `renderHook`, from any source.
3. Each read of `renderHook` from another imported binding that is not a call: the destructured property, or the member in `const hook = rtl.renderHook`.
4. Each call of `renderHook`. The call can use the name, an alias, a member of an imported binding or a value taken from one.

A namespace, default or named import line that does not import `renderHook` is not reported. Only its reads and calls are reported.

This approach gives the agent the clearest signal for these reasons:

- The import report shows the ban where it starts. It also reports an import that no call uses.
- Each call report marks a test that the agent must change. The agent reads the instruction on the line it must edit.
- An import-only report does not mark the calls. The agent sees a missing name, not the ban.
- A call-only report misses an import that no call uses.

## Cost

A package of shared hooks has no component. Its tests must render a small harness component. The harness calls the hook, and the test checks what the harness shows. Each such test has more lines. The repo accepts this cost, so that every test checks what the user sees.

## Known gaps

The rule does not report these routes. The table lists the routes known at the time of writing. It is not a complete list.

The gaps are accepted on an assumption: agents do not write these forms when they copy the `renderHook` pattern. This assumption is not measured. The repo has no plan to close a gap while the assumption holds. If a gap form turns up in a review or in a consumer repo, the assumption fails for that form, and the rule must close it.

`must-not-report-known-gaps.ts` holds one form for each row, so the tests show that each gap is still open. When a gap closes, move its fixture line to a must-report file and update this table.

| Route | Reason | Cost |
|---|---|---|
| `require(...)`, for example `const { renderHook } = require('@testing-library/react')` | Rare in ESM test files. | The rule reaches `.cjs` and `.js` files, so a CommonJS test that destructures `renderHook` from `require` escapes it. |
| A module loaded at run time: dynamic `import()`, `vi.importActual()` or `jest.requireActual()`, for example `const rtl = await vi.importActual('@testing-library/react')`, then `rtl.renderHook(...)` | The value is not an import binding, so the rule does not see it. Partial mocks do load the real module at run time with `vi.importActual()` or `jest.requireActual()`. But a partial mock replaces other exports, and it rarely calls `renderHook` from the real module. This reason is an assumption, not measured. | A test that loads the module at run time can call `renderHook`. |
| An imported value that moves before it is read, for example `const lib = rtl; lib.renderHook(...)` or `fn(rtl)` | The rule follows only one direct read of the import. Full data-flow tracking costs more than the routes are worth. | A test can call the hook through a second name. A direct `rtl.renderHook` read is still reported, also when it is assigned to another name. Only a later call through that name escapes. |
| Assignment destructuring, for example `let renderHook; ({ renderHook } = rtl);`, then `renderHook(...)` | The rule reads only declarations. Agents copy `import { renderHook }`, not a later assignment. | A test can call the hook through an assigned variable. |
| A rest pattern, for example `const { ...lib } = rtl;`, then `lib.renderHook(...)` | The rest value is a new object. The rule does not follow it. | A test can call the hook through the rest object. |
| A TypeScript wrapper around the import, for example `(rtl as typeof rtl).renderHook(...)` or `rtl!.renderHook(...)` | The rule reads the member only when its object is the import identifier itself. Copied code has no reason to wrap it. | A test can call the hook through a cast or a non-null assertion. |
| A namespace chain two levels deep, for example `import * as u from './test-utils'`, then `u.rtl.renderHook(...)` or `const { rtl: { renderHook } } = u` | The rule follows one level of read from an import. A chain two levels deep is not a pattern that agents copy from Testing Library docs or examples. | A helper that re-exports a namespace, read through another namespace import, escapes the rule. |
| A computed key that is not a string literal, for example `` rtl[`renderHook`] `` or `rtl[name]` | The rule reads only literal and identifier keys, so a template literal key is not handled. | A test can call the hook through a template literal or a variable key. |

## Message

```
Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees.
```

## Fixtures

- `must-report.ts`, `must-report-component.tsx`, `must-report-re-export.ts`, `must-report-relative-import.ts`, `must-report-alias-import.ts`, `must-report-default-import.ts`, `must-report-named-default-import.ts`, `must-report-default-re-export.ts` and `must-report-namespace-alias.ts` must report. Their `expected.json` files pin the lines and the message.
- `must-not-report.ts`, `must-not-report-local-function.ts`, `must-not-report-component.tsx`, `must-not-report-renamed-re-export.ts`, `must-not-report-renamed-import.ts`, `must-not-report-test-utils.ts` and `must-not-report-known-gaps.ts` must not report. `must-not-report-test-utils.ts` holds `export *` and `export * as rtl`, and `must-report-relative-import.ts` imports `renderHook` and `rtl` from it.
- `testing-libraries.d.ts` declares the packages, so that the fixtures pass the type check. It declares `render` and `renderHook` on `@testing-library/react`, so that `export *` passes them on to the relative import. It also declares the `@/test/test-utils` and `@/test/render-hook` path aliases, and the `vi.importActual` and `jest.requireActual` globals that `must-not-report-known-gaps.ts` uses.
