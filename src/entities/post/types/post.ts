export interface Post {
  id: number;
  title: string;
  author: string;
  createdAt: string;
}

export interface PostSearchParams {
  query?: string;
  page?: number;
}

export interface PostListResponse {
  posts: Post[];
  totalCount: number;
}
