# code-violation/no-comments

- **Rule:** `code-violation/no-comments`
- **Source:** The owner's canvas "Deterministic code quality: proposed lint & architecture rules" (no comments in function bodies). The owner tightened it to all comments, with no escape hatch for free text.
- **Decision:** accepted
- **Why:** Agents write comments that repeat the code. Any free-text escape, such as a `WHY:` prefix, gets abused. Put the meaning in names and types. Put the reason for a change in the commit message or a decision record. Prove behaviour with a test. The rule reports line comments, block comments and JSDoc, including `@ts-expect-error`, `@ts-ignore` and `@ts-nocheck`. A library loses JSDoc hover text. A consumer can turn the rule off in their own ESLint config.
  The rule has these exceptions:
  - A triple-slash reference directive at the top of a file.
  - A shebang line.
  - A JSDoc block that holds only `@deprecated` and its text on one line, directly above a declaration. TypeScript and `@typescript-eslint/no-deprecated` read this tag to report each use of an old API. A false tag reports every use, so an agent cannot abuse it cheaply. A block with a description, another tag, more than one line, or no declaration after it stays reported.
- **Options:** none
