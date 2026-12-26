# Directory structure

This is the layout of the repo. Parts that are marked as later come with the first rule that needs them.

```
.
├── .claude/skills/adding-a-rule/SKILL.md   how an agent adds or rejects a rule
├── .github/
│   ├── CODEOWNERS
│   └── workflows/ci.yml                    later: typecheck, test and build
├── README.md
├── docs/
│   ├── decisions/
│   │   ├── README.md                       the decision record format
│   │   └── <plugin>--<rule-name>.md        one record for each rule, accepted or rejected
│   ├── sources.md
│   └── structure.md                        this file
├── package.json                            one package: code-violation
├── src/
│   ├── index.ts                            the factory: codeViolation(); the react and tests options are later
│   ├── plugin.ts                           later: registers the custom rules as code-violation/<rule-name>
│   ├── configs/
│   │   ├── base.ts                         JavaScript and TypeScript rules, always on
│   │   ├── react.ts                        later: on with { react: true }
│   │   └── tests.ts                        later: on with { tests: true }
│   ├── rules/                              later: custom rules
│   │   └── <rule-name>/
│   │       ├── <rule-name>.ts
│   │       └── <rule-name>.test.ts         RuleTester cases
│   └── dependency-cruiser/                 later
│       └── create-layer-rules.ts           whole-graph rules, for example circular imports
└── tests/
    ├── exported-config.test.ts             runs ESLint with the exported config on every fixture
    └── fixtures/
        └── <plugin>--<rule-name>/
            ├── must-report.ts              code that breaks the rule
            └── must-not-report.ts          code that the rule must allow
```

## Decisions

### One package, not a monorepo

The repo publishes one package, `code-violation`. The package exports:

- `code-violation`: the ESLint factory and the plugin.
- `code-violation/dependency-cruiser`: `createLayerRules()`.

One package means one version, one release and one install. Topic configs need their own peer dependencies, for example `eslint-plugin-react` or `@vitest/eslint-plugin`. These are optional peer dependencies. The factory loads each one only when its option is on. A consumer without React does not install React plugins.

Split into packages only when two parts need different release cycles.

### A factory, not a list of configs

```js
import codeViolation from 'code-violation';

export default codeViolation({ react: true, tests: true });
```

This follows `@antfu/eslint-config`. The factory controls the order of the config blocks. The order matters, because a later block replaces an earlier block's options for the same rule. Consumers do not need to know the order.

There is no `typescript` option. TypeScript is always on, because most of the rules need type information.

### Custom rules are named by what they ban

Each custom rule bans one thing and has one decision record. The plugin prefix is `code-violation`, so ESLint reports `code-violation/no-function-body-comments`.

### Fixtures are data, not test code

`tests/exported-config.test.ts` reads every folder in `tests/fixtures/`. The folder name gives the rule ID. For each folder, the test checks:

- ESLint reports the rule on `must-report.ts`.
- ESLint does not report the rule on `must-not-report.ts`.

To add a rule, add a fixture folder. Do not write a new test. For a rejected rule that a base set turns on, add only `must-not-report.ts`. It proves that the config turns the rule off.

The fixtures go through the exported config, which is the public entry point. `RuleTester` tests the custom rules one by one, because each rule ID is public too: a consumer can turn it on or off.

### Layer rules take paths as input

Paths such as `src/components` differ from repo to repo. `createLayerRules({ primitives, components, patterns })` builds the rules from the paths that the consumer gives.

Per-file layer rules (direction between layers, imports through `index.ts`, private context files) go in ESLint through `eslint-plugin-boundaries`. Agents then see these errors on each edit. Dependency-cruiser keeps only the rules that need the whole import graph, such as circular imports.

### TypeScript source, built to `dist/`

The source is TypeScript. The build writes JavaScript and type declarations to `dist/`, and `package.json` exports point there. The repo uses its own config to lint itself.

## Not in the scaffold yet

- The `react` and `tests` options, the plugin, custom rules and the dependency-cruiser export. Each comes with its first rule.
- Stylelint rules, for example the `:global` ban. Add `src/stylelint/` and a `code-violation/stylelint` export when the first stylelint rule is accepted.
- A changelog. Add `CHANGELOG.md` with the first release.
