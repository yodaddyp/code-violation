import { defineConfig } from 'eslint/config';

const reactFiles = ['**/*.tsx'];

export const reactMarkup = defineConfig({
  files: reactFiles,
  rules: {
    '@eslint-react/dom-no-unknown-property': 'error',
    '@eslint-react/dom-no-string-style-prop': 'error',
    'jsx-a11y-x/lang': 'error',
    'jsx-a11y-x/control-has-associated-label': [
      'error',
      {
        labelAttributes: ['label'],
        controlComponents: [],
        ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'],
        ignoreRoles: ['grid', 'listbox', 'menu', 'menubar', 'radiogroup', 'row', 'tablist', 'toolbar', 'tree', 'treegrid'],
        depth: 5,
      },
    ],
  },
});
