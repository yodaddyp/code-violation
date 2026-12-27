# eslint/prefer-destructuring

- **Rule:** `prefer-destructuring`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** accepted
- **Why:** Read a property with destructuring. Write `const { x } = point` and not `const x = point.x`. Arrays are not checked in a declaration.
- **Options:** `{ VariableDeclarator: { array: false, object: true }, AssignmentExpression: { array: true, object: false } }`, `{ enforceForRenamedProperties: false }`
