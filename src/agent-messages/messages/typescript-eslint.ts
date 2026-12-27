const typescriptEslintMessages: Record<string, Record<string, string>> = {
  'no-array-constructor': {
    useLiteral: 'Do not call the `Array` constructor. Write an array literal, for example `[first, second]`.',
  },
  'no-array-delete': {
    noArrayDelete:
      'Do not use `delete` on an array element. It leaves a hole in the array. Use `array.splice(index, 1)`, or `array.filter(...)` to make a new array.',
  },
  'no-non-null-assertion': {
    noNonNull:
      'Do not use the non-null assertion `!`. Narrow the type with a check, for example `if (value === undefined) { return; }`, or use `?.` and `??`.',
  },
  'no-require-imports': {
    noRequireImports: 'Do not use `require()`. Use an `import` statement, for example `import value from "module";`.',
  },
};

export default typescriptEslintMessages;
