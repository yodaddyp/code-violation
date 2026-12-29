# unicorn/name-replacements

- **Rule:** `unicorn/name-replacements`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** accepted
- **Why:** Names must not use abbreviations. The agent renames the name that the rule reports. The name `props` is a React API name, so it is allowed. A name that ends in `Ref`, such as `latestRef`, is allowed too. `@eslint-react/naming-convention-ref-name` requires it, and `functional/immutable-data` allows writes only to `ref.current` and `*Ref.current`.
- **Options:** `{ allowList: { props: true }, replacements: { ref: false } }`. The `replacements` option turns off only the `ref` replacement. The rule still reports other abbreviations, such as `evt` and `cb`.
