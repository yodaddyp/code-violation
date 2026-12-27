import type { ESLint, Linter } from 'eslint';

export default function replacePlugin(
  configs: Linter.Config[],
  pluginName: string,
  plugin: ESLint.Plugin,
): Linter.Config[] {
  return configs.map((config) =>
    config.plugins !== undefined && pluginName in config.plugins
      ? { ...config, plugins: { ...config.plugins, [pluginName]: plugin } }
      : config,
  );
}
