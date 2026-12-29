interface Options {
  readonly tags: string[];
}

export function run(options: Options): number {
  return options.tags.length;
}
