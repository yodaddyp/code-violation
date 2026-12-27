declare const flag: boolean;

if (flag) {
  function inner(): number {
    return 1;
  }
  inner();
}

export {};
