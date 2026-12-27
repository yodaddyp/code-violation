declare function define(dependencies: string[], factory: () => void): void;

define(['dependency'], () => undefined);

export {};
