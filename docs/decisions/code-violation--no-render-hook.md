# code-violation/no-render-hook

- **Rule:** `code-violation/no-render-hook`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A test that calls `renderHook` checks a hook alone. It does not check what the user sees. The rule makes the agent render the component that uses the hook, then check the screen.
- **Options:** Report every `export * from` and `export * as ns from` of the four packages. Rejected: it reports the standard Testing Library `test-utils` file, which exports a custom `render` beside `export * from '@testing-library/react'`. That is correct code. The rule checks the importer of such a file instead (see Scope).

## Why a custom rule

- `eslint-plugin-testing-library` has no rule that bans `renderHook`.
- This repo does not use `no-restricted-imports` or `no-restricted-syntax` for a new ban. Each one holds many unrelated bans under one rule ID.
- So this ban has its own rule, with its own ID and its own record.

## Scope

The rule bans `renderHook` when it comes from one of these packages:

- `@testing-library/react`
- `@testing-library/react-hooks`
- `@testing-library/preact`
- `vitest-browser-react`

The rule catches these imports and calls:

- A named import, for example `import { renderHook } from '@testing-library/react'`.
- An aliased import, for example `import { renderHook as rh } from '@testing-library/react'`.
- A namespace import, for example `import * as rtl from '@testing-library/react'`, then `rtl.renderHook(...)` or `rtl['renderHook'](...)`.
- A value taken from a namespace import, for example `const { renderHook } = rtl`, `const { renderHook: rh } = rtl` or `const hook = rtl.renderHook`, then a call of that value.
- A named re-export from one of the four packages, for example `export { renderHook } from '@testing-library/react'` or `export { renderHook as rh } from '@testing-library/react'`.
- A `renderHook` import from a relative path, for example `import { renderHook } from './test-utils'`, and a namespace import from a relative path, for example `import * as utils from './test-utils'`, then `utils.renderHook(...)`. This closes the `export *` route: a helper file can re-export all of Testing Library, but each test that takes `renderHook` from it is reported.

The rule does not report `export * from` or `export * as ns from`. See Options for the reason.

The rule ignores a local function named `renderHook`. It also ignores a `renderHook` from any other package. Known gaps lists every route that the rule does not report.

The rule applies to `.ts` and `.tsx` files. It applies with or without `react: true`.

## Reporting approach

The rule reports at these places, and every report uses the same message:

1. The import specifier of each `renderHook` import from the four packages or from a relative path.
2. The specifier of each named re-export of `renderHook` from the four packages.
3. Each read of `renderHook` from a namespace import that is not a call: the destructured property, or the member in `const hook = rtl.renderHook`.
4. Each call of `renderHook`. The call can use the name, an alias, a namespace member or a value taken from a namespace.

A namespace import line is not reported. Only its reads and calls are reported.

This approach gives the agent the clearest signal for these reasons:

- The import report shows the ban where it starts. It also reports an import that no call uses.
- Each call report marks a test that the agent must change. The agent reads the instruction on the line it must edit.
- An import-only report does not mark the calls. The agent sees a missing name, not the ban.
- A call-only report misses an import that no call uses.

## Cost

A package of shared hooks has no component. Its tests must render a small harness component. The harness calls the hook, and the test checks what the harness shows. Each such test has more lines. The repo accepts this cost, so that every test checks what the user sees.

## Known gaps

The rule does not report these routes. For each one, the repo has no plan to close it.

| Route | Reason | Cost |
|---|---|---|
| `require('@testing-library/react')`, for example `const { renderHook } = require(...)` | The rule targets TypeScript ESM tests. These tests rarely use `require`. | A CommonJS test can call `renderHook` and the rule stays silent. |
| Dynamic `import()`, for example `const { renderHook } = await import('@testing-library/react')` | Tests rarely load Testing Library at run time. | A test that loads the package with `import()` can call `renderHook`. |
| A `renderHook` from a package outside the four, or from a path alias such as `@/test-utils` or `~/test-utils` | The rule cannot tell a path alias from a package name without the project's `tsconfig` paths. A name match on any source reports unrelated functions. | A helper file reached through a path alias can re-export the hook and its importers are not reported. A relative import of the same file is reported. |
| A default import, for example `import rtl from '@testing-library/react'`, then `rtl.renderHook(...)` | The four packages have no default export. Only an interop setting makes this form work. | A project with that setting can call the hook through the default import. |
| A namespace value that moves before it is read, for example `const lib = rtl; lib.renderHook(...)`, `fn(rtl)`, or `let hook; hook = rtl.renderHook` | The rule follows only one direct read of the namespace. Full data-flow tracking costs more than the routes are worth. | A test can call the hook through a second name. A direct `rtl.renderHook` read is still reported. |
| A computed key that is not a string literal, for example `` rtl[`renderHook`] `` or `rtl[name]` | The rule cannot read the value of the key without type information. | A test can call the hook through a template literal or a variable key. |

## Message

```
Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees, for example setupTest() then iSeeTheAlertMessage('Saved').
```

## Fixtures

- `must-report.ts`, `must-report-component.tsx`, `must-report-re-export.ts`, `must-report-relative-import.ts` and `must-report-namespace-alias.ts` must report. Their `expected.json` files pin the lines and the message.
- `must-not-report.ts`, `must-not-report-local-function.ts`, `must-not-report-component.tsx`, `must-not-report-renamed-re-export.ts` and `must-not-report-test-utils.ts` must not report. `must-not-report-test-utils.ts` holds `export *` and `export * as`, and `must-report-relative-import.ts` imports `renderHook` from it.
- `testing-libraries.d.ts` declares the packages, so that the fixtures pass the type check. It declares `render` and `renderHook` on `@testing-library/react`, so that `export *` passes them on to the relative import.
