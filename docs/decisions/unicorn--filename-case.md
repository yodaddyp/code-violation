# unicorn/filename-case

- **Rule:** `unicorn/filename-case`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** accepted
- **Why:** One file name style makes files easy to find and to predict. Files use kebab case. Files with the `.tsx` extension use Pascal case, because React component files carry the name of the component.
- **Options:** `case: 'kebabCase'`. For `**/*.tsx` files, `case: 'pascalCase'` and `checkDirectories: false`. The rule then checks the file name only. Folder names such as `components` stay in kebab case.
