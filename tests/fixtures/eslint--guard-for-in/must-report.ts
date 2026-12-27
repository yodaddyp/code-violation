declare const record: Record<string, number>;
declare function run(key: string): void;

for (const key in record) {
  run(key);
}

export {};
