# sonarjs/cognitive-complexity

- **Rule:** `sonarjs/cognitive-complexity`
- **Source:** [Sonar rule S3776](https://sonarsource.github.io/rspec/#/rspec/S3776/javascript)
- **Decision:** accepted
- **Why:** A cap on complexity keeps code easy to read. The rule counts nesting, so it punishes deep code more than a plain line count does. The preset sets the threshold to 15. This repo keeps that default. There is no clear reason to change it. The error message says only that the function is too complex, so the agent must split the function into named helpers.
- **Options:** threshold `15`
