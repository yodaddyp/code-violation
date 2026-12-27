import type { ESLint, Linter } from 'eslint';
import { coreRuleMessages, pluginRuleMessages } from './message-registry.ts';
import withPluginAgentMessages from './with-plugin-agent-messages.ts';

const codeViolationPluginName = 'code-violation';

function renameCoreRules(rules: Partial<Linter.RulesRecord>): Partial<Linter.RulesRecord> {
  return Object.fromEntries(
    Object.entries(rules).map(([ruleId, entry]) => [
      ruleId in coreRuleMessages ? `${codeViolationPluginName}/${ruleId}` : ruleId,
      entry,
    ]),
  );
}

export default function applyAgentMessages(configs: Linter.Config[]): Linter.Config[] {
  const wrappedPlugins = new Map<string, ESLint.Plugin>();

  function wrappedPlugin(pluginName: string, plugin: ESLint.Plugin): ESLint.Plugin {
    const messages = pluginRuleMessages[pluginName];
    if (messages === undefined) {
      return plugin;
    }
    const existing = wrappedPlugins.get(pluginName);
    if (existing !== undefined) {
      return existing;
    }
    const created = withPluginAgentMessages(plugin, messages);
    wrappedPlugins.set(pluginName, created);
    return created;
  }

  return configs.map((config) => ({
    ...config,
    ...(config.plugins === undefined
      ? {}
      : {
          plugins: Object.fromEntries(
            Object.entries(config.plugins).map(([name, plugin]) => [name, wrappedPlugin(name, plugin)]),
          ),
        }),
    ...(config.rules === undefined ? {} : { rules: renameCoreRules(config.rules) }),
  }));
}
