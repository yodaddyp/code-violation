# typescript-eslint/class-methods-use-this

- **Rule:** `@typescript-eslint/class-methods-use-this`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js). Airbnb sets the core rule `class-methods-use-this`.
- **Decision:** accepted
- **Why:** A method that does not use `this` is a function. Move it out of the class, or make it `static`. The rule also checks a class that implements an interface, so an agent prefers a plain function or object to a class. This uses the `typescript-eslint` version of the core rule, because it understands TypeScript syntax.
- **Options:** none
