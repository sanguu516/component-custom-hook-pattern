import { Post, PostSearchParams, PostListResponse } from "../types/post";

const MOCK_POSTS: Post[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Post ${i + 1} - ${Math.random().toString(36).substring(7)}`,
  author: `Author ${(i % 5) + 1}`,
  createdAt: new Date().toISOString(),
}));

export const fetchPosts = async (
  params: PostSearchParams
): Promise<PostListResponse> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { query = "", page = 1 } = params;
  const pageSize = 10;

  const filtered = MOCK_POSTS.filter((post) =>
    post.title.toLowerCase().includes(query.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return {
    posts: paginated,
    totalCount: filtered.length,
  };
};
