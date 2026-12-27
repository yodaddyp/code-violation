# import-x/no-named-as-default

- **Rule:** `import-x/no-named-as-default`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A default import with the name of a named export is often a mistake. Import the named export with braces, or rename the default import.
- **Options:** none
