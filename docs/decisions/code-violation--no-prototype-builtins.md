# code-violation/no-prototype-builtins

- **Rule:** `code-violation/no-prototype-builtins`. It is a copy of the ESLint core rule `no-prototype-builtins`. A config that sets the core rule `no-prototype-builtins` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Do not call '{{prop}}' on the target object. For `hasOwnProperty`, use `Object.hasOwn(target, key)`. For other methods, use `Object.prototype.{{prop}}.call(target, ...)`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
