declare function next(): number;
declare function run(): void;

let value = 0;
if ((value = next())) {
  run();
}

export {};
