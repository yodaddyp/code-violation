interface Options {
  tags: string[];
}

export function run(options: Readonly<Options>): number {
  return options.tags.length;
}
