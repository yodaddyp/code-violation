# code-violation/no-inline-regex

- **Rule:** `code-violation/no-inline-regex`
- **Source:** A custom rule of this repo.
- **Decision:** accepted
- **Why:** A pattern in the middle of an expression hides what it matches. A name makes the code read better. The rule reports each regular expression literal, unless the literal is the whole initial value of a `const` declaration, for example `const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;`. It reports `let`, default parameters, arguments, array items and object values. A `new RegExp('abc')` with a fixed string becomes a literal through `prefer-regex-literals`. If that literal is inline, this rule then reports it, and the agent moves it into a named `const`. A `const` stops both rules, so there is no loop. No other rule reports where a pattern stands. No existing rule did the job, so the rule is custom.
- **Options:** none
