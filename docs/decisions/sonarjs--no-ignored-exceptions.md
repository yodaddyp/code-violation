# sonarjs/no-ignored-exceptions

- **Rule:** `sonarjs/no-ignored-exceptions`
- **Source:** [Sonar rule S2486](https://sonarsource.github.io/rspec/#/rspec/S2486/javascript)
- **Decision:** accepted
- **Why:** An agent must handle the error, rethrow it, or remove the `try`. A swallowed error is never acceptable. The message is poor. It says "or explain in a comment why it is ignored", and `code-violation/no-comments` reports every comment. The agent must ignore that part of the message.
- **Options:** none
