/// <reference types="node" this is free text />

const lineCommentCount = 1; // line comment

/* block comment */
const blockCommentCount = 2;

/**
 * JSDoc block.
 */
export function describeComments(): number {
  return lineCommentCount + blockCommentCount;
}

// @ts-expect-error the next line breaks the types on purpose
export const brokenType: number = 'text';

/** @deprecated Dangling tag with no declaration after it. */

/** @deprecated */
export const emptyTag = 1;

/** Describes the value. @deprecated Use brokenType instead. */
export const describedTag = 2;

/**
 * @deprecated Use brokenType instead.
 */
export const multiLineTag = 3;

/** @param value The value. */
export function otherTag(value: number): number {
  return value;
}

/** @deprecated Use brokenType instead. @see otherType */
export const extraTag = 4;

/// <reference types="node" />
export const afterCode = 5;
