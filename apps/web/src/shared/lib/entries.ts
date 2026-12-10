export function hasEntries(
  ...lists: readonly (readonly unknown[] | null)[]
): boolean {
  return lists.some((list) => Boolean(list?.length));
}
