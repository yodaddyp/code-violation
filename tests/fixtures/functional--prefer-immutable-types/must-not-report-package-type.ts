import type { Linter } from 'eslint';

export function run(config: Readonly<Linter.Config>): string | undefined {
  return config.name;
}
