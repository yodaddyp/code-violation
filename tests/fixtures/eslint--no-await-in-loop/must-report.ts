export async function loadAll(ids: string[]): Promise<void> {
  for (const id of ids) {
    await Promise.resolve(id);
  }
}
