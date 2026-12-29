interface Options {
  readonly tags: readonly string[];
}

export function run(options: Options): number {
  return options.tags.length;
}
