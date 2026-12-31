# code-violation/no-render-hook

- **Rule:** `code-violation/no-render-hook`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A test that calls `renderHook` checks a hook alone. It does not check what the user sees. The rule makes the agent render the component that uses the hook, then check the screen.
- **Options:** none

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
- A namespace import, for example `import * as rtl from '@testing-library/react'`, then `rtl.renderHook(...)`.

The rule does not catch a re-export, for example `export { renderHook } from '@testing-library/react'`.

The rule ignores a local function named `renderHook`. It also ignores a `renderHook` from any other package.

The rule applies to `.ts` and `.tsx` files. It applies with or without `react: true`.

## Reporting approach

The rule reports at two places, and every report uses the same message:

1. The import specifier of each `renderHook` import.
2. Each call of `renderHook`. The call can use the name, an alias or a namespace.

A namespace import line is not reported. Only its calls are reported.

This approach gives the agent the clearest signal for these reasons:

- The import report shows the ban where it starts. It also reports an import that no call uses.
- Each call report marks a test that the agent must change. The agent reads the instruction on the line it must edit.
- An import-only report does not mark the calls. The agent sees a missing name, not the ban.
- A call-only report misses an import that no call uses.

## Cost

A package of shared hooks has no component. Its tests must render a small harness component. The harness calls the hook, and the test checks what the harness shows. Each such test has more lines. The repo accepts this cost, so that every test checks what the user sees.

## Message

```
Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees, for example setupTest() then iSeeTheAlertMessage('Saved').
```

## Fixtures

- `must-report.ts` and `must-report-component.tsx` must report. Their `expected.json` files pin the lines and the message.
- `must-not-report.ts`, `must-not-report-local-function.ts` and `must-not-report-component.tsx` must not report.
- `testing-libraries.d.ts` declares the four packages, so that the fixtures pass the type check.
