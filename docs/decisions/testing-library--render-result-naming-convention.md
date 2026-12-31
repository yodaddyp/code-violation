# testing-library/render-result-naming-convention

- **Rule:** `testing-library/render-result-naming-convention`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** rejected
- **Why:** The rule allows only `view` or `utils` as a name for the render result. Its message suggests `utils`. The `unicorn/name-replacements` rule rejects `utils` and asks for `utilities`. The rule adds a naming preference only. The repo keeps the names that agents choose.
- **Options:** none
