declare const first: boolean;
declare const second: boolean;
declare function run(): void;

if (first) {
  run();
} else {
  if (second) {
    run();
  }
}

export {};
