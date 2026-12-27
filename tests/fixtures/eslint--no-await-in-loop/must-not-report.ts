export async function loadAll(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id) => Promise.resolve(id)));
}

export function loadInOrder(ids: string[]): Promise<void> {
  return ids.reduce(
    (previous, id) => previous.then(() => Promise.resolve(id).then(() => undefined)),
    Promise.resolve(),
  );
}
