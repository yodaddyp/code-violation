export class Counter {
  #value = 0;

  get value(): number {
    return this.#value;
  }

  reset(): void {
    this.#value = 0;
  }

  set value(next: number) {
    this.#value = next;
  }
}
