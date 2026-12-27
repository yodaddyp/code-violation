#!/usr/bin/env node
/// <reference types="node" />
/// <reference path="../code-violation--no-debugger/must-not-report.ts" />
/// <reference lib="es2023" />

export const answer = 42;

/** @deprecated Use answer instead. */
export const oldAnswer = 41;

export class Settings {
  /** @deprecated Use value instead. */
  public oldValue = 1;

  /** @deprecated Use readValue instead. */
  public oldRead(): number {
    return this.oldValue;
  }
}

export interface Options {
  /** @deprecated Use name instead. */
  oldName: string;
}

export enum Mode {
  /** @deprecated Use Fast instead. */
  Quick,
  Fast,
}
