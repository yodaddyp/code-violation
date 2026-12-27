const status = 1;

status: for (const value of [status]) {
  if (value === 1) {
    break status;
  }
}

export {};
