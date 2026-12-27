# typescript-eslint/dot-notation

- **Rule:** `@typescript-eslint/dot-notation`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js). Airbnb sets the core rule `dot-notation`.
- **Decision:** accepted
- **Why:** Use `object.key` and not `object['key']`. This uses the `typescript-eslint` version of the core rule, because it understands index signatures. The option `allowIndexSignaturePropertyAccess` is `true`. Then the rule agrees with the `tsconfig.json` option `noPropertyAccessFromIndexSignature`, which demands bracket access for an index signature.
- **Options:** `{ allowKeywords: true, allowIndexSignaturePropertyAccess: true }`
