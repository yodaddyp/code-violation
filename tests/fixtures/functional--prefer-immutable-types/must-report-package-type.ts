import type { Linter } from 'eslint';

export function run(config: Linter.Config): string | undefined {
  return config.name;
}
