export const POSTS_PAGE_SIZE = 20;

export const POSTS_FETCH_LIMIT = POSTS_PAGE_SIZE + 1;

export type PostsPage<T> = Readonly<{
  posts: readonly T[];
  olderCursor: string | null;
}>;

export function toPostsPage<T extends Readonly<{ slug: string }>>(
  fetched: readonly T[],
): PostsPage<T> {
  const posts = fetched.slice(0, POSTS_PAGE_SIZE);
  const hasOlder = fetched.length > POSTS_PAGE_SIZE;
  return { posts, olderCursor: hasOlder ? (posts.at(-1)?.slug ?? null) : null };
}

export function pageCursors(slugsNewestFirst: readonly string[]): string[] {
  const lastIndex = slugsNewestFirst.length - 1;
  return slugsNewestFirst.filter(
    (_, index) => (index + 1) % POSTS_PAGE_SIZE === 0 && index < lastIndex,
  );
}
