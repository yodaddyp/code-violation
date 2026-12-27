export const promise = new Promise(async (resolve) => {
  resolve(await Promise.resolve(1));
});
