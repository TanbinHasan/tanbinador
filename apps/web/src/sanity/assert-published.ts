export function assertPublished<T>(
  document: T | null,
  label: string,
): asserts document is T {
  if (!document) {
    throw new Error(`No published ${label}. Publish it in Studio.`);
  }
}
