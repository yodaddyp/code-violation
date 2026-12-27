# eslint/no-await-in-loop

- **Rule:** `no-await-in-loop`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** An `await` in a loop runs the calls one after the other. For independent work, use `await Promise.all(items.map(run))`. For work that must run in order, chain the promises with `items.reduce((previous, item) => previous.then(() => run(item)), Promise.resolve())`.
- **Options:** none
