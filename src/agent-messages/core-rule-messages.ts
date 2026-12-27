const coreRuleMessages: Record<string, Record<string, string>> = {
  'for-direction': {
    incorrectDirection:
      'The update clause moves the loop variable away from the end condition, so the loop never ends. Change the update, for example use `index++` for `index < length`.',
  },
  'no-async-promise-executor': {
    async:
      'Do not mark a Promise executor as async. Remove `async` from the executor. Put the `await` in the enclosing async function and return the value there.',
  },
  'no-case-declarations': {
    unexpected:
      'Unexpected lexical declaration in a case block. Move the case body into a named function, or wrap it in `{}` braces.',
  },
  'no-compare-neg-zero': {
    unexpected:
      "Do not compare against -0 with the '{{operator}}' operator. It cannot tell -0 from 0. Use `Object.is(value, -0)`.",
  },
  'no-cond-assign': {
    missing:
      'Expected a condition and found an assignment. Move the assignment to its own statement before the condition, then test the variable.',
  },
  'no-constant-condition': {
    unexpected:
      'Unexpected constant condition. The result never changes. Use a condition that can change, or remove the branch that never runs.',
  },
  'no-control-regex': {
    unexpected:
      'Unexpected control character(s) in the regular expression: {{controlChars}}. Remove them from the pattern. To match a tab or a newline, write `\\t` or `\\n`.',
  },
  'no-debugger': {
    unexpected:
      "Unexpected 'debugger' statement. Remove it. To inspect a value, write a test that asserts the value.",
  },
  'no-delete-var': {
    unexpected:
      'Do not delete a variable. Remove the `delete`. To remove a key from an object, write `delete object.key`.',
  },
  'no-dupe-else-if': {
    unexpected:
      'This branch can never run. An earlier condition in the if-else-if chain already covers it. Remove the branch, or change its condition.',
  },
  'no-duplicate-case': {
    unexpected: 'Duplicate case label. Merge the two cases into one, or give each case a different value.',
  },
  'no-empty': {
    unexpected:
      'Empty {{type}} statement. Remove it, or put the code that it needs inside. In a `catch` block, handle the error or throw a new error with the caught error as its `cause`.',
  },
  'no-empty-character-class': {
    unexpected: 'Empty character class `[]`. It never matches. Put characters inside the class, or remove it.',
  },
  'no-empty-pattern': {
    unexpected:
      'Unexpected empty {{type}} pattern. It binds no name. Name the properties that you use, or remove the pattern.',
  },
  'no-empty-static-block': {
    unexpected: 'Unexpected empty static block. Remove it, or put the code that it needs inside.',
  },
  'no-ex-assign': {
    unexpected: 'Do not assign to the exception parameter. Put the new value in a new `const` variable.',
  },
  'no-extra-boolean-cast': {
    unexpectedCall:
      'Redundant `Boolean` call. The condition already converts the value. Remove `Boolean(...)` and use the value.',
    unexpectedNegation:
      'Redundant double negation. The condition already converts the value. Remove the `!!` and use the value.',
  },
  'no-fallthrough': {
    case: "Expected a 'break' statement before 'case'. End the previous case with `break` or `return`. To share code between cases, list the labels one after the other with no code between them.",
    default:
      "Expected a 'break' statement before 'default'. End the previous case with `break` or `return`. To share code between cases, list the labels one after the other with no code between them.",
  },
  'no-global-assign': {
    globalShouldNotBeModified:
      "Read-only global '{{name}}' should not be modified. Use a new local variable with a different name.",
  },
  'no-irregular-whitespace': {
    noIrregularWhitespace: 'Irregular whitespace is not allowed. Replace it with a normal space.',
  },
  'no-loss-of-precision': {
    noLossOfPrecision:
      'This number literal loses precision at runtime. Use a number that a double can hold, or write a `BigInt` literal such as `9007199254740993n`.',
  },
  'no-prototype-builtins': {
    prototypeBuildIn:
      "Do not call '{{prop}}' on the target object. For `hasOwnProperty`, use `Object.hasOwn(target, key)`. For other methods, use `Object.prototype.{{prop}}.call(target, ...)`.",
  },
  'no-regex-spaces': {
    multipleSpaces:
      'Spaces are hard to count. Write one space and a quantifier instead, for example ` {{{length}}}`.',
  },
  'no-self-assign': {
    selfAssignment: "'{{name}}' is assigned to itself. Remove the assignment, or assign the value that you mean.",
  },
  'no-shadow-restricted-names': {
    shadowingRestrictedName: "'{{name}}' is a global name. Rename your variable so that it does not shadow it.",
  },
  'no-sparse-arrays': {
    unexpectedSparseArray:
      'Unexpected comma in the middle of the array. Remove the extra comma, or write `undefined` for the empty slot.',
  },
  'no-unassigned-vars': {
    unassigned: "'{{name}}' is always 'undefined' because the code never assigns it. Assign a value, or remove the variable.",
  },
  'no-unexpected-multiline': {
    function:
      'Unexpected newline between a function and `(`. The call joins the two lines. Put the `(` on the same line as the function, or end the previous line with `;`.',
    property:
      'Unexpected newline between an object and `[`. The access joins the two lines. Put the `[` on the same line as the object, or end the previous line with `;`.',
    taggedTemplate:
      'Unexpected newline between a template tag and its template literal. Put them on the same line, or end the previous line with `;`.',
    division:
      'Unexpected newline between the numerator and the division operator. Put the `/` on the same line as the numerator, or end the previous line with `;`.',
  },
  'no-unsafe-finally': {
    unsafeUsage:
      'Unsafe usage of {{nodeType}} in a `finally` block. It replaces the result of the `try` block. Move it out of the `finally` block.',
  },
  'no-unsafe-optional-chaining': {
    unsafeOptionalChain:
      'Unsafe usage of optional chaining. If the chain short-circuits to `undefined`, this code throws a TypeError. Check the value first, or use `??` to give a default.',
  },
  'no-unused-labels': {
    unused: "The label '{{name}}:' is never used. Remove the label.",
  },
  'no-useless-assignment': {
    unnecessaryAssignment:
      "The code never reads the value that it assigns to '{{name}}'. Remove the assignment, or use the value.",
  },
  'no-useless-catch': {
    unnecessaryCatchClause:
      'Unnecessary catch clause. It only throws the error again. Remove the `catch` clause, or handle the error in it.',
    unnecessaryCatch:
      'Unnecessary try/catch wrapper. It only throws the error again. Remove the `try` and the `catch`, or handle the error in the `catch`.',
  },
  'no-useless-escape': {
    unnecessaryEscape: 'Unnecessary escape character: \\{{character}}. Remove the backslash.',
  },
  'preserve-caught-error': {
    missingCause:
      'The new error does not carry the caught error. Pass it as the cause, for example `new Error(message, { cause: error })`.',
    incorrectCause:
      'The `cause` of the new error is not the caught error. Pass the caught error, for example `new Error(message, { cause: error })`.',
    caughtErrorShadowed:
      'A closer variable hides the caught error, so `cause` holds a different value. Rename the closer variable, then pass the caught error as the `cause`.',
  },
  'require-yield': {
    missingYield:
      "This generator function has no 'yield'. Add a `yield`, or change it to a normal function without the `*`.",
  },
  'use-isnan': {
    comparisonWithNaN: 'Do not compare with NaN. The result is never true. Use `Number.isNaN(value)`.',
  },
  'valid-typeof': {
    invalidValue:
      "Invalid typeof comparison value. Compare with one of 'undefined', 'object', 'boolean', 'number', 'string', 'function', 'symbol' or 'bigint'.",
  },
};

export default coreRuleMessages;
