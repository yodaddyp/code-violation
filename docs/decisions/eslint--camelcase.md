# eslint/camelcase

- **Rule:** `camelcase`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** Use `camelCase` for variable and property names. Rename `snake_case` names. Change the names of an outside API at the fetch boundary: read `response.user_id`, or destructure with a new name (`{ user_id: userId }`). For a request body that the API needs in `snake_case`, use a quoted key (`{ 'user_id': userId }`).
- **Options:** `{ properties: 'always', ignoreDestructuring: false }`
