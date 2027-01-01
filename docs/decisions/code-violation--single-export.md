# code-violation/single-export

- **Rule:** `code-violation/single-export`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** One work export in each file gives each file one responsibility. Files stay small, and a reader knows what a file does from its name. An agent adds code to the file that is open. The error at the second export forces it to make a new file with a name, so files do not grow into a collection of unrelated code. The export name matches the file name, so an agent finds the code without a search.
- **Options:** `style: 'named' | 'default'`. The default is `'named'`. This repo sets `'named'` explicitly.

## What the rule checks

- The rule compares the letters and digits of the export name and the file name without case. It ignores `-`, `_` and `.`. It does not check the casing style. `OAuthClient` matches `oauth-client.ts`, and `GraphQLClient` matches `graphql-client.ts`.
- The file name is the base name without the last extension. All parts before the extension count. `user.service.ts` needs the name `userService`. A leading dot does not count, so `.eslintrc.ts` needs the name `eslintrc`.
- Types, interfaces, enums and literal constants may sit next to the one export.
- A `declare` export gets the same result as the same export without `declare`.
- A literal constant is a `const` that holds a string, number, boolean, bigint or `null` literal, a template literal with no expression, or an object or array with `as const`.
- A plain object, an array, a regex, a call result, `let`, `var`, a function, a class and a re-export are work exports.
- An export of an imported binding counts as a re-export. Outside an `index` file it is an error, and in an `index` file only `export ... from` is allowed. `satisfies`, `as` and `!` do not change this, so `export default config satisfies Config` with an imported `config` is a re-export.
- An export with `from` is a re-export in every file, also in a `*.config.*` file. In `'named'` style, `export { default } from` and `export * as default from` are also default exports, so they are an error in an `index` file too.
- TypeScript `export =` is an error in both styles. It is not a default export.
- Function overloads count once, also for `export default function`.
- `export default interface Foo {}` is a type. It is allowed in both styles, and it does not count as the one export.
- In `'default'` style, an anonymous default export such as `export default () => {};` is allowed.
- In a `*.config.*` file, a named work export is an error in both styles. The file may hold only one default export. The message is the `'default'` style message in both styles.
- A file with no export passes.
- An `index` file may hold only re-exports. Only the exact base name `index` counts, so `.index.ts` is not an `index` file.
- Files that match `*.config.{ts,mts,cts,js,mjs,cjs}` may hold one default export, because tools load them by name.
- Declaration files (`.d.ts`) and virtual file names are not checked.
- The rule has no autofix, because a fix must move code to a new file.
- The rule is off for `**/*.stories.{ts,tsx}` and `**/.storybook/**`. Component Story Format needs `export default meta` and one named export for each story, and the Storybook config files need a default export.
- Other framework files with a default export, such as Next.js `page.tsx`, need a `files` override that sets the rule to `off`.

## The `style` option

- `'named'`: the one work export is a named export, and its name has the words of the file name. A default export is an error, except in `*.config.*` files.
- `'default'`: the one work export is `export default`. The rule does not check a name. A named function, class or object is an error. A file with a named work export and no default export gets the same error, and the message says to use `export default`.

Both styles allow types, interfaces, enums and literal constants next to the one export. Both styles treat `as const` literals, files with only constants, `*.config.*` files and the Storybook override in the same way. An `index` file holds only re-exports in both styles. In `'default'` style, `export { default as Button } from './Button'` is a re-export and is allowed there.

To select `'default'` style, add a block after the preset. Give the block `ignores` with the Storybook globs. A block with no `files` and no `ignores` applies to every file, so it turns the rule on again for stories:

```ts
import { codeViolation } from 'code-violation';

export default [
  ...(await codeViolation()),
  {
    ignores: ['**/*.stories.{ts,tsx}', '**/.storybook/**'],
    rules: { 'code-violation/single-export': ['error', { style: 'default' }] },
  },
];
```

Why the option exists: a project that uses default exports still gets one work export for each file.
